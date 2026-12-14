import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

// Inspired by 21st.dev "Text Rotate". Animates whole words (never letters) so Arabic joining stays intact.
export default function TextRotate({ items, interval = 2800, className = '', textClassName = '' }: { items: string[]; interval?: number; className?: string; textClassName?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (items.length < 2) return
    const id = setInterval(() => setI((v) => (v + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items.length, interval])

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`} style={{ paddingBottom: '0.12em' }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i + items[i]}
          className="inline-block md:whitespace-nowrap"
          initial={{ y: '100%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-90%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ type: 'spring', damping: 26, stiffness: 260 }}
        >
          {/* inner span: Safari drops background-clip:text on transformed/filtered elements */}
          <span className={textClassName}>{items[i]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
