'use client';

import { ArrowRight, Check, Lock } from 'lucide-react';
import { useLanguageContext } from '../../../../src/common/components/I18nProvider';
import { appendLangToUrl } from '../utils/appendLangToUrl';
import { getRegisterUrl } from '../preview/previewClient';
import { toolHref, type ToolId } from '../productLinks';
import { AgentMock } from './AgentMock';
import { TOOL_ICONS } from './toolIcons';

/**
 * The Moil agent (2026-12-02, owner: "everything is agentic, that is what makes
 * us stand out"). One section, linear like the product sections: the header,
 * the Co-founder chat running a request across Money and the CRM, then what
 * you can ask it to do in each product, each linking to that product's page.
 * Copy: business.agent (en.ts / es.ts), facts from the app code, see there.
 */
export function AgentSection() {
	const { t, lang } = useLanguageContext();
	const c = t.business.agent;
	const more: Record<ToolId, string> = {
		crm: t.business.crm.more,
		money: t.business.money.more,
		businessPlan: t.business.planning.more,
		moil360: t.business.marketing.more,
	};
	return (
		<section id="agent" className="vx-section vx-agent" aria-labelledby="agent-heading">
			<div className="vx-section__inner">
				<header className="positioning__header">
					<div className="section-tag rv">{c.tag}</div>
					<h2 id="agent-heading" className="section-headline rv">
						{c.headline} <span className="business-accent-text">{c.headlineHighlight}</span>
					</h2>
					<p className="positioning__sub rv d1">{c.sub}</p>
				</header>

				<div className="vx-section__visual vx-agent__stage rv d1">
					<AgentMock run={c.run} chrome={c.chrome} />
				</div>

				<div className="vx-agent__can">
					<h3 className="vx-agent__subhead rv">{c.productsTitle}</h3>
					<ul className="vx-agent__products">
						{c.products.map((p) => {
							const tool = p.tool as ToolId;
							const Icon = TOOL_ICONS[tool];
							return (
								<li key={p.tool} className="vx-agent__product rv">
									<span className="vx-agent__icon" aria-hidden="true">
										<Icon size={18} />
									</span>
									<h4 className="vx-agent__title">{p.title}</h4>
									<ul className="vx-agent__list">
										{p.items.map((item) => (
											<li key={item}>
												<Check size={14} strokeWidth={2.5} aria-hidden="true" />
												<span>{item}</span>
											</li>
										))}
									</ul>
									<a className="vx-agent__more" href={toolHref(tool, lang)}>
										{more[tool]}
										<ArrowRight size={15} aria-hidden="true" />
									</a>
								</li>
							);
						})}
					</ul>
				</div>

				<div className="vx-rule rv">
					<span className="vx-rule__icon" aria-hidden="true">
						<Lock size={18} />
					</span>
					<p>{c.note}</p>
					<a href={appendLangToUrl(getRegisterUrl(), lang)} className="vx-cta" data-signup-cta="agent">
						{c.cta}
					</a>
				</div>
			</div>
		</section>
	);
}
