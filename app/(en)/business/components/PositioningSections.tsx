'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUp,
  Bot,
  Check,
  Clock,
  CornerDownLeft,
  ListChecks,
  Lock,
  Mic,
  MoreHorizontal,
  Pencil,
  ShieldCheck,
  Sparkles,
  User,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useLanguageContext } from '../../../../src/common/components/I18nProvider';
import { appendLangToUrl } from '../utils/appendLangToUrl';
import { getRegisterUrl } from '../preview/previewClient';

/**
 * The three sections that say what Moil is FOR: one place for the jobs of a
 * running business, work that gets done, and a hard promise that nothing reaches
 * a customer without the owner's tap.
 *
 * Copy lives in translations (business.hats / business.runs / business.builtFor).
 * Every "ask" shown in a hat is a request Moil can complete today; that is
 * pinned by evals/positioningSpace.test.js, because a filename is not a feature.
 */

function SectionHeader({
  tag,
  headline,
  highlight,
  sub,
}: {
  tag: string;
  headline: string;
  highlight: string;
  sub?: string;
}) {
  return (
    <header className="positioning__header">
      <div className="section-tag rv">{tag}</div>
      <h2 className="section-headline rv">
        {headline} <span className="business-accent-text">{highlight}</span>
      </h2>
      {sub ? <p className="positioning__sub rv d1">{sub}</p> : null}
    </header>
  );
}

/**
 * One photo per job, in the order of business.hats.items (EN and ES share the
 * order, which positioningSpace.test.js pins). Stock photos from Unsplash
 * (free for commercial use, no credit required; https://unsplash.com/license),
 * picked 2026-11-30 and stored locally as webp. They show a ROLE, never a
 * customer: no names, no quotes, so they are not testimonials (see CLAUDE.md).
 * Source photo ids, for re-downloading: strategist 1758611972971-1c8b9c6d7822,
 * marketing 1758522488804-268ef5d2d6a6, sales 1555944064-01fd7e6bc1f8,
 * bookkeeper 1758876021151-3b76cb4f81cf, chief-of-staff 1758599543155-fcedb774485f,
 * hiring 1752650732081-8f61e81813ed, office 1590649613897-1d5c44ca3409
 * (https://images.unsplash.com/photo-<id>).
 *
 * `ratio` is the photo's width / height; `x`/`y` is where the face sits
 * (fractions, read off each image). The round avatar zooms onto that point so
 * it shows a face, not a whole desk, and the wide panel photo keeps it in frame.
 */
const HAT_PHOTOS: Array<{ src: string; ratio: number; x: number; y: number }> = [
  { src: '/business/roles/strategist.webp', ratio: 16 / 9, x: 0.58, y: 0.3 },
  { src: '/business/roles/marketing.webp', ratio: 16 / 9, x: 0.47, y: 0.17 },
  { src: '/business/roles/sales.webp', ratio: 3 / 2, x: 0.51, y: 0.2 },
  { src: '/business/roles/bookkeeper.webp', ratio: 16 / 9, x: 0.62, y: 0.17 },
  { src: '/business/roles/chief-of-staff.webp', ratio: 16 / 9, x: 0.4, y: 0.3 },
  { src: '/business/roles/hiring.webp', ratio: 16 / 9, x: 0.47, y: 0.3 },
  { src: '/business/roles/office.webp', ratio: 3 / 2, x: 0.69, y: 0.38 },
];

/** How far the avatar zooms in: the photo is drawn this many avatars wide. */
const AVATAR_ZOOM = 4.2;

function avatarStyle(photo: { ratio: number; x: number; y: number }) {
  const w = AVATAR_ZOOM * 100;
  const h = w / photo.ratio;
  return {
    width: `${w}%`,
    height: `${h.toFixed(1)}%`,
    left: `calc(50% - ${(photo.x * w).toFixed(1)}%)`,
    top: `calc(50% - ${(photo.y * h).toFixed(1)}%)`,
  };
}

/**
 * ONE PLACE (redesigned 2026-12-02, Venture kit patterns in Moil colours).
 * The section is drawn as a panel from the app: a toolbar, a directory of the
 * seven jobs on the left (avatar, name, the Moil tool that does the job), and
 * the selected job's profile card on the right: cover photo, what you can ask
 * it, and a picture of the "Ask Moil" composer.
 *
 * Every panel is rendered and the inactive ones carry `hidden`, so the
 * server-rendered HTML (what crawlers and answer engines read) still holds all
 * seven jobs and every ask. It is an ARIA tab list with roving focus: arrow
 * keys move between jobs, Home/End jump to the ends. The composer and the
 * "enter" keys are pictures (aria-hidden spans), never controls.
 */
export function HatsSection() {
  const { t, lang } = useLanguageContext();
  const hats = t.business.hats;
  const signup = appendLangToUrl(getRegisterUrl(), lang);
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = hats.items.length;

  const select = (index: number, focus = false) => {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key], true);
    }
  };

  return (
    <section id="one-place" className="positioning positioning--hats" aria-labelledby="hats-heading">
      <div className="positioning__inner">
        <div id="hats-heading">
          <SectionHeader
            tag={hats.tag}
            headline={hats.headline}
            highlight={hats.headlineHighlight}
            sub={hats.subheadline}
          />
        </div>
        <div className="vx-team rv d1">
          <div className="vx-team__bar">
            <p className="vx-team__title">
              <span className="vx-team__titleicon" aria-hidden="true">
                <Users size={16} />
              </span>
              {hats.teamTitle}
              <span className="vx-team__count">{count}</span>
            </p>
            <p className="vx-team__memory">
              <span className="vx-team__dot" aria-hidden="true" />
              {hats.memoryLabel}
            </p>
          </div>
          <div className="vx-team__body">
            <div className="vx-team__list" role="tablist" aria-label={hats.jobsLabel} aria-orientation="vertical">
              {hats.items.map((hat, index) => {
                const photo = HAT_PHOTOS[index % HAT_PHOTOS.length];
                const selected = index === active;
                return (
                  <button
                    key={hat.name}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hat-tab-${index}`}
                    aria-selected={selected}
                    aria-controls={`hat-panel-${index}`}
                    tabIndex={selected ? 0 : -1}
                    className={`vx-team__row${selected ? ' is-active' : ''}`}
                    onClick={() => select(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className="vx-team__avatar" aria-hidden="true">
                      <span className="vx-team__zoom" style={avatarStyle(photo)}>
                        <Image src={photo.src} alt="" fill sizes="192px" />
                      </span>
                    </span>
                    <span className="vx-team__rowtext">
                      <span className="vx-team__name">{hat.name}</span>
                      <span className="vx-team__line">{hat.job}</span>
                    </span>
                    <span className="vx-team__tool">{hat.tool}</span>
                  </button>
                );
              })}
            </div>
            <div className="vx-team__detail">
              {hats.items.map((hat, index) => {
                const photo = HAT_PHOTOS[index % HAT_PHOTOS.length];
                return (
                  <div
                    key={hat.name}
                    role="tabpanel"
                    id={`hat-panel-${index}`}
                    aria-labelledby={`hat-tab-${index}`}
                    hidden={index !== active}
                    className="vx-team__panel"
                  >
                    <div className="vx-team__cover">
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="(max-width: 860px) 100vw, 680px"
                        priority={index === 0}
                        style={{ objectPosition: `50% ${Math.max(0, Math.round((photo.y - 0.12) * 100))}%` }}
                      />
                    </div>
                    <div className="vx-team__profile">
                      <span className="vx-team__avatar vx-team__avatar--lg" aria-hidden="true">
                        <span className="vx-team__zoom" style={avatarStyle(photo)}>
                          <Image src={photo.src} alt="" fill sizes="192px" />
                        </span>
                      </span>
                      <div className="vx-team__who">
                        <h3 className="vx-team__panelname">{hat.name}</h3>
                        <p className="vx-team__paneljob">{hat.job}</p>
                      </div>
                      <span className="vx-team__tool vx-team__tool--lg">{hat.tool}</span>
                    </div>
                    <div className="vx-team__content">
                      <p className="vx-team__label">{hats.askLabel}</p>
                      <ul className="vx-team__asks">
                        {hat.asks.map((ask) => (
                          <li key={ask} className="vx-team__ask">
                            <span className="vx-team__askicon" aria-hidden="true">
                              <Sparkles size={14} />
                            </span>
                            <span className="vx-team__asktext">{ask}</span>
                            <span className="vx-team__enter" aria-hidden="true">
                              <CornerDownLeft size={13} />
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="vx-team__composer" aria-hidden="true">
                        <span className="vx-team__placeholder">{hats.composer}</span>
                        <span className="vx-team__iconbtn">
                          <Mic size={16} />
                        </span>
                        <span className="vx-team__iconbtn vx-team__iconbtn--send">
                          <ArrowUp size={16} strokeWidth={2.5} />
                        </span>
                      </div>
                    </div>
                    <p className="vx-team__note">
                      <Bot size={16} aria-hidden="true" />
                      <span>{hats.panelNote}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="positioning__footer rv">
          <p className="positioning__footnote">{hats.footnote}</p>
          <a href={signup} className="made__cta" data-signup-cta="hats">
            {hats.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * RUN BY MOIL, APPROVED BY YOU (redesigned 2026-12-02, Venture kit patterns in
 * Moil colours). The four steps are a timeline; beside them, the example
 * request is a task card from the app: badges for the tools doing the work,
 * the ask, Moil's plan with a progress bar and a status badge per step, and a
 * footer that says nothing leaves until you approve. Then the three rules are
 * three cards with a status pill each, "never" being the one dark card.
 * The card's buttons are pictures of buttons (aria-hidden spans): nothing on a
 * marketing page should look like it can approve anything.
 */
export function RunsSection() {
  const { t, lang } = useLanguageContext();
  const runs = t.business.runs;
  const demo = runs.demo;
  const signup = appendLangToUrl(getRegisterUrl(), lang);
  const done = demo.steps.filter((step) => step.state === 'done').length;
  const lists = [
    { title: runs.waitsTitle, badge: runs.waitsBadge, items: runs.waits, tone: 'waits', Icon: UserCheck, Mark: Clock },
    { title: runs.confirmTitle, badge: runs.confirmBadge, items: runs.confirm, tone: 'confirm', Icon: ShieldCheck, Mark: Check },
    { title: runs.neverTitle, badge: runs.neverBadge, items: runs.never, tone: 'never', Icon: Lock, Mark: X },
  ] as const;
  return (
    <section id="runs-for-you" className="positioning positioning--runs" aria-labelledby="runs-heading">
      <div className="positioning__inner">
        <div id="runs-heading">
          <SectionHeader
            tag={runs.tag}
            headline={runs.headline}
            highlight={runs.headlineHighlight}
            sub={runs.subheadline}
          />
        </div>
        <div className="vx-flow">
          <ol className="vx-flow__steps rv" aria-label={runs.stepsLabel}>
            {runs.steps.map((step, index) => (
              <li
                key={step.title}
                className={`vx-flow__step${index === runs.steps.length - 1 ? ' vx-flow__step--you' : ''}`}
              >
                <span className="vx-flow__marker" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="vx-flow__stepbody">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="vx-flow__card rv d1" aria-label={demo.label}>
            <div className="vx-flow__cardhead">
              <span className="vx-flow__badge vx-flow__badge--ink">{demo.label}</span>
              {demo.tools.map((tool, index) => (
                <span key={tool} className={`vx-flow__badge vx-flow__badge--${index % 2 ? 'orange' : 'purple'}`}>
                  {tool}
                </span>
              ))}
              <span className="vx-flow__more" aria-hidden="true">
                <MoreHorizontal size={18} />
              </span>
            </div>
            <div className="vx-flow__request">
              <span className="vx-flow__you" aria-hidden="true">
                <User size={15} />
              </span>
              <div>
                <p className="vx-flow__from">{demo.from}</p>
                <p className="vx-flow__ask">{demo.ask}</p>
              </div>
            </div>
            <div className="vx-flow__plan">
              <div className="vx-flow__planhead">
                <p className="vx-flow__plantitle">
                  <span className="vx-flow__bot" aria-hidden="true">
                    <Bot size={15} />
                  </span>
                  {demo.planTitle}
                </p>
                <p className="vx-flow__progress">
                  <ListChecks size={15} aria-hidden="true" />
                  {demo.progress}
                </p>
              </div>
              <div className="vx-flow__bar" aria-hidden="true">
                <span style={{ width: `${Math.round((done / demo.steps.length) * 100)}%` }} />
              </div>
              <ul className="vx-flow__planlist">
                {demo.steps.map((step) => (
                  <li key={step.text} className={`vx-flow__planstep vx-flow__planstep--${step.state}`}>
                    <span className="vx-flow__mark" aria-hidden="true">
                      {step.state === 'done' ? <Check size={13} strokeWidth={3} /> : <Clock size={13} strokeWidth={2.5} />}
                    </span>
                    <span className="vx-flow__plantext">{step.text}</span>
                    <span className={`vx-flow__badge vx-flow__badge--${step.state === 'done' ? 'purple' : 'orange'}`}>
                      {step.state === 'done' ? demo.doneLabel : demo.waitsLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="vx-flow__cardfoot">
              <p className="vx-flow__guard">
                <Lock size={14} aria-hidden="true" />
                {demo.guard}
              </p>
              <div className="vx-flow__actions" aria-hidden="true">
                <span className="vx-flow__btn">
                  <Pencil size={14} />
                  {demo.edit}
                </span>
                <span className="vx-flow__btn vx-flow__btn--go">
                  <Check size={15} strokeWidth={2.5} />
                  {demo.approve}
                </span>
              </div>
            </div>
          </figure>
        </div>
        <div className="vx-flow__rules">
          {lists.map(({ title, badge, items, tone, Icon, Mark }) => (
            <div key={tone} className={`vx-flow__rule vx-flow__rule--${tone} rv`}>
              <div className="vx-flow__rulehead">
                <span className="vx-flow__ruleicon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="vx-flow__status">
                  <span className="vx-flow__statusdot" aria-hidden="true" />
                  {badge}
                </span>
              </div>
              <h3 className="vx-flow__ruletitle">{title}</h3>
              <ul className="vx-flow__rulelist">
                {items.map((item) => (
                  <li key={item}>
                    <Mark size={14} strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="positioning__footer rv">
          <p className="positioning__footnote">{runs.footnote}</p>
          <a href={signup} className="made__cta" data-signup-cta="runs">
            {runs.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BuiltForSection() {
  const { t } = useLanguageContext();
  const built = t.business.builtFor;
  return (
    <section id="built-for" className="positioning positioning--built" aria-labelledby="built-heading">
      <div className="positioning__inner">
        <div id="built-heading">
          <SectionHeader
            tag={built.tag}
            headline={built.headline}
            highlight={built.headlineHighlight}
            sub={built.body}
          />
        </div>
        <ul className="built__points">
          {built.points.map((point) => (
            <li key={point.figure} className="built__point rv">
              <span className="built__figure">{point.figure}</span>
              <p>{point.label}</p>
              <a href={point.href} target="_blank" rel="noopener noreferrer" className="built__source">
                {point.source}
              </a>
            </li>
          ))}
        </ul>
        <div className="positioning__footer rv">
          <a href="/partners" className="positioning__link">
            {built.partnersCta} →
          </a>
        </div>
      </div>
    </section>
  );
}
