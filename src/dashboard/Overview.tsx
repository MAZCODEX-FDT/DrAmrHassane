import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowUpRight, CalendarCheck, Inbox, Percent, UserCheck } from 'lucide-react'
import CountUp from '../components/reactbits/CountUp'
import { useLeads, type LeadSource } from '../lib/store'
import { useLang } from '../lib/i18n'
import { Badge, Card, PageHeader, concernLabel, fmtDate, sourceMeta, statusMeta, tooltipStyle, useL } from './shared'

export default function Overview() {
  const L = useL()
  const { lang } = useLang()
  const leads = useLeads()

  const stats = useMemo(() => {
    const now = Date.now()
    const in30 = leads.filter((l) => now - +new Date(l.createdAt) < 30 * 864e5)
    const prev30 = leads.filter((l) => {
      const age = now - +new Date(l.createdAt)
      return age >= 30 * 864e5 && age < 60 * 864e5
    })
    const converted = in30.filter((l) => l.status === 'booked' || l.status === 'attended').length
    const upcoming = leads
      .filter((l) => l.status === 'booked' && l.appointment && +new Date(l.appointment) > now)
      .sort((a, b) => a.appointment!.localeCompare(b.appointment!))
    const attended = in30.filter((l) => l.status === 'attended').length
    return {
      leads30: in30.length,
      delta: prev30.length ? Math.round(((in30.length - prev30.length) / prev30.length) * 100) : 0,
      conv: in30.length ? Math.round((converted / in30.length) * 100) : 0,
      upcoming,
      attended,
      newCount: leads.filter((l) => l.status === 'new').length,
    }
  }, [leads])

  const daily = useMemo(() => {
    const days: { d: string; leads: number; booked: number }[] = []
    for (let i = 29; i >= 0; i--) {
      const day = new Date(Date.now() - i * 864e5)
      const key = day.toDateString()
      const list = leads.filter((l) => new Date(l.createdAt).toDateString() === key)
      days.push({
        d: fmtDate(day.toISOString(), lang),
        leads: list.length,
        booked: list.filter((l) => l.status === 'booked' || l.status === 'attended').length,
      })
    }
    return days
  }, [leads, lang])

  const bySource = useMemo(() => {
    const m = new Map<LeadSource, number>()
    leads.forEach((l) => m.set(l.source, (m.get(l.source) ?? 0) + 1))
    return [...m.entries()].map(([k, v]) => ({ key: k, name: L(sourceMeta[k].ar, sourceMeta[k].en), value: v, color: sourceMeta[k].color })).sort((a, b) => b.value - a.value)
  }, [leads, L])

  const funnel = useMemo(() => {
    const total = leads.length || 1
    const contacted = leads.filter((l) => l.status !== 'new').length
    const booked = leads.filter((l) => ['booked', 'attended', 'no_show'].includes(l.status)).length
    const attended = leads.filter((l) => l.status === 'attended').length
    return [
      { label: L('طلبات', 'Leads'), v: leads.length, p: 100 },
      { label: L('تم التواصل', 'Contacted'), v: contacted, p: (contacted / total) * 100 },
      { label: L('حجز', 'Booked'), v: booked, p: (booked / total) * 100 },
      { label: L('حضر', 'Attended'), v: attended, p: (attended / total) * 100 },
    ]
  }, [leads, L])

  const kpis = [
    { icon: Inbox, label: L('طلبات آخر 30 يوم', 'Leads, last 30 days'), value: stats.leads30, suffix: '', hint: `${stats.delta >= 0 ? '+' : ''}${stats.delta}% ${L('عن الشهر اللي فات', 'vs previous')}` },
    { icon: Percent, label: L('نسبة التحويل لحجز', 'Lead → booking rate'), value: stats.conv, suffix: '%', hint: L('آخر 30 يوم', 'Last 30 days') },
    { icon: CalendarCheck, label: L('مواعيد قادمة', 'Upcoming appointments'), value: stats.upcoming.length, suffix: '', hint: L('محجوزة ومؤكدة', 'Booked') },
    { icon: UserCheck, label: L('زيارات تمت', 'Visits completed'), value: stats.attended, suffix: '', hint: L('آخر 30 يوم', 'Last 30 days') },
  ]

  return (
    <div>
      <PageHeader
        title={L('صباح الخير 👋', 'Good morning 👋')}
        subtitle={L(`عندك ${stats.newCount} طلب جديد مستني رد.`, `You have ${stats.newCount} new leads waiting for a reply.`)}
        actions={
          <Link to="/admin/leads" className="inline-flex items-center gap-2 rounded-xl bg-coral px-4 py-2 text-sm font-semibold text-ink">
            {L('رد على الطلبات', 'Reply to leads')}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <div className="flex items-center justify-between">
              <span className="text-xs text-mist">{k.label}</span>
              <k.icon className="h-4 w-4 text-coral" />
            </div>
            <div className="mt-3 font-serif text-4xl text-ivory">
              <CountUp to={k.value} duration={1.4} trigger="load" />
              {k.suffix}
            </div>
            <div className="mt-1 text-xs text-mist/80">{k.hint}</div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2" title={L('الطلبات والحجوزات (30 يوم)', 'Leads & bookings (30 days)')}>
          <div className="h-64" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={daily} margin={{ left: -20, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5fd6cf" stopOpacity={0.35} />
                    <stop offset="1" stopColor="#5fd6cf" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D97F6C" stopOpacity={0.4} />
                    <stop offset="1" stopColor="#D97F6C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="d" tick={{ fill: '#a9c0be', fontSize: 11 }} tickLine={false} axisLine={false} interval={4} />
                <YAxis tick={{ fill: '#a9c0be', fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="leads" name={L('طلبات', 'Leads')} stroke="#5fd6cf" strokeWidth={2} fill="url(#gl)" />
                <Area type="monotone" dataKey="booked" name={L('حجز', 'Booked')} stroke="#D97F6C" strokeWidth={2} fill="url(#gb)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title={L('مصادر الطلبات', 'Lead sources')}>
          <div className="h-40" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={bySource} dataKey="value" nameKey="name" innerRadius={48} outerRadius={70} paddingAngle={2} stroke="none">
                  {bySource.map((s) => (
                    <Cell key={s.key} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 space-y-2">
            {bySource.map((s) => (
              <li key={s.key} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-mist">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="text-ivory">{s.value}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title={L('مسار التحويل', 'Conversion funnel')}>
          <div className="space-y-4">
            {funnel.map((f, i) => (
              <div key={f.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-mist">{f.label}</span>
                  <span className="text-ivory">{f.v}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full" style={{ width: `${f.p}%`, background: ['#5fd6cf', '#7fb8c9', '#D97F6C', '#f0c2b6'][i] }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2" title={L('المواعيد الجاية', 'Upcoming appointments')} action={<Link to="/admin/schedule" className="text-xs text-coral">{L('الجدول', 'Schedule')}</Link>}>
          <ul className="divide-y divide-white/5">
            {stats.upcoming.slice(0, 6).map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-coral/20 bg-coral/[0.06] leading-none">
                    <span className="text-[10px] text-coral-2">{fmtDate(l.appointment!, lang, { month: 'short' })}</span>
                    <span className="mt-0.5 font-serif text-lg text-ivory">{new Date(l.appointment!).getDate()}</span>
                  </div>
                  <div>
                    <div className="text-sm text-ivory">{l.name}</div>
                    <div className="text-xs text-mist">
                      {L(concernLabel[l.concern]?.ar ?? '', concernLabel[l.concern]?.en ?? '')} ·{' '}
                      {new Date(l.appointment!).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: 'numeric', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <Badge status={l.status} />
              </li>
            ))}
            {!stats.upcoming.length && <li className="py-6 text-center text-sm text-mist">{L('مفيش مواعيد', 'No appointments')}</li>}
          </ul>
        </Card>
      </div>

      <p className="mt-6 text-xs text-mist/60">
        {L('ألوان الحالات:', 'Status colours:')}{' '}
        {Object.values(statusMeta)
          .map((s) => L(s.ar, s.en))
          .join(' · ')}
      </p>
    </div>
  )
}
