import { useState } from 'react'
import VeinArt from './VeinArt'

export type AccordionItem = { id: string; title: string; tag: string; body: string }

// Inspired by 21st.dev "Interactive Image Accordion": hover/tap a panel to expand it.
export default function ImageAccordion({ items, cta }: { items: AccordionItem[]; cta?: (item: AccordionItem) => React.ReactNode }) {
  const [active, setActive] = useState(0)
  return (
    <div className="flex h-[620px] flex-col gap-3 md:h-[520px] md:flex-row">
      {items.map((it, i) => {
        const on = i === active
        return (
          <div
            key={it.id}
            role="button"
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-expanded={on}
            className={`group relative cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-[26px] border text-start transition-[flex,border-color] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
              on ? 'flex-[5] border-coral/40' : 'flex-[1] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="absolute inset-0 bg-ink-2" />
            <VeinArt variant={it.id} className={`absolute inset-0 h-full w-full transition-transform duration-[1.2s] ${on ? 'scale-100' : 'scale-125 opacity-70'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            {/* collapsed label */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${on ? 'opacity-0' : 'opacity-100'}`}
            >
              <span className="font-display text-lg text-ivory/80 md:[writing-mode:vertical-rl]">{it.title}</span>
            </div>
            {/* expanded content */}
            <div
              className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-700 md:p-9 ${
                on ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-6 opacity-0'
              }`}
            >
              <span className="mb-3 inline-block rounded-full border border-coral/40 bg-coral/10 px-3 py-1 text-xs text-coral-2">{it.tag}</span>
              <h3 className="font-display text-3xl text-ivory md:text-4xl">{it.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-7 text-mist">{it.body}</p>
              {cta && <div className="mt-5">{cta(it)}</div>}
            </div>
            <span className="absolute end-5 top-5 font-serif text-sm text-coral/70">0{i + 1}</span>
          </div>
        )
      })}
    </div>
  )
}
