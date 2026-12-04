import { useRef, useState, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus, Check, Clock, MapPin, ShieldCheck, Sparkles, FileText, Stethoscope, Waves, MessageCircle, Building2, Play } from 'lucide-react'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import FadeContent from '../components/reactbits/FadeContent'
import GradientText from '../components/reactbits/GradientText'
import ImageAccordion from '../components/ui/ImageAccordion'
import ContainerScroll from '../components/ui/ContainerScroll'
import { Monogram } from './Chrome'
import { gsap, scrollToId } from '../lib/smooth'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'
import type { Bi } from '../lib/content'

const spot = { '--spotlight-card-surface': '#0f2729' } as React.CSSProperties

export function Eyebrow({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-5 flex items-center gap-3 text-[13px] tracking-[0.18em] text-coral ${center ? 'justify-center' : ''}`}>
      <span className="h-px w-8 bg-coral/60" />
      <span className="uppercase">{children}</span>
    </div>
  )
}

export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] text-ivory ${className}`}>{children}</h2>
}

/* ---------------- Marquee (21st.dev "Logo Cloud" style) ---------------- */
export function Marquee() {
  const { lang } = useLang()
  const items =
    lang === 'ar'
      ? ['أشعة دوبلكس', 'ليزر الدوالي', 'الحقن بالرغوة', 'الشعيرات الدموية', 'القدم السكري', 'شرايين الساق', 'Eterna Healthcare City', 'ميفيدا · التجمع الخامس']
      : ['Duplex Ultrasound', 'Endovenous Laser', 'Foam Sclerotherapy', 'Spider Veins', 'Diabetic Foot', 'Leg Arteries', 'Eterna Healthcare City', 'Mivida · New Cairo']
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-ink-2/50 py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" dir="ltr">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-12">
        {row.map((x, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-xl text-ivory/50">
            {x}
            <span className="text-coral/60">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}

/* ---------------- Scroll reveal statement ---------------- */
export function Concern() {
  const { t, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const text: Bi = {
    ar: 'دوالي الساقين في الأغلب مش خطيرة، وبتزيد ببطء على سنين. بس مش شكل وخلاص: الوجع والتقل والتورم والهرش رسائل من رجليك. والخبر الحلو إن علاجها النهارده بقى أبسط وأهدى من أي وقت.',
    en: 'Varicose veins are usually not dangerous, and they progress slowly over years. But they are not only cosmetic: aching, heaviness, swelling and itching are your legs talking. The good news is that treatment today is simpler and gentler than ever.',
  }
  useGSAP(
    () => {
      gsap.fromTo(
        '.cr-word',
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.cr-text', start: 'top 80%', end: 'bottom 45%', scrub: true } },
      )
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  )
  return (
    <section ref={root} className="relative mx-auto max-w-5xl px-5 py-28 md:px-8 md:py-40">
      <Eyebrow>{lang === 'ar' ? 'هل هي خطيرة؟' : 'Is it serious?'}</Eyebrow>
      <p className="cr-text font-display text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.45] text-ivory">
        {t(text)
          .split(' ')
          .map((w, i) => (
            <span key={i} className="cr-word">
              {w}{' '}
            </span>
          ))}
      </p>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {[
          { ar: 'لون الجلد حوالين الكاحل اتغيّر', en: 'Skin colour change around the ankle' },
          { ar: 'جرح في الرجل ماخفّش في أسبوعين', en: 'A leg wound not healed in two weeks' },
          { ar: 'وريد ناشف وبيوجع أو تورم مفاجئ', en: 'A hard, painful vein or sudden swelling' },
        ].map((x, i) => (
          <FadeContent key={i} blur duration={0.9} delay={i * 0.1}>
            <div className="flex items-start gap-3 rounded-2xl border border-[#f2b46b]/25 bg-[#f2b46b]/[0.05] p-5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f2b46b]" />
              <p className="text-[15px] leading-7 text-ivory/90">
                <span className="block text-xs text-[#f6cc94]">{lang === 'ar' ? 'لازم تتشاف لو:' : 'See a specialist if:'}</span>
                {t(x)}
              </p>
            </div>
          </FadeContent>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Treatments ---------------- */
export function Treatments() {
  const { t, lang } = useLang()
  const c = useContent()
  const items = c.treatments.filter((x) => x.visible).map((x) => ({ id: x.id, title: t(x.title), tag: t(x.tag), body: t(x.body) }))
  return (
    <section id="treatments" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>{lang === 'ar' ? 'العلاجات' : 'Treatments'}</Eyebrow>
          <H2>
            {lang === 'ar' ? 'علاج على مقاس ' : 'Care tailored to '}
            <GradientText colors={['#D97F6C', '#f7d9cf', '#5fd6cf', '#D97F6C']} animationSpeed={6} className="inline">
              {lang === 'ar' ? 'وريدك أنت' : 'your veins'}
            </GradientText>
          </H2>
        </div>
        <p className="max-w-md text-mist">
          {lang === 'ar'
            ? 'كل وريد له علاجه، وأشعة الدوبلكس هي اللي بتحدد. ده اللي بنقدمه في العيادة:'
            : 'Every vein has its own answer, and the duplex ultrasound decides. What we offer at the clinic:'}
        </p>
      </div>
      <ImageAccordion
        items={items}
        cta={() => (
          <span
            onClick={(e) => {
              e.stopPropagation()
              scrollToId('booking')
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-coral-2"
          >
            {lang === 'ar' ? 'احجز استشارة' : 'Book a consultation'}
          </span>
        )}
      />
    </section>
  )
}

/* ---------------- Journey: pinned 4 steps ---------------- */
export function Journey() {
  const { t, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const steps: { icon: ReactNode; title: Bi; body: Bi }[] = [
    { icon: <MessageCircle className="h-5 w-5" />, title: { ar: 'بنسمع منك', en: 'We listen' }, body: { ar: 'الشكوى بدأت إمتى، وإيه اللي بيضايقك فعلاً. من غير استعجال.', en: 'When it started and what truly bothers you. No rush.' } },
    { icon: <Stethoscope className="h-5 w-5" />, title: { ar: 'فحص دقيق', en: 'Careful exam' }, body: { ar: 'الدكتور بنفسه بيفحص الرجلين واقف وقاعد.', en: 'The doctor personally examines both legs, standing and seated.' } },
    { icon: <Waves className="h-5 w-5" />, title: { ar: 'أشعة دوبلكس', en: 'Duplex ultrasound' }, body: { ar: 'في نفس الزيارة، بتحدد درجة الدوالي ومصدرها بالظبط.', en: 'In the same visit, it maps the grade and exact source.' } },
    { icon: <FileText className="h-5 w-5" />, title: { ar: 'خطة مكتوبة', en: 'Written plan' }, body: { ar: 'تخرج عارف الاختيارات والتكلفة والخطوة الجاية.', en: 'You leave knowing your options, cost and next step.' } },
  ]
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1800', pin: true, scrub: 0.8 },
        })
        tl.fromTo('.jr-bar', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 4 }, 0)
        gsap.utils.toArray<HTMLElement>('.jr-step').forEach((el, i) => {
          tl.fromTo(el, { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, i * 1)
          tl.fromTo(el.querySelector('.jr-dot'), { scale: 0.6, backgroundColor: '#163a3d' }, { scale: 1, backgroundColor: '#D97F6C', duration: 0.4 }, i * 1)
        })
      })
    },
    { scope: root },
  )
  return (
    <section id="journey" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-2/40 py-24">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Eyebrow>{lang === 'ar' ? 'رحلة الكشف' : 'Your visit'}</Eyebrow>
        <H2 className="max-w-3xl">{lang === 'ar' ? 'الكشف في ٤ خطوات، وتخرج بخطة واضحة' : 'Four steps, and you leave with a clear plan'}</H2>
        <div className="relative mt-20">
          <div className="absolute inset-x-0 top-[22px] hidden h-px bg-white/10 md:block" />
          <div className="jr-bar absolute inset-x-0 top-[22px] hidden h-px origin-[var(--o)] bg-gradient-to-l from-coral to-teal-2 md:block" style={{ ['--o' as string]: lang === 'ar' ? 'right' : 'left' }} />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={i} className="jr-step relative">
                <div className="jr-dot relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-coral/40 bg-ink-3 text-ivory">{s.icon}</div>
                <div className="mt-6 font-serif text-sm text-coral/80">0{i + 1}</div>
                <h3 className="mt-1 font-display text-2xl text-ivory">{t(s.title)}</h3>
                <p className="mt-2 text-[15px] leading-7 text-mist">{t(s.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Written plan showcase (ContainerScroll) ---------------- */
export function PlanShowcase() {
  const { lang } = useLang()
  const c = useContent()
  const ar = lang === 'ar'
  return (
    <section className="relative overflow-hidden px-5 md:px-8">
      <ContainerScroll
        header={
          <>
            <Eyebrow center>{ar ? 'الخطة المكتوبة' : 'The written plan'}</Eyebrow>
            <H2>
              {ar ? 'مفيش مفاجآت.' : 'No surprises.'}
              <br />
              <span className="text-coral-grad">{ar ? 'كل حاجة مكتوبة قدامك.' : 'Everything in writing.'}</span>
            </H2>
          </>
        }
      >
        <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
          <div className="border-b border-white/5 p-6 md:border-b-0 md:border-e md:p-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Monogram className="h-10 w-10" />
                <div>
                  <div className="font-display text-lg text-ivory">{ar ? c.doctorName.ar : c.doctorName.en}</div>
                  <div className="text-xs text-mist">{ar ? 'خطة علاج · نموذج توضيحي' : 'Treatment plan · Sample'}</div>
                </div>
              </div>
              <span className="rounded-full border border-teal-2/30 bg-teal/10 px-3 py-1 text-xs text-teal-2">{ar ? 'نموذج' : 'Sample'}</span>
            </div>
            <div className="hairline my-6" />
            <dl className="grid grid-cols-2 gap-5 text-sm">
              {[
                [ar ? 'التشخيص' : 'Diagnosis', ar ? 'دوالي الساق اليمين' : 'Right leg varicose veins'],
                [ar ? 'الدرجة (CEAP)' : 'Grade (CEAP)', 'C2'],
                [ar ? 'المصدر' : 'Source', ar ? 'الوريد الصافن الكبير' : 'Great saphenous vein'],
                [ar ? 'الأشعة' : 'Imaging', ar ? 'دوبلكس · نفس الزيارة' : 'Duplex · same visit'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-mist">{k}</dt>
                  <dd className="mt-1 text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 rounded-2xl border border-coral/20 bg-coral/[0.06] p-5">
              <div className="text-xs text-coral-2">{ar ? 'الاختيار المقترح' : 'Recommended option'}</div>
              <div className="mt-1 font-display text-2xl text-ivory">{ar ? 'ليزر للوريد الرئيسي + رغوة للفروع' : 'Laser for the main vein + foam for branches'}</div>
            </div>
          </div>
          <div className="p-6 md:p-10">
            <div className="text-xs text-mist">{ar ? 'الخطوات' : 'Steps'}</div>
            <ul className="mt-4 space-y-4">
              {(ar
                ? ['جلسة ليزر ببنج موضعي (حوالي ساعة)', 'المرواح في نفس اليوم مع شراب ضاغط', 'متابعة بعد أسبوع بالأشعة', 'جلسة رغوة للفروع لو محتاجة']
                : ['One laser session under local anaesthetic (about an hour)', 'Home the same day with compression stockings', 'Follow-up ultrasound after one week', 'Foam session for branches if needed']
              ).map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal-2">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] text-ivory/90">{s}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                [ar ? 'جلسات' : 'Sessions', '1–2'],
                [ar ? 'الرجوع للشغل' : 'Back to work', ar ? '١–٢ يوم' : '1–2 days'],
                [ar ? 'التكلفة' : 'Cost', ar ? 'في الكشف' : 'At visit'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <div className="font-serif text-xl text-ivory">{v}</div>
                  <div className="mt-1 text-[11px] text-mist">{k}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[11px] leading-5 text-mist/70">
              {ar ? 'نموذج للتوضيح فقط. الخطة الفعلية بيحددها الدكتور بعد الكشف والأشعة.' : 'Illustrative sample only. Your actual plan is set by the doctor after examination and ultrasound.'}
            </p>
          </div>
        </div>
      </ContainerScroll>
    </section>
  )
}

/* ---------------- Laser vs Foam ---------------- */
export function Compare() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const cards = [
    {
      title: ar ? 'الليزر' : 'Laser',
      for: ar ? 'للوريد الرئيسي' : 'For the main vein',
      rows: ar ? ['بنج موضعي', 'من غير جرح جراحي', 'المرواح في نفس اليوم', 'جلسة واحدة غالباً'] : ['Local anaesthetic', 'No surgical incision', 'Home the same day', 'Usually one session'],
      accent: '#D97F6C',
    },
    {
      title: ar ? 'الحقن بالرغوة' : 'Foam injection',
      for: ar ? 'للأوردة الأصغر والشعيرات' : 'For smaller veins & threads',
      rows: ar ? ['من غير بنج', 'تحت توجيه الأشعة', 'جلسات قصيرة', 'نشاط طبيعي بعدها'] : ['No anaesthetic', 'Ultrasound guided', 'Short sessions', 'Normal activity after'],
      accent: '#5fd6cf',
    },
  ]
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-14 text-center">
        <Eyebrow center>{ar ? 'الحقن ولا الليزر؟' : 'Injection or laser?'}</Eyebrow>
        <H2>{ar ? 'كل واحد له وريده' : 'Each has its vein'}</H2>
        <p className="mx-auto mt-4 max-w-xl text-mist">{ar ? 'أشعة الدوبلكس هي اللي بتحدد، والدكتور بيشرح لحضرتك ليه.' : 'The duplex ultrasound decides, and the doctor explains why.'}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((cd) => (
          <SpotlightCard key={cd.title} spotlightColor={`${cd.accent}40`} className="rounded-[28px] p-8 md:p-10" style={spot}>
            <div className="text-xs tracking-widest" style={{ color: cd.accent }}>
              {cd.for}
            </div>
            <h3 className="mt-2 font-display text-4xl text-ivory">{cd.title}</h3>
            <ul className="mt-8 space-y-4">
              {cd.rows.map((r) => (
                <li key={r} className="flex items-center gap-3 border-b border-white/5 pb-4 text-ivory/90 last:border-0">
                  <Check className="h-4 w-4" style={{ color: cd.accent }} />
                  {r}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

/* ---------------- The experience (bento) ---------------- */
export function Experience() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const items = [
    { icon: <Clock className="h-5 w-5" />, t: ar ? 'موعدك في معاده' : 'On-time appointments', d: ar ? 'حجز بالساعة، ووقتك محترم.' : 'Booked to the hour; your time is respected.', span: 'md:col-span-2' },
    { icon: <Sparkles className="h-5 w-5" />, t: ar ? 'كشف من غير استعجال' : 'An unhurried consultation', d: ar ? 'وقت كافي للأسئلة.' : 'Time for every question.', span: '' },
    { icon: <ShieldCheck className="h-5 w-5" />, t: ar ? 'خصوصية تامة' : 'Complete discretion', d: ar ? 'بياناتك وزيارتك في سرية.' : 'Your details and visit stay private.', span: '' },
    { icon: <MessageCircle className="h-5 w-5" />, t: ar ? 'متابعة مباشرة على واتساب' : 'Direct WhatsApp follow-up', d: ar ? 'سؤال بعد الإجراء؟ الرد قريب.' : 'A question after treatment? We are close.', span: 'md:col-span-2' },
    { icon: <Building2 className="h-5 w-5" />, t: 'Eterna Healthcare City', d: ar ? 'صرح طبي متكامل في ميفيدا، التجمع الخامس.' : 'An integrated medical destination in Mivida, New Cairo.', span: 'md:col-span-3' },
  ]
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <Eyebrow>{ar ? 'التجربة' : 'The experience'}</Eyebrow>
      <H2 className="mb-12 max-w-3xl">{ar ? 'رعاية بمستوى يليق بحضرتك' : 'Care at the standard you expect'}</H2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <SpotlightCard key={it.t} spotlightColor="rgba(217,127,108,0.22)" className={`rounded-[24px] p-7 ${it.span}`} style={spot}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-coral/25 bg-coral/10 text-coral-2">{it.icon}</div>
            <h3 className="mt-6 font-display text-2xl text-ivory">{it.t}</h3>
            <p className="mt-2 text-mist">{it.d}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Doctor ---------------- */
export function Doctor() {
  const { t, lang } = useLang()
  const c = useContent()
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.fromTo('.dr-photo', { clipPath: 'inset(18% 18% 18% 18% round 32px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 32px)',
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center center', scrub: true },
      })
    },
    { scope: root },
  )
  return (
    <section id="doctor" ref={root} className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-32">
      <div className="dr-photo relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-navy via-ink-3 to-ink">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(217,127,108,0.25),transparent_60%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
          <Monogram className="h-24 w-24 opacity-80" />
          <span className="rounded-full border border-dashed border-coral/40 px-4 py-1.5 text-xs text-coral-2/80">
            {lang === 'ar' ? '[صورة الدكتور بعد جلسة التصوير]' : '[Doctor portrait after the photo shoot]'}
          </span>
        </div>
      </div>
      <div>
        <Eyebrow>{lang === 'ar' ? 'الدكتور' : 'The doctor'}</Eyebrow>
        <H2>{t(c.doctorName)}</H2>
        <div className="mt-3 text-coral-2">{t(c.doctorTitle)}</div>
        <p className="mt-6 text-lg leading-8 text-mist">{t(c.doctorBio)}</p>
        <blockquote className="mt-10 border-s-2 border-coral/50 ps-6 font-display text-2xl leading-relaxed text-ivory/90">
          {lang === 'ar' ? '«مفيش إجراء قبل ما حضرتك تفهم كل حاجة.»' : '“No procedure before you understand everything.”'}
        </blockquote>
      </div>
    </section>
  )
}

/* ---------------- Reels ---------------- */
export function Reels() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const reels = ar ? ['هل دوالي الساقين خطيرة؟', 'الحقن ولا الليزر؟', 'الكشف فيه إيه؟'] : ['Are varicose veins dangerous?', 'Injection or laser?', 'What happens at the visit?']
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <Eyebrow>{ar ? 'من الدكتور' : 'From the doctor'}</Eyebrow>
          <H2>{ar ? 'إجابات في دقيقة' : 'Answers in a minute'}</H2>
        </div>
      </div>
      <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 scrollbar-thin md:mx-0 md:grid md:grid-cols-3 md:px-0" data-lenis-prevent-horizontal>
        {reels.map((r, i) => (
          <div key={r} className="group relative aspect-[9/16] w-[70vw] shrink-0 snap-center overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-ink-3 to-ink md:w-auto">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(42,157,143,0.25),transparent_60%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur transition group-hover:scale-110">
                <Play className="h-6 w-6 fill-ivory text-ivory" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="font-serif text-sm text-coral/80">Reel 0{i + 1}</div>
              <div className="mt-1 font-display text-xl text-ivory">{r}</div>
              <div className="mt-2 text-xs text-mist/70">{ar ? '(يتحط الفيديو بعد المونتاج)' : '(video added after editing)'}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const { t, lang } = useLang()
  const c = useContent()
  const [open, setOpen] = useState<string | null>(c.faq[0]?.id ?? null)
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-32">
      <div>
        <Eyebrow>{lang === 'ar' ? 'أسئلة' : 'FAQ'}</Eyebrow>
        <H2>{lang === 'ar' ? 'أسئلة بتتسأل كتير' : 'Questions we hear often'}</H2>
        <p className="mt-4 text-mist">{lang === 'ar' ? 'سؤالك مش هنا؟ ابعتلنا على واتساب.' : 'Not answered here? Message us on WhatsApp.'}</p>
      </div>
      <div className="divide-y divide-white/10 border-y border-white/10">
        {c.faq.map((f) => {
          const on = open === f.id
          return (
            <div key={f.id}>
              <button onClick={() => setOpen(on ? null : f.id)} className="flex w-full items-center justify-between gap-6 py-6 text-start" aria-expanded={on}>
                <span className="font-display text-xl text-ivory md:text-2xl">{t(f.q)}</span>
                <Plus className={`h-5 w-5 shrink-0 text-coral transition-transform duration-500 ${on ? 'rotate-45' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden">
                    <p className="pb-6 text-[16px] leading-8 text-mist">{t(f.a)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------------- Location & footer ---------------- */
export function Location() {
  const { t, lang } = useLang()
  const c = useContent()
  return (
    <section id="location" className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
      <div className="grid overflow-hidden rounded-[32px] border border-white/10 md:grid-cols-2">
        <div className="bg-ink-2 p-8 md:p-12">
          <Eyebrow>{lang === 'ar' ? 'العنوان والمواعيد' : 'Location & hours'}</Eyebrow>
          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-coral" />
              <p className="text-lg text-ivory">{t(c.address)}</p>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-coral" />
              <p className="text-lg text-ivory">{t(c.hours)}</p>
            </div>
            <div className="flex gap-4">
              <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-coral" />
              <p className="text-lg text-ivory" dir="ltr">{c.phoneDisplay}</p>
            </div>
          </div>
        </div>
        <div className="relative min-h-[300px] bg-[linear-gradient(135deg,#0f2729,#163a3d)]">
          <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
            <defs>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" fill="none" stroke="#a9c0be" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M0 200 C 150 160, 250 260, 600 180" stroke="#D97F6C" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M200 0 C 220 150, 180 300, 260 600" stroke="#5fd6cf" strokeWidth="1.5" fill="none" opacity="0.5" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="relative flex h-5 w-5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-50" />
              <span className="relative inline-flex h-5 w-5 rounded-full border-2 border-ink bg-coral" />
            </span>
            <span className="text-sm text-mist">{lang === 'ar' ? '[خريطة Google بعد توثيق الصفحة]' : '[Google Map embed after verification]'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t, lang } = useLang()
  const c = useContent()
  return (
    <footer className="border-t border-white/5 px-5 pb-28 pt-14 md:px-8 md:pb-14">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Monogram className="h-10 w-10" />
          <div>
            <div className="font-display text-ivory">{t(c.doctorName)}</div>
            <div className="text-xs text-mist">{lang === 'ar' ? 'جراحة الأوعية والدوالي · Eterna ميفيدا' : 'Vascular & Vein Surgery · Eterna Mivida'}</div>
          </div>
        </div>
        <p className="max-w-md text-xs leading-6 text-mist/70">
          {lang === 'ar'
            ? 'المعلومات في الموقع للتوعية ومش بديل عن الكشف. التشخيص والعلاج بيحددهم الدكتور بعد الفحص.'
            : 'Information on this site is educational and not a substitute for a consultation. Diagnosis and treatment are decided by the doctor after examination.'}
        </p>
        <div className="text-xs text-mist/50">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  )
}
