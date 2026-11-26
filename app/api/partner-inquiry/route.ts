import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  classifyMailFailure,
  failureResponse,
  undeliveredRecord,
} from './deliveryOutcome';
import { clientIp, createLimiter } from './rateLimit';

export const runtime = 'nodejs';

// 4 per 15 minutes per visitor, keyed on the address our proxy saw (rateLimit.js).
const limiter = createLimiter();
// A contact message is a few KB; refuse anything far larger before parsing it.
const MAX_BODY_BYTES = 32 * 1024;

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

/**
 * Extra inboxes for partnership leads, on top of EMAIL_TO. Comma separated,
 * overridable with PARTNER_LEAD_TO. Leads from the partners page go straight to
 * the founder, so a mis-set EMAIL_TO alone cannot hide them.
 */
const DEFAULT_PARTNER_LEAD_TO = 'andres@moilapp.com';

function leadRecipients(destination: 'contact' | 'partners') {
  const primary = destination === 'contact'
    ? process.env.EMAIL_CONTACT_TO || 'cs@moilapp.com'
    : process.env.EMAIL_TO;
  const extra = destination === 'partners'
    ? (process.env.PARTNER_LEAD_TO ?? DEFAULT_PARTNER_LEAD_TO)
    : '';
  const all = [primary, ...extra.split(',')].map((v) => (v || '').trim()).filter(isEmail);
  return [...new Set(all.map((v) => v.toLowerCase()))];
}

/**
 * A second channel that does not depend on SMTP (a Slack incoming webhook, or
 * anything that accepts {"text": ...}). Best effort and bounded: it never
 * throws, and answers whether the lead was delivered there.
 */
async function notifyLeadWebhook(text: string): Promise<boolean> {
  const url = process.env.PARTNER_LEAD_WEBHOOK_URL;
  if (!url || !/^https:\/\//.test(url)) return false;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ error: 'This request is not allowed.' }, { status: 403 });
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ error: 'Invalid request format.' }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'The message is too long.' }, { status: 413 });
  }

  const ip = clientIp(request.headers);
  if (limiter.isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many messages were sent. Please wait a few minutes and try again.' }, { status: 429 });
  }

  // Content-Length can be absent or wrong (chunked bodies), so the cap is
  // also enforced on the text actually read.
  let body: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'The message is too long.' }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Invalid request format.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Please complete every field.' }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const subject = typeof payload.subject === 'string' ? payload.subject.trim().replace(/[\r\n]+/g, ' ') : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const website = typeof payload.website === 'string' ? payload.website.trim() : '';
  const destination = payload.destination === 'contact' ? 'contact' : 'partners';
  const name = typeof payload.name === 'string' ? payload.name.trim().replace(/[\r\n]+/g, ' ').slice(0, 120) : '';
  const organization = typeof payload.organization === 'string' ? payload.organization.trim().replace(/[\r\n]+/g, ' ').slice(0, 120) : '';
  const source = typeof payload.source === 'string' && /^[a-z-]{1,24}$/.test(payload.source) ? payload.source : '';

  // Quietly accept bot submissions so the honeypot is not discoverable.
  if (website) return NextResponse.json({ ok: true });

  if (!isEmail(email) || email.length > 254) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }
  if (subject.length < 3 || subject.length > 120) {
    return NextResponse.json({ error: 'The title must be between 3 and 120 characters.' }, { status: 400 });
  }
  if (message.length < 20 || message.length > 4000) {
    return NextResponse.json({ error: 'The message must be between 20 and 4,000 characters.' }, { status: 400 });
  }

  const sender = process.env.EMAIL;
  const alias = "noreply@moilapp.com";
  const password = process.env.EMAIL_PASS;
  const recipient = leadRecipients(destination).join(', ');

  if (!sender || !password || !recipient) {
    // THE SAME LEAD LOSS, ONE BRANCH EARLIER, and this is the likelier of
    // the two: a host missing EMAIL_TO drops every inquiry it ever receives,
    // silently, for as long as the variable is unset. It also cannot be
    // retried into working, so the copy must not ask anyone to.
    console.error(
      undeliveredRecord({
        destination,
        email,
        subject,
        message,
        reason: 'not_configured',
      }),
    );
    console.error('Partner inquiry email is not configured.');
    const { error: copy, status } = failureResponse('config');
    return NextResponse.json({ error: copy }, { status });
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // ✅ This is correct
    port: 587,
    secure: false,
    auth: { user: sender, pass: password },
    // Nodemailer's defaults wait 2 minutes to connect and 10 minutes on an
    // idle socket, per resolved address. On a network that blocks SMTP or
    // has a broken IPv6 route, the visitor watched a spinner for 76s before
    // a 502. Fail fast; the lead is kept in the catch either way.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  // The lead, kept in one place so both the send and the failure record
  // describe the same thing. A second literal here is how the log and the
  // email start disagreeing about what somebody wrote.
  const lead = { destination, email, subject, message };
  const details = [name && `Name: ${name}`, organization && `Organization: ${organization}`, source && `Source: ${source}`].filter(Boolean).join('\n');
  const fullMessage = details ? `${details}\n\n${message}` : message;
  const webhookDelivered = notifyLeadWebhook(
    `New ${destination === 'contact' ? 'contact message' : 'partner inquiry'}: ${subject}\nFrom: ${email}\n${fullMessage}`,
  );
  const urgent = /\bIEDC\b/i.test(subject) || source === 'iedc';

  try {
    await transporter.sendMail({
      from: `Moil Partnerships <${alias}>`,
      to: recipient,
      replyTo: email,
      ...(urgent ? { priority: 'high' as const } : {}),
      subject: `[${destination === 'contact' ? 'Contact' : 'Partner inquiry'}] ${subject}${name || organization ? ` · ${[name, organization].filter(Boolean).join(', ')}` : ''}`,
      text: `${destination === 'contact' ? 'Contact message' : 'Partnership inquiry'} from ${email}\n\n${fullMessage}`,
      html: `<div style="font-family:Arial,sans-serif;line-height:1.65;color:#171325"><p style="font-size:12px;letter-spacing:.12em;color:#7c3aed;text-transform:uppercase">New ${destination === 'contact' ? 'contact message' : 'partnership inquiry'}</p><h1 style="font-size:24px">${escapeHtml(subject)}</h1><p><strong>Reply to:</strong> ${escapeHtml(email)}</p><hr style="border:0;border-top:1px solid #e7e1f3;margin:24px 0"><p>${escapeHtml(fullMessage).replaceAll('\n', '<br>')}</p></div>`,
    });
    await webhookDelivered;
    return NextResponse.json({ ok: true });
  } catch (error) {
    const { kind } = classifyMailFailure(error);

    // KEEP THE LEAD FIRST — before anything in this block can RETURN.
    // This is the only copy of what the person wrote, and every way a
    // lead is lost from here looks the same: some path answers and
    // leaves without recording. Keeping it at the top is what makes a
    // guard or a branch added below this line safe by default.
    // See deliveryOutcome.js for why a log is the store here, and what
    // that honestly does and does not guarantee.
    console.error(undeliveredRecord({ ...lead, reason: kind }));
    console.error(
      'Partner inquiry email failed:',
      kind,
      error instanceof Error ? error.message : 'Unknown mail error',
    );

    // The lead is recorded above. If the webhook channel got it to a person,
    // the visitor's message was delivered even though the mailbox was not.
    if (await webhookDelivered) return NextResponse.json({ ok: true });

    // "Try again" is an instruction, and an instruction that cannot work is
    // worse than none: a rejected credential fails identically every time.
    const { error: message, status } = failureResponse(kind);
    return NextResponse.json({ error: message }, { status });
  }
}
