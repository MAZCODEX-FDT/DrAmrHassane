import type { Lead, LeadSource, LeadStatus } from './store'

// Synthetic demo records so the dashboard has something to show.
// They are flagged demo: true and can be cleared from Settings. No real patient data.

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

const first = ['منى', 'سارة', 'هبة', 'ريم', 'نهى', 'دينا', 'ياسمين', 'مها', 'إيمان', 'رانيا', 'أحمد', 'كريم', 'عمر', 'شريف', 'هشام', 'طارق', 'نادية', 'لبنى', 'مريم', 'سلمى']
const last = ['ع.', 'م.', 'ح.', 'س.', 'ف.', 'ك.', 'ن.', 'ر.']
const concerns = ['laser', 'laser', 'foam', 'spider', 'spider', 'diabetic', 'arterial', 'other']
const sources: LeadSource[] = ['facebook', 'facebook', 'instagram', 'whatsapp', 'whatsapp', 'google', 'website', 'website', 'referral']
const days = ['tue', 'fri', 'sat']

export function seedLeads(): Lead[] {
  const r = rng(20261204)
  const now = Date.now()
  const out: Lead[] = []
  for (let i = 0; i < 72; i++) {
    const ageDays = Math.floor(Math.pow(r(), 1.4) * 60)
    const created = new Date(now - ageDays * 864e5 - Math.floor(r() * 864e5))
    let status: LeadStatus
    const p = r()
    if (ageDays < 3) status = p < 0.6 ? 'new' : 'contacted'
    else if (p < 0.12) status = 'new'
    else if (p < 0.32) status = 'contacted'
    else if (p < 0.55) status = 'booked'
    else if (p < 0.82) status = 'attended'
    else if (p < 0.9) status = 'no_show'
    else status = 'lost'
    const lead: Lead = {
      id: `demo-${i}`,
      name: `${first[Math.floor(r() * first.length)]} ${last[Math.floor(r() * last.length)]}`,
      phone: `010 •••• ${String(1000 + Math.floor(r() * 8999))}`,
      concern: concerns[Math.floor(r() * concerns.length)],
      preferredDay: days[Math.floor(r() * days.length)],
      message: '',
      source: sources[Math.floor(r() * sources.length)],
      status,
      createdAt: created.toISOString(),
      notes: '',
      demo: true,
    }
    if (status === 'booked') {
      const d = new Date(now + Math.floor(r() * 14 + 1) * 864e5)
      d.setHours(17 + Math.floor(r() * 5), r() < 0.5 ? 0 : 30, 0, 0)
      lead.appointment = d.toISOString()
    } else if (status === 'attended' || status === 'no_show') {
      const d = new Date(created.getTime() + Math.floor(r() * 6 + 1) * 864e5)
      d.setHours(17 + Math.floor(r() * 5), 0, 0, 0)
      lead.appointment = d.toISOString()
    }
    out.push(lead)
  }
  return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

// Weekly marketing figures for the analytics page (illustrative).
export function demoTraffic() {
  const r = rng(42)
  const weeks: { week: string; visits: number; leads: number; spend: number }[] = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.now() - i * 7 * 864e5)
    const base = 900 + (11 - i) * 120
    const visits = Math.round(base + r() * 400)
    weeks.push({
      week: `${d.getDate()}/${d.getMonth() + 1}`,
      visits,
      leads: Math.round(visits * (0.035 + r() * 0.02)),
      spend: Math.round(2500 + r() * 1800 + (11 - i) * 120),
    })
  }
  return weeks
}
