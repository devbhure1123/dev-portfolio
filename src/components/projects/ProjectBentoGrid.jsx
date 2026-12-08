import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Layers, Monitor, Palette, Sparkles, Code2 } from 'lucide-react'
import { projects } from '../../data/site'
import './ProjectBentoGrid.css'

const projectVisuals = [
  { icon: Layers, className: 'bento-left', direction: -70 },
  { icon: Monitor, className: 'bento-top-one', direction: -45 },
  { icon: Palette, className: 'bento-top-two', direction: 45 },
  { icon: Sparkles, className: 'bento-center-bottom', direction: 0 },
  { icon: Code2, className: 'bento-right', direction: 70 },
]

const projectRoutes = [
  '/projects/orvion',
  '/projects/novique',
  '/projects/lumique',
  '/projects/pride',
  '/projects/wearwell',
]

export default function ProjectBentoGrid() {
  const navigate = useNavigate()

  return (
    <div className="bento-grid">
      {projects.map((project, index) => {
        const visual = projectVisuals[index]
        const ProjectIcon = visual.icon
        const cardClasses = [
          'orvion-bento-card',
          'novique-bento-card',
          'lumique-bento-card',
          'pride-bento-card',
          'wearwell-bento-card',
        ]

        return (
          <motion.article
            key={project.number}
            className={`bento-card ${visual.className} ${cardClasses[index] || ''}`}
            onClick={() => navigate(projectRoutes[index])}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                navigate(projectRoutes[index])
              }
            }}
            role="link"
            tabIndex={0}
            initial={{
              opacity: 0,
              x: visual.direction,
              y: index === 3 ? 65 : index === 1 || index === 2 ? -55 : 0,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 1.1,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="bento-card-top">
              <span>PROJECT / {project.number}</span>
              {index > 1 && <span>{project.year}</span>}
            </div>

            {index === 0 ? (
              <div className="orvion-card-media">
                <img src="/images/projects/orvion/cover.png" alt="ORVION storefront landing page" />
                <div className="orvion-card-overlay">
                  <div>
                    <span className="bento-category">UI/UX DESIGN</span>
                    <h3>ORVION</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </div>
            ) : index === 1 ? (
              <div className="novique-card-media">
                <img src="/images/projects/novique/cover.png" alt="NOVIQUE premium storefront homepage" />
                <div className="novique-card-overlay">
                  <div>
                    <h3>NOVIQUE</h3>
                    <p>A premium storefront designed for effortless product discovery.</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </div>
            ) : index === 2 ? (
              <div className="lumique-card-media">
                <img src="/images/projects/lumique/cover.png" alt="LUMIQUE SKINCARE storefront" />
                <div className="lumique-card-overlay">
                  <div>
                    <h3>LUMIQUE SKINCARE</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </div>
            ) : index === 3 ? (
              <div className="pride-card-media">
                <img src="/images/projects/pride/cover.png" alt="PRIDE music streaming landing page" />
                <div className="pride-card-overlay">
                  <div>
                    <h3>PRIDE</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </div>
            ) : index === 4 ? (
              <div className="wearwell-card-media">
                <img src="/images/projects/wearwell/cover.png" alt="WEARWELL fashion storefront" />
                <div className="wearwell-card-overlay">
                  <div>
                    <h3>WEARWELL</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </div>
            ) : (
              <>
                <div className="bento-artwork">
                  <div className="bento-glow" />
                  <div className="bento-icon">
                    <ProjectIcon strokeWidth={1.3} />
                  </div>
                  <span className="bento-decoration">{project.number}</span>
                </div>
                <div className="bento-info">
                  <div>
                    <span className="bento-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="bento-open"><ArrowUpRight /></span>
                </div>
              </>
            )}
          </motion.article>
        )
      })}
    </div>
  )
}
