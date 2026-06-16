import { motion } from 'framer-motion'

/**
 * Bölüm başlığı — "lazer tarama" (scan reveal) efekti.
 * Başlık önce neon yeşil kontur (outline) olarak durur; bölüm görünür olunca
 * üzerinden parlayan dikey bir ışık çizgisi süzülür ve geçtiği yeri dolu
 * neon yeşille doldurur. Altında soldan çizilen gradient çizgi.
 */
const TITLE_CLASS =
  'text-4xl lg:text-5xl font-bold tracking-tight leading-none whitespace-nowrap'

const SWEEP = { duration: 1.1, ease: [0.65, 0, 0.35, 1] }
// 3 saniyede bir tekrar (1.1sn tarama + 1.9sn bekleme)
const LOOP = { ...SWEEP, repeat: Infinity, repeatDelay: 1.9 }

export default function SectionTitle({ children, active }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-fit">
        {/* Kontur (ghost) katman — her zaman görünür */}
        <h2
          className={`${TITLE_CLASS} text-transparent [-webkit-text-stroke:1px_rgba(0,230,118,0.45)]`}
        >
          {children}
        </h2>

        {/* Dolu neon katman — soldan sağa açılır */}
        <motion.h2
          aria-hidden="true"
          className={`${TITLE_CLASS} absolute inset-0 text-accent [text-shadow:0_0_26px_rgba(0,230,118,0.45)]`}
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: active ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
          transition={active ? LOOP : SWEEP}
        >
          {children}
        </motion.h2>

        {/* Tarama ışığı — kelimenin üzerinden süzülen parlak dikey çizgi */}
        {active && (
          <motion.span
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-[2px] bg-accent [box-shadow:0_0_14px_4px_rgba(0,230,118,0.8)]"
            initial={{ left: '0%', opacity: 0 }}
            animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
            transition={LOOP}
          />
        )}
      </div>

      {/* Soldan çizilen gradient alt çizgi */}
      <motion.span
        className="h-1 rounded-full bg-gradient-to-r from-accent to-accent/0"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: active ? 64 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.5 }}
      />
    </div>
  )
}
