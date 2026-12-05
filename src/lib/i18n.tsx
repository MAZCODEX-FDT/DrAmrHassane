import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Bi, Lang } from './content'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (b: Bi) => string; dir: 'rtl' | 'ltr' }

const LangContext = createContext<Ctx | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('clinic.lang')
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    /* ignore */
  }
  return 'ar'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])
  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('clinic.lang', l)
    } catch {
      /* ignore */
    }
  }
  return <LangContext.Provider value={{ lang, setLang, dir, t: (b) => b[lang] }}>{children}</LangContext.Provider>
}

export function useLang() {
  const c = useContext(LangContext)
  if (!c) throw new Error('useLang outside LangProvider')
  return c
}

// Static UI strings (not editable from the CMS)
export const ui = {
  nav: {
    treatments: { ar: 'العلاجات', en: 'Treatments' },
    journey: { ar: 'رحلة الكشف', en: 'Your visit' },
    doctor: { ar: 'الدكتور', en: 'The doctor' },
    faq: { ar: 'أسئلة', en: 'FAQ' },
    contact: { ar: 'العنوان', en: 'Location' },
    blog: { ar: 'مقالات', en: 'Articles' },
    book: { ar: 'احجز', en: 'Book' },
  },
} satisfies Record<string, Record<string, Bi>>
