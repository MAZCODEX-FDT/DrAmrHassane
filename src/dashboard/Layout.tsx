import { useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { LayoutDashboard, Users, CalendarDays, PenSquare, BarChart3, Settings, Newspaper, ExternalLink, PanelRightClose, PanelLeftClose, LogOut, Menu, X } from 'lucide-react'
import { Monogram } from '../landing/Chrome'
import { useLang } from '../lib/i18n'
import { useL } from './shared'
import { useLeads } from '../lib/store'

// Collapsible sidebar inspired by the 21st.dev "Sidebar" component.
export default function DashLayout({ onLogout }: { onLogout: () => void }) {
  const L = useL()
  const { lang, setLang } = useLang()
  const [collapsed, setCollapsed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const leads = useLeads()
  const newCount = leads.filter((l) => l.status === 'new').length
  const loc = useLocation()

  const items = [
    { to: '/admin', end: true, icon: LayoutDashboard, label: L('نظرة عامة', 'Overview') },
    { to: '/admin/leads', icon: Users, label: L('الحجوزات والعملاء', 'Bookings & leads'), badge: newCount },
    { to: '/admin/schedule', icon: CalendarDays, label: L('جدول المواعيد', 'Schedule') },
    { to: '/admin/content', icon: PenSquare, label: L('محتوى الموقع', 'Site content') },
    { to: '/admin/blog', icon: Newspaper, label: L('المقالات', 'Blog') },
    { to: '/admin/analytics', icon: BarChart3, label: L('التحليلات', 'Analytics') },
    { to: '/admin/settings', icon: Settings, label: L('الإعدادات', 'Settings') },
  ]
  const CollapseIcon = lang === 'ar' ? PanelRightClose : PanelLeftClose

  const nav = (
    <nav className="flex flex-1 flex-col gap-1">
      {items.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          end={it.end}
          onClick={() => setMobile(false)}
          className={({ isActive }) =>
            `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${isActive ? 'text-ivory' : 'text-mist hover:bg-white/[0.04] hover:text-ivory'}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl border border-coral/20 bg-coral/[0.08]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <it.icon className={`relative h-[18px] w-[18px] shrink-0 ${isActive ? 'text-coral-2' : ''}`} />
              {!collapsed && <span className="relative flex-1 truncate">{it.label}</span>}
              {!!it.badge && !collapsed && <span className="relative rounded-full bg-sky-400/15 px-2 text-xs text-sky-300">{it.badge}</span>}
              {!!it.badge && collapsed && <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-sky-400" />}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )

  const footer = (
    <div className="mt-4 space-y-1 border-t border-white/5 pt-4">
      <Link to="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-mist hover:bg-white/[0.04] hover:text-ivory">
        <ExternalLink className="h-[18px] w-[18px] shrink-0" />
        {!collapsed && L('عرض الموقع', 'View site')}
      </Link>
      <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-mist hover:bg-white/[0.04] hover:text-ivory">
        <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center text-[11px] font-bold">{lang === 'ar' ? 'EN' : 'ع'}</span>
        {!collapsed && (lang === 'ar' ? 'English' : 'العربية')}
      </button>
      <button onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-mist hover:bg-white/[0.04] hover:text-ivory">
        <LogOut className="h-[18px] w-[18px] shrink-0" />
        {!collapsed && L('خروج', 'Sign out')}
      </button>
    </div>
  )

  return (
    <div className="dash flex min-h-screen bg-ink">
      {/* desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 264 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="sticky top-0 hidden h-screen shrink-0 flex-col border-e border-white/5 bg-ink-2/60 p-3 md:flex"
      >
        <div className="mb-6 flex items-center justify-between gap-2 px-1 pt-2">
          <div className="flex items-center gap-3 overflow-hidden">
            <Monogram className="h-9 w-9 shrink-0" />
            {!collapsed && (
              <div className="leading-tight">
                <div className="font-display text-sm text-ivory">{L('د. عمرو حسان', 'Dr. Amr Hassane')}</div>
                <div className="text-[11px] text-mist">{L('لوحة التحكم', 'Clinic dashboard')}</div>
              </div>
            )}
          </div>
          <button onClick={() => setCollapsed(!collapsed)} className="rounded-lg p-1.5 text-mist hover:bg-white/5 hover:text-ivory" aria-label="Collapse sidebar">
            <CollapseIcon className={`h-4 w-4 transition ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>
        {nav}
        {footer}
      </motion.aside>

      {/* mobile top bar + drawer */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-white/5 bg-ink/90 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center gap-2">
          <Monogram className="h-8 w-8" />
          <span className="font-display text-sm">{L('لوحة التحكم', 'Dashboard')}</span>
        </div>
        <button onClick={() => setMobile(true)} className="rounded-lg border border-white/10 p-2" aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {mobile && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobile(false)} />
          <div className="absolute inset-y-0 start-0 flex w-72 flex-col bg-ink-2 p-4">
            <button onClick={() => setMobile(false)} className="mb-4 self-end rounded-lg p-2 text-mist" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            {nav}
            {footer}
          </div>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 pb-10 pt-20 md:px-8 md:pt-8">
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-coral/20 bg-coral/[0.06] px-4 py-2.5 text-xs text-coral-2">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          {L(
            'وضع تجريبي: البيانات محفوظة في المتصفح ده بس، والأرقام الموجودة بيانات تجريبية. محتاج قاعدة بيانات قبل استقبال بيانات مرضى حقيقية.',
            'Demo mode: data is stored in this browser only and figures are sample data. Connect a database before handling real patient data.',
          )}
        </div>
        <motion.div key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Outlet />
        </motion.div>
      </main>
    </div>
  )
}
