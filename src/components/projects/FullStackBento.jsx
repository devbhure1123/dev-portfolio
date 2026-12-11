import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import './FullStackBento.css'

const projects = [
  {
    number: '01',
    name: 'Vadodara Bristle Crafters – Corporate Website',
    category: 'INDUSTRIAL WEBSITE',
    description: 'Modern industrial website showcasing company profile, products, manufacturing infrastructure, quality standards and business inquiries.',
    image: '/images/projects/bristle-crafters/cover.png',
    live: 'https://vadodara-bristle-crafters-9y44.vercel.app/',
    tech: ['React 19', 'TypeScript', 'TanStack Start', 'Vite', 'Tailwind CSS 4', 'Radix UI', 'React Hook Form', 'Zod', 'Lucide React', 'Recharts', 'Nitro', 'Bun', 'GitHub', 'Vercel'],
    className: 'fullstack-featured',
  },
  {
    number: '02',
    name: 'Synergy Square – Corporate Business Centre Website',
    category: 'CORPORATE BUSINESS CENTRE',
    description: 'A modern, responsive corporate website showcasing office spaces, business facilities, and premium infrastructure at Synergy Square, Vadodara.',
    image: '/images/projects/synergy-square/cover.png',
    live: 'https://synergy-square-showcase.vercel.app/',
    tech: ['React 19', 'TypeScript', 'TanStack Start', 'TanStack Router', 'Vite 8', 'Tailwind CSS 4', 'shadcn/ui', 'Radix UI', 'Lucide Icons', 'pnpm', 'Git', 'GitHub', 'Vercel'],
    className: 'fullstack-secondary',
  },
  {
    number: '03',
    name: 'HireMatch AI',
    category: 'AI-POWERED SAAS',
    description: 'Full-stack SaaS platform for job management, candidate screening, application tracking, and skill-based candidate matching.',
    image: '/images/projects/hirematch-ai/cover.png',
    live: 'https://hirematch-ai-delta.vercel.app/',
    tech: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Node.js', 'Express.js', 'PostgreSQL', 'Neon', 'Drizzle ORM', 'Zustand', 'TanStack Query', 'Axios', 'Brevo SMTP', 'Git', 'GitHub', 'Vercel', 'Render'],
    className: 'fullstack-secondary',
  },
]

export default function FullStackBento() {
  return (
    <section className="fullstack-projects-section">
      <div className="fullstack-section-heading">
        <p className="eyebrow">DEVELOPMENT / 2026</p>
        <h2>Designed, developed and deployed.</h2>
        <p className="page-lead">
          Explore a collection of responsive websites, interactive interfaces and full-stack applications developed with modern tools, technologies and real-world functionality.
        </p>
      </div>

      <div className="fullstack-bento-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.number}
            className={`fullstack-project-card ${project.className}`}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, delay: index * 0.12 }}
          >
            <div className="fullstack-card-top">
              <span>PROJECT / {project.number}</span>
              <span>{project.category}</span>
            </div>

            <a
              className="fullstack-project-image"
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.name} live website`}
            >
              <img src={project.image} alt={`${project.name} website preview`} loading="lazy" />
              <span className="fullstack-image-link"><ArrowUpRight /></span>
            </a>

            <div className="fullstack-project-content">
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="fullstack-tech-list">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>

              <a
                className="fullstack-live-link"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
