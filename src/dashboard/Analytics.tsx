import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts'
import { demoTraffic } from '../lib/demo'
import { useLeads, type LeadSource } from '../lib/store'
import { Card, PageHeader, concernLabel, sourceMeta, tooltipStyle, useL } from './shared'

export default function Analytics() {
  const L = useL()
  const leads = useLeads()
  const traffic = useMemo(demoTraffic, [])

  const bySource = useMemo(() => {
    return (Object.keys(sourceMeta) as LeadSource[]).map((s) => {
      const list = leads.filter((l) => l.source === s)
      const booked = list.filter((l) => ['booked', 'attended'].includes(l.status)).length
      return { name: L(sourceMeta[s].ar, sourceMeta[s].en), leads: list.length, booked, rate: list.length ? Math.round((booked / list.length) * 100) : 0, color: sourceMeta[s].color }
    })
  }, [leads, L])

  const byConcern = useMemo(() => {
    const m = new Map<string, number>()
    leads.forEach((l) => m.set(l.concern, (m.get(l.concern) ?? 0) + 1))
    return [...m.entries()].map(([k, v]) => ({ name: L(concernLabel[k]?.ar ?? k, concernLabel[k]?.en ?? k), v })).sort((a, b) => b.v - a.v)
  }, [leads, L])
  const maxConcern = Math.max(1, ...byConcern.map((c) => c.v))

  const totals = traffic.reduce((a, w) => ({ visits: a.visits + w.visits, leads: a.leads + w.leads, spend: a.spend + w.spend }), { visits: 0, leads: 0, spend: 0 })
  const cpl = Math.round(totals.spend / Math.max(1, totals.leads))

  const axis = { tick: { fill: '#a9c0be', fontSize: 11 }, tickLine: false, axisLine: false }

  return (
    <div>
      <PageHeader title={L('التحليلات', 'Analytics')} subtitle={L('أداء الموقع والإعلانات (أرقام تجريبية لحد ربط Meta و Google Analytics).', 'Website and ad performance (sample figures until Meta and Google Analytics are connected).')} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          [L('زيارات (12 أسبوع)', 'Visits (12 wks)'), totals.visits.toLocaleString()],
          [L('طلبات من الموقع', 'Site leads'), totals.leads.toLocaleString()],
          [L('صرف الإعلانات', 'Ad spend'), `${totals.spend.toLocaleString()} EGP`],
          [L('تكلفة الطلب', 'Cost per lead'), `${cpl} EGP`],
        ].map(([k, v]) => (
          <Card key={k}>
            <div className="text-xs text-mist">{k}</div>
            <div className="mt-2 font-serif text-3xl text-ivory">{v}</div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title={L('الزيارات والطلبات أسبوعياً', 'Weekly visits & leads')}>
          <div className="h-64" dir="ltr">
            <ResponsiveContainer>
              <LineChart data={traffic} margin={{ left: -10, right: 8, top: 8 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="week" {...axis} />
                <YAxis yAxisId="v" {...axis} />
                <YAxis yAxisId="l" orientation="right" {...axis} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#a9c0be' }} />
                <Line yAxisId="v" type="monotone" dataKey="visits" name={L('زيارات', 'Visits')} stroke="#5fd6cf" strokeWidth={2} dot={false} />
                <Line yAxisId="l" type="monotone" dataKey="leads" name={L('طلبات', 'Leads')} stroke="#D97F6C" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title={L('الطلبات والحجز حسب المصدر', 'Leads & bookings by source')}>
          <div className="h-64" dir="ltr">
            <ResponsiveContainer>
              <BarChart data={bySource} margin={{ left: -20, right: 8, top: 8 }} barGap={4}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" {...axis} />
                <YAxis {...axis} allowDecimals={false} />
                <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="leads" name={L('طلبات', 'Leads')} fill="#5fd6cf" radius={[6, 6, 0, 0]} />
                <Bar dataKey="booked" name={L('حجز', 'Booked')} fill="#D97F6C" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title={L('نسبة الحجز لكل مصدر', 'Booking rate per source')}>
          <ul className="space-y-3">
            {[...bySource].sort((a, b) => b.rate - a.rate).map((s) => (
              <li key={s.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-mist">{s.name}</span>
                  <span className="text-ivory">{s.rate}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5">
                  <div className="h-full rounded-full" style={{ width: `${s.rate}%`, background: s.color }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card title={L('أكتر حاجة بيسألوا عليها', 'Most requested')}>
          <ul className="space-y-3">
            {byConcern.map((c) => (
              <li key={c.name} className="flex items-center gap-3 text-sm">
                <span className="w-24 shrink-0 text-mist">{c.name}</span>
                <div className="h-6 flex-1 rounded-md bg-white/[0.03]">
                  <div className="flex h-full items-center rounded-md bg-gradient-to-r from-teal/50 to-coral/50 px-2 text-xs text-ivory" style={{ width: `${(c.v / maxConcern) * 100}%` }}>
                    {c.v}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
