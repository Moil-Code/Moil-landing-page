'use client';

import { ArrowUp, Check, Clock, FileText, Mail, Mic, Send, Sparkles } from 'lucide-react';
import { useLanguageContext } from '../../../../src/common/components/I18nProvider';
import { coreNav } from './ProductSections';
import { MockButton, MockWindow, Tag } from './venture/VentureUI';

/**
 * The Co-founder chat, as a picture: the owner asks in plain words, Moil shows
 * its plan with each step's agent and status, and what goes out to people
 * waits on an approval card. Shared by the agent section on /business and the
 * agent section of every product page (/products/*), so the two always show
 * the same chat.
 *
 * Wording copies the live app (Moil-Employer-FE-Staging, cofounderChat
 * dictionary, 2026-12-02): "Moil's plan", the agent labels (CRM, Money, Mail,
 * Research, Moil 360), "Done", "Needs your OK below", "Ask anything".
 *
 * Copy rule from the app's own docs (Business-plan-Staging CLAUDE.md): say that
 * what goes out to people waits for a tap. Never "autonomous", never "approves
 * every action". Names and figures are invented, never a real workspace.
 */

export type AgentRunCopy = {
	/** What the picture shows, for assistive tech (MockWindow role="img"). */
	label: string;
	/** What the owner typed. */
	ask: string;
	/** Moil's one-line answer above its plan. */
	reply: string;
	/** e.g. "3 of 4 done". */
	progress: string;
	steps: { agent: string; text: string; status: string; waiting?: boolean }[];
	card: {
		title: string;
		note: string;
		items: { title: string; sub: string }[];
		edit: string;
		approve: string;
	};
};

/** Words the chat chrome shows, per language. */
export type AgentChromeCopy = {
	/** "Moil's plan" */
	head: string;
	/** The owner's name tag on their message. */
	you: string;
	/** The composer placeholder: "Ask anything". */
	composer: string;
};

/** What the approval card holds: emails (the default), plan text, or posts. */
export type AgentItemKind = 'mail' | 'doc' | 'post';

export function AgentMock({ run, chrome, itemIcon = 'mail' }: { run: AgentRunCopy; chrome: AgentChromeCopy; itemIcon?: AgentItemKind }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	const ItemIcon = itemIcon === 'doc' ? FileText : itemIcon === 'post' ? Send : Mail;
	return (
		<MockWindow float label={run.label} crumb={a.cofounder} nav={coreNav(a, 'cofounder')} className="vx-window--chat">
			<div className="vx-chat">
				<div className="vx-chat__me">
					<span className="vx-chat__who">{chrome.you}</span>
					<p>{run.ask}</p>
				</div>

				<div className="vx-chat__moil">
					<span className="vx-chat__avatar" aria-hidden="true">
						<Sparkles />
					</span>
					<p>{run.reply}</p>
				</div>

				<div className="vx-run">
					<div className="vx-run__head">
						<span className="vx-run__title">{chrome.head}</span>
						<span className="vx-run__progress">{run.progress}</span>
					</div>
					<ol className="vx-run__steps">
						{run.steps.map((step) => (
							<li key={step.text} className={step.waiting ? 'vx-run__step vx-run__step--waiting' : 'vx-run__step'}>
								<span className="vx-run__mark" aria-hidden="true">
									{step.waiting ? <Clock /> : <Check />}
								</span>
								<span className="vx-run__text">{step.text}</span>
								<Tag tone="purple">{step.agent}</Tag>
								<span className="vx-run__status">{step.status}</span>
							</li>
						))}
					</ol>
				</div>

				<div className="vx-approval">
					<div className="vx-approval__head">
						<span className="vx-approval__title">{run.card.title}</span>
						<span className="vx-approval__note">{run.card.note}</span>
					</div>
					<ul className="vx-approval__items">
						{run.card.items.map((item) => (
							<li key={item.title}>
								<span className="vx-approval__icon" aria-hidden="true">
									<ItemIcon />
								</span>
								<span className="vx-approval__copy">
									<strong>{item.title}</strong>
									<span>{item.sub}</span>
								</span>
							</li>
						))}
					</ul>
					<div className="vx-approval__actions">
						<MockButton>{run.card.edit}</MockButton>
						<MockButton icon={Check} primary>
							{run.card.approve}
						</MockButton>
					</div>
				</div>

				<div className="vx-chat__composer" aria-hidden="true">
					<span className="vx-chat__placeholder">{chrome.composer}</span>
					<span className="vx-chat__btn">
						<Mic />
					</span>
					<span className="vx-chat__btn vx-chat__btn--send">
						<ArrowUp />
					</span>
				</div>
			</div>
		</MockWindow>
	);
}
