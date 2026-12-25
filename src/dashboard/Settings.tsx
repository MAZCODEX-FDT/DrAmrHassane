import { MessageCircle, ShieldAlert } from 'lucide-react'
import { Card, PageHeader, useL } from './shared'

export default function Settings() {
  const L = useL()
  return (
    <div>
      <PageHeader title={L('الإعدادات', 'Settings')} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={L('قبل الإطلاق', 'Before launch')}>
          <ul className="space-y-3 text-sm text-mist">
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {L('طلبات الحجز بتروح مباشرة لواتساب العيادة، ومش بتتسجل في لوحة التحكم.', 'Booking requests go straight to the clinic WhatsApp and are not stored in the dashboard.')}
            </li>
            <li className="flex gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {L('تسجيل دخول حقيقي للوحة التحكم بدل الرمز التجريبي.', 'Real sign-in for the dashboard instead of the demo passcode.')}
            </li>
            <li className="flex gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {L('تأكيد الألقاب والمواعيد ورقم الحجز من الدكتور.', "Confirm the doctor's titles, hours and booking number.")}
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
