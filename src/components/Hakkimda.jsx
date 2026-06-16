import { motion } from 'framer-motion'

const BUTTONS = [
  {
    label: 'GitHub',
    href: 'https://github.com/sfurkans',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/furkan-%C5%9Fahin-67082335a/',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:furknshin.06@gmail.com',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'CV',
    href: '/Furkan-Sahin-CV.pdf',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </svg>
    ),
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Hakkimda() {
  return (
    <section
      id="hakkimda"
      className="relative min-h-screen flex items-center py-20 overflow-hidden"
    >
      {/* Arka plan */}
      <div className="absolute -top-48 -left-48 w-[500px] h-[500px] rounded-full bg-accent/[0.06] blur-3xl animate-blob" />
      <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-accent/[0.04] blur-3xl animate-blob" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 w-full px-8 lg:px-20 xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_8fr] gap-12 lg:gap-24 items-start">

          {/* SOL SÜTUN — İsim + Butonlar */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.div variants={item} className="group cursor-default">
              {/* Furkan — kontur, içi sık tekrarla dolup boşalır */}
              <h1 className="text-[clamp(3rem,6vw,5rem)] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(224,230,240,0.5)] animate-text-fill">
                Furkan
              </h1>
              {/* Şahin — dolu neon + nefes alan ışıma */}
              <h1 className="text-[clamp(3rem,6vw,5rem)] font-bold leading-none tracking-tighter text-accent animate-text-glow">
                Şahin
              </h1>
            </motion.div>

            <motion.div variants={item} className="w-10 h-px bg-accent/50 mt-12 mb-8 lg:mt-24 lg:mb-10" />

            <motion.div variants={item} className="flex flex-col gap-3">
              {BUTTONS.map((btn) => {
                const external = !btn.href.startsWith('mailto:')
                return (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/[0.10] bg-white/[0.03] text-base text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/[0.06] transition-all duration-200 w-fit"
                  >
                    {btn.icon}
                    {btn.label}
                  </a>
                )
              })}
            </motion.div>
          </motion.div>

          {/* SAĞ SÜTUN — Label + Açıklama + Hakkımda */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8 lg:pt-3"
          >
            {/* — SOFTWARE DEVELOPER | */}
            <motion.div variants={item} className="flex items-center gap-3">
              <div className="w-8 h-px bg-accent" />
              <span className="font-mono text-sm tracking-[0.2em] uppercase text-accent">
                Software Developer
              </span>
              <span className="text-muted/30 font-mono">|</span>
            </motion.div>

            {/* Açıklama */}
            <motion.p
              variants={item}
              className="text-2xl lg:text-3xl text-foreground/70 leading-relaxed font-light"
            >
              I develop user-centric,{' '}
              <span className="font-semibold text-foreground">clean</span>, and{' '}
              <span className="font-semibold text-foreground">performant</span>{' '}
              applications using modern web technologies and effectively employing artificial intelligence.
            </motion.p>

            {/* Hakkımda kartı */}
            <motion.div variants={item} className="relative">
              {/* Dönen ışık border */}
              <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
                <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_40%,#10b981_50%,#34d399_55%,transparent_65%)] animate-spin-slow" />
              </div>

              {/* Kart içeriği */}
              <div className="relative rounded-2xl bg-background p-7 lg:p-10 flex flex-col gap-6 overflow-hidden">
                {/* İnce gradient overlay */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-emerald-400/[0.04] via-transparent to-green-400/[0.04]" />
                {/* Üst kenar çizgisi */}
                <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

                <div className="relative flex items-center gap-3">
                  <div className="w-7 h-px bg-accent" />
                  <span className="font-mono text-sm tracking-[0.18em] uppercase text-accent">
                    About Me
                  </span>
                </div>

                <p className="relative text-muted leading-relaxed text-base lg:text-lg">
                  As a junior full-stack developer, I build performant and scalable projects by
                  combining technologies that work well together. I believe that using the right
                  tool in the right place at every layer is what makes the difference.
                </p>

                <p className="relative text-muted leading-relaxed text-base lg:text-lg">
                  I use artificial intelligence as an active part of my development process and
                  adapt quickly to new trends in the industry. Clean code and sustainable
                  architecture are the core principles of my work.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
