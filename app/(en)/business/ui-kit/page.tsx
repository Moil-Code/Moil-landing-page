import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
	AlertCircle,
	BarChart3,
	Bell,
	Brain,
	Briefcase,
	Building2,
	CalendarDays,
	CircleDollarSign,
	Clock,
	FileText,
	History,
	Home,
	Inbox,
	LayoutDashboard,
	Link2,
	Mail,
	MessageSquare,
	Plus,
	Receipt,
	Repeat,
	Send,
	Upload,
	Users,
	Wallet,
} from 'lucide-react';
import {
	ApprovalBar,
	Avatar,
	BarChart,
	Card,
	KanbanBoard,
	MockButton,
	MockHead,
	MockList,
	MockTable,
	MockTabs,
	MockWindow,
	StatTile,
	Tag,
	type Tone,
} from '../components/venture/VentureUI';

/**
 * DEV-ONLY workbench for the Venture layer (docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md, step 1).
 * Every primitive and the three product mocks the redesign will use, in one place,
 * so they can be checked in light and dark before any section uses them.
 *
 * It 404s in every production build (stagebeta and www included) and is noindex,
 * so it can never be crawled or reach the sitemap. All names and amounts are invented.
 */
export const metadata: Metadata = {
	title: { absolute: 'UI kit (dev only) | Moil' },
	robots: { index: false, follow: false },
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const moneyIn = [1850, 2400, 3100, 2650, 3900, 3300, 2800, 4150, 3600, 4400, 4980, 3915];

const tones: Tone[] = ['neutral', 'orange', 'blue', 'green', 'purple', 'red'];

const wrap = { maxWidth: 1180, margin: '0 auto', padding: '48px 20px 96px', display: 'grid', gap: 56 } as const;
const h2 = { fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--vx-text-2)', marginBottom: 14 } as const;

export default function VentureKitPage() {
	if (process.env.NODE_ENV === 'production') notFound();

	return (
		<div className="vx" style={{ background: 'var(--vx-bg-2)', minHeight: '100vh' }}>
			<div style={wrap}>
				<header>
					<h1 style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>Venture layer — UI kit</h1>
					<p className="vx-muted" style={{ marginTop: 6 }}>
						Dev-only. Primitives and product mocks for the /business redesign. Toggle the theme with
						localStorage <code>moil-theme</code> or the footer switch on /business.
					</p>
				</header>

				<section>
					<h2 style={h2}>Tags, dots, avatars, buttons</h2>
					<Card>
						<div style={{ display: 'grid', gap: 14 }}>
							<div className="vx-tags">
								{tones.map((t) => <Tag key={t} tone={t}>{t}</Tag>)}
								{tones.map((t) => <Tag key={`d${t}`} tone={t} dot>Status</Tag>)}
							</div>
							<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
								{tones.map((t, i) => <Avatar key={t} tone={t} initials={['AR', 'JM', 'LP', 'SK', 'DV', 'MT'][i]} />)}
								<span className="vx-avatars" style={{ marginLeft: 16 }}>
									<Avatar tone="blue" initials="AR" />
									<Avatar tone="green" initials="JM" />
									<Avatar tone="orange" initials="LP" />
								</span>
							</div>
							<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
								<MockButton icon={Plus} primary>New deal</MockButton>
								<MockButton>Stages</MockButton>
								<MockTabs items={['Board', 'List']} />
							</div>
						</div>
					</Card>
				</section>

				<section>
					<h2 style={h2}>Stat tiles</h2>
					<div className="vx-grid vx-grid--stats">
						<StatTile icon={Users} label="Contacts" value="248" trend={{ value: '+18%', dir: 'up' }} note="vs last 30 days" />
						<StatTile icon={Briefcase} label="Open deals" value="31" note="still open" />
						<StatTile icon={CircleDollarSign} label="Pipeline value" value="$42,600" note="open pipeline" />
						<StatTile icon={Receipt} label="Overdue" value="$480" trend={{ value: '1 invoice', dir: 'down' }} />
					</div>
				</section>

				<section>
					<h2 style={h2}>Mock: CRM — Sales pipeline</h2>
					<MockWindow
						float
						label="Moil CRM sales pipeline: deals in New, Contacted, Qualified and Proposal columns, with values and owners."
						crumb="CRM"
						app="CRM"
						chrome={{ back: 'Moil', jumpTo: 'Jump to…' }}
						nav={[
							{ label: 'Overview', icon: LayoutDashboard },
							{ label: 'Analytics', icon: BarChart3 },
							{ group: 'People' },
							{ label: 'Contacts', icon: Users },
							{ label: 'Companies', icon: Building2 },
							{ group: 'Pipeline' },
							{ label: 'Deals', icon: Briefcase, active: true },
							{ group: 'Work' },
							{ label: 'Appointments', icon: CalendarDays },
							{ label: 'Inbox', icon: Inbox },
							{ group: 'Outreach' },
							{ label: 'Follow-up emails', icon: Repeat },
						]}
					>
						<MockHead
							title="Sales pipeline"
							sub="Every open deal, and the ones won or lost in the last 30 days."
							actions={<><MockButton>Stages</MockButton><MockButton icon={Plus} primary>New deal</MockButton></>}
						/>
						<div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
							<MockTabs items={['Board', 'List']} />
							<span className="vx-muted" style={{ fontSize: 12 }}>Open <strong className="vx-num" style={{ color: 'var(--vx-text)' }}>$42,600</strong> · Weighted <strong className="vx-num" style={{ color: 'var(--vx-text)' }}>$18,240</strong></span>
						</div>
						<KanbanBoard
							columns={[
								{
									name: 'New', tone: 'blue', count: 12, sum: '$9,800',
									cards: [
										{ title: 'Pecan Street Lofts', value: '$2,400', meta: 'Turnover repairs', tags: [{ label: 'Property mgmt', tone: 'blue' }], owner: { initials: 'AR', tone: 'blue' } },
										{ title: 'Oak Hollow HOA', value: '$1,150', meta: 'Common areas', owner: { initials: 'JM', tone: 'green' } },
									],
								},
								{
									name: 'Contacted', tone: 'orange', count: 8, sum: '$14,300',
									cards: [
										{ title: 'Hill Country Rentals', value: '$6,500', meta: 'Replied yesterday', tags: [{ label: 'Hot', tone: 'red' }, { label: 'Referral', tone: 'purple' }], owner: { initials: 'AR', tone: 'blue' }, lift: true },
										{ title: 'Lakeline Dental', value: '$900', meta: 'Follow-up 2 of 3', owner: { initials: 'LP', tone: 'orange' } },
									],
								},
								{
									name: 'Qualified', tone: 'purple', count: 6, sum: '$11,200',
									cards: [
										{ title: 'Sunbelt Student Housing', value: '$7,800', meta: 'Site visit Thu', tags: [{ label: 'Booked', tone: 'green' }], owner: { initials: 'JM', tone: 'green' } },
									],
								},
								{
									name: 'Proposal', tone: 'green', count: 5, sum: '$7,300',
									cards: [
										{ title: 'Mesa Verde Apartments', value: '$4,100', meta: 'Quote sent', tags: [{ label: 'Quote', tone: 'blue' }], owner: { initials: 'AR', tone: 'blue' } },
									],
								},
							]}
						/>
					</MockWindow>
				</section>

				<section>
					<h2 style={h2}>Mock: Money — overview</h2>
					<MockWindow
						float
						label="Moil Money overview: outstanding, overdue, collected this month and monthly recurring revenue, a bar chart of money in by month, and recent invoices."
						crumb="Money"
						app="Money"
						chrome={{ back: 'Moil', jumpTo: 'Jump to…' }}
						nav={[
							{ label: 'Overview', icon: LayoutDashboard, active: true },
							{ group: 'Get paid' },
							{ label: 'Invoices', icon: Receipt },
							{ label: 'Quotes', icon: FileText },
							{ label: 'Subscriptions', icon: Repeat },
							{ group: 'Spend' },
							{ label: 'Bills', icon: Wallet },
							{ group: 'Books' },
							{ label: 'Transactions', icon: CircleDollarSign },
							{ label: 'Reports', icon: BarChart3 },
						]}
					>
						<MockHead
							title="Money"
							sub="Invoices, sales, bills and recurring revenue at a glance."
							actions={<><MockButton icon={Upload}>Import bank statement</MockButton><MockButton icon={Plus} primary>New invoice</MockButton></>}
						/>
						<div className="vx-grid vx-grid--stats">
							<StatTile icon={Clock} label="Outstanding" value="$1,240" note="3 open" />
							<StatTile icon={AlertCircle} label="Overdue" value="$480" note="1 overdue" />
							<StatTile icon={CircleDollarSign} label="Collected this month" value="$3,915" trend={{ value: '+12%', dir: 'up' }} />
							<StatTile icon={Repeat} label="Monthly recurring" value="$720" note="1 active" />
						</div>
						<div className="vx-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
							<Card title="Money in" sub="Everything received each month.">
								<BarChart
									data={months.map((label, i) => ({ label, short: label[0], value: moneyIn[i] }))}
									max={6000}
									ticks={['$6k', '$4.5k', '$3k', '$1.5k', '$0']}
									highlight={10}
									tip={{ label: 'November', value: '$4,980' }}
								/>
							</Card>
							<Card title="Invoices" link="View all" flush>
								<MockTable
									cols="minmax(0,1.6fr) minmax(0,1fr) auto auto"
									colsSm="minmax(0,1fr) auto auto"
									head={[{ content: 'Customer' }, { content: 'Due', optional: true }, { content: 'Status' }, { content: 'Amount', kind: 'num' }]}
									rows={[
										[{ content: <><Avatar initials="HC" tone="blue" />Hill Country Rentals</>, kind: 'strong' }, { content: 'Dec 12', kind: 'muted', optional: true }, { content: <Tag tone="blue" dot>Sent</Tag> }, { content: '$760', kind: 'num' }],
										[{ content: <><Avatar initials="BC" tone="orange" />Buda Café</>, kind: 'strong' }, { content: 'Nov 28', kind: 'muted', optional: true }, { content: <Tag tone="red" dot>Overdue</Tag> }, { content: '$480', kind: 'num' }],
										[{ content: <><Avatar initials="OH" tone="green" />Oak Hollow HOA</>, kind: 'strong' }, { content: 'Nov 20', kind: 'muted', optional: true }, { content: <Tag tone="green" dot>Paid</Tag> }, { content: '$1,150', kind: 'num' }],
										[{ content: <><Avatar initials="LD" tone="purple" />Lakeline Dental</>, kind: 'strong' }, { content: '—', kind: 'muted', optional: true }, { content: <Tag>Draft</Tag> }, { content: '$900', kind: 'num' }],
									]}
								/>
							</Card>
						</div>
					</MockWindow>
				</section>

				<section>
					<h2 style={h2}>Mock: Home — the morning brief</h2>
					<div style={{ maxWidth: 720 }}>
						<MockWindow
							float
							label="Moil Home: a morning brief with one approval waiting, today's appointments and what the AI team did overnight."
							crumb="Home"
						>
							<MockHead title="Good morning, Ana" sub="Your AI team kept working. Here is where things stand." />
							<ApprovalBar
								title="3 things are ready for your OK"
								note="Nothing goes out until you say so."
								actions={<MockButton primary>Review</MockButton>}
							/>
							<div className="vx-grid vx-grid--2">
								<Card title="Today" link="Calendar">
									<MockList
										items={[
											{ icon: CalendarDays, title: 'Site visit — Sunbelt Student Housing', sub: 'Booked from your booking link', meta: '10:00' },
											{ icon: MessageSquare, title: 'Call back Hill Country Rentals', sub: 'Asked for a quote on 14 units', meta: '2:30' },
										]}
									/>
								</Card>
								<Card title="What Moil did" link="See all">
									<MockList
										items={[
											{ icon: Mail, title: 'Drafted 4 follow-up emails', sub: 'Waiting for your OK', meta: '7:02' },
											{ icon: Receipt, title: 'Reminder ready for Buda Café', sub: '$480, 4 days late', meta: '6:45' },
											{ icon: Send, title: 'Week of posts staged', sub: '5 posts, Mon–Fri', meta: 'Sun' },
										]}
									/>
								</Card>
							</div>
						</MockWindow>
					</div>
				</section>

				<section>
					<h2 style={h2}>Lists on their own</h2>
					<div className="vx-grid vx-grid--2">
						<Card title="What Moil knows" sub="Facts with where each one came from.">
							<MockList
								items={[
									{ icon: Brain, title: 'Fixed written quotes on the spot', sub: 'What sets you apart', meta: <Tag tone="purple">CRM</Tag> },
									{ icon: Brain, title: 'Property managers, Central Texas', sub: 'Ideal customer', meta: <Tag tone="blue">Coach</Tag> },
								]}
							/>
						</Card>
						<Card title="Booking link" sub="Customers pick a time; it lands in your calendar.">
							<MockList
								items={[
									{ icon: Link2, title: 'Estimate visit · 30 min', sub: 'Your booking link', meta: <Tag tone="green" dot>On</Tag> },
									{ icon: Bell, title: 'Availability', sub: 'Mon–Fri, 8:00–4:00' },
									{ icon: History, title: 'Last booked', sub: 'Sunbelt Student Housing', meta: 'Today' },
									{ icon: Home, title: 'Add to website', sub: 'Put the booking page on your site' },
								]}
							/>
						</Card>
					</div>
				</section>
			</div>
		</div>
	);
}
