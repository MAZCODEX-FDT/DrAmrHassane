import { useState } from 'react'
import { Lock } from 'lucide-react'
import Aurora from '../components/reactbits/Aurora'
import { Logo } from '../landing/Chrome'
import { useL, input } from './shared'

// DEMO GATE ONLY. This is not security: the passcode ships in the browser bundle.
// Replace with real authentication (e.g. Supabase Auth) before storing patient data.
export const DEMO_PASSCODE = 'clinic2026'

export default function Login({ onLogin }: { onLogin: () => void }) {
  const L = useL()
  const [code, setCode] = useState('')
  const [err, setErr] = useState(false)
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5">
      <div className="absolute inset-0 opacity-50">
        <Aurora colorStops={['#195A5F', '#12B8B0', '#D97F6C']} amplitude={0.7} speed={0.4} brightness={0.7} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (code.trim() === DEMO_PASSCODE) onLogin()
          else setErr(true)
        }}
        className="glass relative w-full max-w-sm rounded-[28px] p-8"
      >
        <Logo className="mx-auto block h-16 text-ivory" />
        <h1 className="mt-5 text-center font-display text-2xl text-ivory">{L('لوحة تحكم العيادة', 'Clinic dashboard')}</h1>
        <p className="mt-1 text-center text-sm text-mist">{L('د. عمرو حسان', 'Dr. Amr Hassane')}</p>
        <label className="mt-8 grid gap-2">
          <span className="text-xs text-mist">{L('رمز الدخول', 'Passcode')}</span>
          <input type="password" value={code} onChange={(e) => { setCode(e.target.value); setErr(false) }} className={input} dir="ltr" autoFocus />
        </label>
        {err && <p className="mt-2 text-xs text-red-300">{L('الرمز مش صحيح', 'Incorrect passcode')}</p>}
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-coral py-3 font-semibold text-ink">
          <Lock className="h-4 w-4" /> {L('دخول', 'Sign in')}
        </button>
        <p className="mt-4 text-center text-[11px] text-mist/60">{L('نسخة تجريبية. الرمز في ملف README.', 'Demo build. Passcode is in the README.')}</p>
      </form>
    </div>
  )
}
