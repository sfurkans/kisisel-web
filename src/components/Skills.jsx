import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionTitle from './SectionTitle'

const SKILLS = [
  {
    filename: 'frontend.js',
    varName:  'frontend',
    color: {
      varName: 'text-sky-400/90',
      dot:     'bg-sky-400/70',
      border:  'hover:border-sky-400/25',
      shadow:  'hover:shadow-[0_8px_40px_rgba(56,189,248,0.08)]',
      cursor:  'text-sky-400/80',
    },
    items: [
      { key: 'framework', value: 'React'        },
      { key: 'meta-fw  ', value: 'Next.js'      },
      { key: 'routing  ', value: 'React Router' },
      { key: 'styling  ', value: 'Tailwind CSS' },
      { key: 'animation', value: 'Framer Motion'},
      { key: 'markup   ', value: 'HTML / CSS'   },
    ],
  },
  {
    filename: 'backend.js',
    varName:  'backend',
    color: {
      varName: 'text-violet-400/90',
      dot:     'bg-violet-400/70',
      border:  'hover:border-violet-400/25',
      shadow:  'hover:shadow-[0_8px_40px_rgba(167,139,250,0.08)]',
      cursor:  'text-violet-400/80',
    },
    items: [
      { key: 'runtime  ', value: 'Node.js'      },
      { key: 'framework', value: 'Express'      },
      { key: 'orm      ', value: 'Prisma'       },
      { key: 'database ', value: 'PostgreSQL'   },
      { key: 'dotnet   ', value: 'ASP.NET Core' },
    ],
  },
  {
    filename: 'languages.js',
    varName:  'languages',
    color: {
      varName: 'text-orange-400/90',
      dot:     'bg-orange-400/70',
      border:  'hover:border-orange-400/25',
      shadow:  'hover:shadow-[0_8px_40px_rgba(251,146,60,0.08)]',
      cursor:  'text-orange-400/80',
    },
    items: [
      { key: 'web   ', value: 'JavaScript' },
      { key: 'typed ', value: 'TypeScript' },
      { key: 'csharp', value: 'C#'         },
      { key: 'jvm   ', value: 'Java'       },
      { key: 'query ', value: 'SQL'        },
    ],
  },
]

const headingVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function TerminalCard({ filename, varName, items, color }) {
  return (
    <motion.div
      variants={fadeUp}
      className={`group rounded-2xl border border-white/[0.08] bg-white/[0.03] overflow-hidden transition-all duration-300 ${color.border} ${color.shadow}`}
    >
      {/* Başlık çubuğu */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
        <div className={`w-2.5 h-2.5 rounded-full ${color.dot}`} />
        <span className="ml-auto font-mono text-xs text-muted/40 tracking-wide">
          {filename}
        </span>
      </div>

      {/* Kod içeriği */}
      <div className="p-5 font-mono text-[13px] leading-[1.9] select-none">
        {/* const varName = { */}
        <p>
          <span className="text-purple-400/70">const </span>
          <span className={color.varName}>{varName}</span>
          <span className="text-foreground/35"> = {'{'}</span>
        </p>

        {/* key: "value", */}
        {items.map(({ key, value }) => (
          <p key={key}>
            <span className="text-sky-300/60">{'  '}{key}</span>
            <span className="text-foreground/35">: </span>
            <span className="text-amber-300/70">"{value}"</span>
            <span className="text-foreground/35">,</span>
          </p>
        ))}

        {/* } */}
        <p>
          <span className="text-foreground/35">{'}'}</span>
        </p>

        {/* Blinking cursor */}
        <p className="mt-0.5">
          <span className={`inline-block w-[9px] h-[15px] align-middle rounded-sm animate-blink ${color.cursor} bg-current`} />
        </p>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="relative py-32 overflow-hidden">
      {/* Yumuşak gradient ayraç + dikişten yayılan parıltı */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-40 bg-[radial-gradient(ellipse_at_top,rgba(0,230,118,0.06),transparent_70%)]" />

      <div className="w-full px-8 lg:px-20 xl:px-32">

        {/* Başlık */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <motion.div variants={fadeUp}>
            <SectionTitle active={isInView}>Skills</SectionTitle>
          </motion.div>
        </motion.div>

        {/* Terminal kartlar */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {SKILLS.map((skill) => (
            <TerminalCard key={skill.filename} {...skill} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
