import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const NAME = 'FURKAN ŞAHİN'

export default function Intro({ onComplete }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 1500)
    const t2 = setTimeout(() => onComplete(), 2000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: leaving ? '-100%' : 0 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#021a0a] flex flex-col items-center justify-center select-none pointer-events-none"
    >
      {/* Yeşil çizgi */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.15, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-16 h-px bg-emerald-400/60 origin-left mb-7"
      />

      {/* İsim — harf harf aşağıdan */}
      <div className="flex overflow-hidden">
        {NAME.split('').map((char, i) => (
          <motion.span
            key={i}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3 + i * 0.02, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`text-2xl sm:text-4xl md:text-5xl font-light tracking-[0.15em] leading-[1.25] text-white${char === ' ' ? ' w-3 sm:w-5' : ''}`}
            style={{ display: 'inline-block' }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        ))}
      </div>

      {/* Unvan */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 text-[10px] sm:text-xs font-mono tracking-[0.35em] uppercase text-emerald-400/60"
      >
        Software Developer
      </motion.p>
    </motion.div>
  )
}
