'use client';

import { AlertCircle, CircleDollarSign, Clock, Plus, Repeat } from 'lucide-react';
import { Avatar, Card, MockButton, MockHead, MockTable, MockWindow, StatTile, Tag, type Tone } from './venture/VentureUI';

/**
 * The bilingual slider's two layers: the same Moil Money screen in English and
 * in Spanish (redesign step 3, replacing two old sign-in screenshots).
 *
 * Both languages live HERE rather than in the translation tables on purpose:
 * the slider shows both at once, and a client module may not import both
 * tables (evals/localeBundles.test.js). Keep the two in step: same rows, same
 * amounts, same order, so the wipe lines up. Names and amounts are invented.
 */
const COPY = {
	en: {
		label: 'The Moil Money screen in English: outstanding, overdue, collected and recurring revenue, and recent invoices.',
		title: 'Money',
		sub: 'Invoices, sales, bills and recurring revenue at a glance.',
		newInvoice: 'New invoice',
		stats: [
			{ label: 'Outstanding', value: '$1,240', note: '3 open' },
			{ label: 'Overdue', value: '$480', note: '1 overdue' },
			{ label: 'Collected this month', value: '$3,915', note: 'Payments recorded' },
			{ label: 'Monthly recurring', value: '$720', note: '1 active' },
		],
		invoices: 'Invoices',
		viewAll: 'View all',
		head: ['Customer', 'Due', 'Status', 'Amount'],
		rows: [
			{ status: 'Sent', due: 'Dec 12' },
			{ status: 'Overdue', due: 'Nov 28' },
			{ status: 'Paid', due: 'Nov 20' },
		],
	},
	es: {
		label: 'La pantalla de Dinero de Moil en español: pendiente, vencido, cobrado e ingreso recurrente, y las últimas facturas.',
		title: 'Dinero',
		sub: 'Facturas, ventas, gastos e ingresos recurrentes de un vistazo.',
		newInvoice: 'Nueva factura',
		stats: [
			{ label: 'Pendiente', value: '$1,240', note: '3 abiertas' },
			{ label: 'Vencido', value: '$480', note: '1 vencida' },
			{ label: 'Cobrado este mes', value: '$3,915', note: 'Pagos registrados' },
			{ label: 'Recurrente mensual', value: '$720', note: '1 activa' },
		],
		invoices: 'Facturas',
		viewAll: 'Ver todas',
		head: ['Cliente', 'Vence', 'Estado', 'Monto'],
		rows: [
			{ status: 'Enviada', due: '12 dic' },
			{ status: 'Vencida', due: '28 nov' },
			{ status: 'Pagada', due: '20 nov' },
		],
	},
} as const;

const ROWS: { customer: string; initials: string; tone: Tone; statusTone: Tone; amount: string }[] = [
	{ customer: 'Hill Country Rentals', initials: 'HC', tone: 'blue', statusTone: 'blue', amount: '$760' },
	{ customer: 'Buda Cafe', initials: 'BC', tone: 'orange', statusTone: 'red', amount: '$480' },
	{ customer: 'Oak Hollow HOA', initials: 'OH', tone: 'green', statusTone: 'green', amount: '$1,150' },
];
const STAT_ICONS = [Clock, AlertCircle, CircleDollarSign, Repeat];

export function BilingualMoneyMock({ lang }: { lang: 'en' | 'es' }) {
	const c = COPY[lang];
	return (
		<div lang={lang}>
		<MockWindow label={c.label} crumb={c.title} className="vx-window--bare">
			<MockHead title={c.title} sub={c.sub} actions={<MockButton icon={Plus} primary>{c.newInvoice}</MockButton>} />
			<div className="vx-grid vx-grid--stats">
				{c.stats.map((s, i) => (
					<StatTile key={s.label} icon={STAT_ICONS[i]} label={s.label} value={s.value} note={s.note} />
				))}
			</div>
			<Card title={c.invoices} link={c.viewAll} flush>
				<MockTable
					cols="minmax(0,1.6fr) minmax(0,1fr) auto auto"
					colsSm="minmax(0,1fr) auto auto"
					head={[{ content: c.head[0] }, { content: c.head[1], optional: true }, { content: c.head[2] }, { content: c.head[3], kind: 'num' }]}
					rows={ROWS.map((r, i) => [
						{ content: <><Avatar initials={r.initials} tone={r.tone} />{r.customer}</>, kind: 'strong' },
						{ content: c.rows[i].due, kind: 'muted', optional: true },
						{ content: <Tag tone={r.statusTone} dot>{c.rows[i].status}</Tag> },
						{ content: r.amount, kind: 'num' },
					])}
				/>
			</Card>
		</MockWindow>
		</div>
	);
}
