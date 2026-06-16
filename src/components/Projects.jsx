import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '../data/projects'
import SectionTitle from './SectionTitle'

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" x2="21" y1="14" y2="3" />
  </svg>
)

const headingContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const gridContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
}

const item = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Teknolojiye göre renk kodu — bilinmeyen etiketler accent yeşiline düşer
const TAG_STYLES = {
  'React':            'text-sky-300/90 bg-sky-400/[0.06] border-sky-400/20',
  'React Router':     'text-sky-300/90 bg-sky-400/[0.06] border-sky-400/20',
  'JavaScript':       'text-amber-300/90 bg-amber-400/[0.06] border-amber-400/20',
  'TypeScript':       'text-blue-300/90 bg-blue-400/[0.06] border-blue-400/20',
  'Vite':             'text-violet-300/90 bg-violet-400/[0.06] border-violet-400/20',
  'Tailwind CSS':     'text-cyan-300/90 bg-cyan-400/[0.06] border-cyan-400/20',
  'Framer Motion':    'text-fuchsia-300/90 bg-fuchsia-400/[0.06] border-fuchsia-400/20',
  'Node.js':          'text-emerald-300/90 bg-emerald-400/[0.06] border-emerald-400/20',
  'Express':          'text-zinc-300/90 bg-zinc-400/[0.06] border-zinc-400/20',
  'Prisma':           'text-teal-300/90 bg-teal-400/[0.06] border-teal-400/20',
  'PostgreSQL':       'text-indigo-300/90 bg-indigo-400/[0.06] border-indigo-400/20',
  'Recharts':         'text-pink-300/90 bg-pink-400/[0.06] border-pink-400/20',
  'C#':               'text-violet-300/90 bg-violet-400/[0.06] border-violet-400/20',
  'ASP.NET Core':     'text-indigo-300/90 bg-indigo-400/[0.06] border-indigo-400/20',
  'Entity Framework': 'text-purple-300/90 bg-purple-400/[0.06] border-purple-400/20',
  'SQL Server':       'text-red-300/90 bg-red-400/[0.06] border-red-400/20',
}
const TAG_DEFAULT = 'text-accent/80 bg-accent/[0.07] border-accent/[0.12]'

function ProjectCard({ project, index }) {
  // İmleç konumunu CSS değişkenlerine yaz — spotlight bunu takip eder
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <motion.div
      variants={item}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_14px_50px_-12px_rgba(0,230,118,0.18)] transition-all duration-300"
    >
      {/* İmleci takip eden spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(450px circle at var(--mx) var(--my), rgba(0,230,118,0.10), transparent 42%)' }}
      />
      {/* Üst aksan çizgisi — hover'da belirir */}
      <div className="pointer-events-none absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {/* Köşe filigran — proje numarası */}
      <span className="pointer-events-none absolute -bottom-5 -right-1 select-none font-mono font-bold text-7xl leading-none text-white/[0.02] group-hover:text-accent/[0.05] transition-colors duration-500">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* İçerik — spotlight/filigranın üstünde */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Başlık — ince & zarif, hover'da uzayan accent alt çizgi */}
        <h3 className="mb-4 w-fit text-xl font-light tracking-tight text-foreground group-hover:text-accent transition-colors duration-300">
          {project.title}
          <span className="mt-2 block h-0.5 w-8 rounded-full bg-accent/50 transition-all duration-300 group-hover:w-full" />
        </h3>

        {/* Açıklama — kalan boşluğu doldurur, kartlar eşit hizalanır */}
        <p className="flex-1 text-sm text-muted leading-relaxed">
          {project.description}
        </p>

        {/* Teknoloji etiketleri — renk kodlu + tekniğin renginde nokta */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${TAG_STYLES[tag] || TAG_DEFAULT}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Aksiyon butonları — her zaman görünür */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-white/[0.07] pt-4">
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 py-2.5 text-sm text-foreground/80 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent transition-all duration-200"
            >
              <GitHubIcon />
              GitHub
            </a>
          )}
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/[0.12] px-4 py-2.5 text-sm font-medium text-accent hover:border-accent/60 hover:bg-accent/20 transition-all duration-200"
            >
              <ExternalIcon />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="relative py-32 overflow-hidden">
      {/* Yumuşak gradient ayraç + dikişten yayılan parıltı */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-40 bg-[radial-gradient(ellipse_at_top,rgba(0,230,118,0.06),transparent_70%)]" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Başlık */}
        <motion.div
          variants={headingContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <motion.div variants={item}>
            <SectionTitle active={isInView}>Projects</SectionTitle>
          </motion.div>
        </motion.div>

        {/* Proje kartları */}
        <motion.div
          variants={gridContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
