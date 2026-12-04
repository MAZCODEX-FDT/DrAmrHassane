import { Database, ShieldAlert, Trash2, RotateCcw } from 'lucide-react'
import { leadStore, useLeads } from '../lib/store'
import { Card, PageHeader, btn, useL } from './shared'

export default function Settings() {
  const L = useL()
  const leads = useLeads()
  const demo = leads.filter((l) => l.demo).length
  return (
    <div>
      <PageHeader title={L('الإعدادات', 'Settings')} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={L('البيانات التجريبية', 'Demo data')}>
          <p className="text-sm text-mist">
            {L(`فيه ${demo} طلب تجريبي. امسحهم قبل ما تبدأ تستقبل طلبات حقيقية.`, `There are ${demo} demo leads. Clear them before you start taking real requests.`)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className={btn} onClick={() => leadStore.set((p) => p.filter((l) => !l.demo))}>
              <Trash2 className="h-4 w-4" /> {L('امسح التجريبي', 'Clear demo leads')}
            </button>
            <button className={btn} onClick={() => leadStore.reset()}>
              <RotateCcw className="h-4 w-4" /> {L('رجّع التجريبي', 'Restore demo')}
            </button>
          </div>
        </Card>
        <Card title={L('قبل الإطلاق', 'Before launch')}>
          <ul className="space-y-3 text-sm text-mist">
            <li className="flex gap-3">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              {L('ربط قاعدة بيانات (Supabase أو Firebase) بدل تخزين المتصفح.', 'Connect a database (Supabase or Firebase) instead of browser storage.')}
            </li>
            <li className="flex gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              {L('تسجيل دخول حقيقي للوحة التحكم بدل الرمز التجريبي.', 'Real sign-in for the dashboard instead of the demo passcode.')}
            </li>
            <li className="flex gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              {L('تأكيد الألقاب والمواعيد ورقم الحجز من الدكتور.', "Confirm the doctor's titles, hours and booking number.")}
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
