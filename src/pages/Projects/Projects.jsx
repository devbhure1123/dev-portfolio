import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Layers, Monitor, Palette, Sparkles, Code2, X, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import Reveal from '../../components/animations/Reveal'
import ProjectBentoGrid from '../../components/projects/ProjectBentoGrid'
import FullStackBento from '../../components/projects/FullStackBento'
import './Projects.css'

const projectVisuals = [
  { icon: Layers, className: 'bento-left', direction: -70 },
  { icon: Monitor, className: 'bento-top-one', direction: -45 },
  { icon: Palette, className: 'bento-top-two', direction: 45 },
  { icon: Sparkles, className: 'bento-center-bottom', direction: 0 },
  { icon: Code2, className: 'bento-right', direction: 70 },
]

const graphicImages = [
  'seo-service-01.png',
  'seo-service-02.png',
  'business-development.png',
  'courses-01.png',
  'courses-02.png',
  'mindset.png',
  'seo-boost.png',
  'career.png',
  'digital-marketing.png',
  'intern-graphic-designer.png',
  'graphic-11.png',
  'graphic-12.png',
  'graphic-13.png',
  'graphic-14.png',
  'graphic-15.png',
  'graphic-16.png',
  'graphic-17.png',
]

const mockupImages = Array.from(
  { length: 15 },
  (_, index) => `mockup-${String(index + 1).padStart(2, '0')}.png`
)

export default function Projects() {
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedMockup, setSelectedMockup] = useState(null)

  const showPrevious = () => {
    setSelectedImage((current) => (current - 1 + graphicImages.length) % graphicImages.length)
  }

  const showNext = () => {
    setSelectedImage((current) => (current + 1) % graphicImages.length)
  }

  useEffect(() => {
    if (selectedImage === null) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null)
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedImage])

  return (
    <section className="page inner-page projects-page">
      <Reveal>
        <p className="eyebrow">SELECTED DESIGNS / 2026</p>
        <h1>Designing digital <span>experiences.</span></h1>
        <p className="page-lead">
          A collection of UI/UX explorations, interface concepts and user-centered solutions.
        </p>
      </Reveal>

      <ProjectBentoGrid />
      <FullStackBento />

      <section className="mockup-showcase-section">
        <Reveal>
          <p className="eyebrow">SELECTED PROJECTS / MOCKUPS</p>
          <h2>MOCKUP <span>GALLERY.</span></h2>
          <p className="page-lead">
            A closer look at my digital product presentations and visual mockups.
          </p>
        </Reveal>

        <div className="mockup-marquee">
          <div className="mockup-marquee-row">
            <div className="mockup-marquee-track">
              {[...mockupImages, ...mockupImages].map((image, index) => (
                <button
                  className="mockup-gallery-card"
                  key={`${image}-${index}`}
                  onClick={() => setSelectedMockup(image)}
                  aria-label="View and download mockup"
                >
                  <img src={`/images/mockup-gallery/${image}`} alt={`Project mockup ${(index % mockupImages.length) + 1}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="graphic-showcase-section">
        <Reveal>
          <p className="eyebrow">CREATIVE WORK / GRAPHIC DESIGN</p>
          <h2>SOCIAL MEDIA <span>GRAPHIC DESIGN.</span></h2>
          <p className="page-lead">
            Explore my graphic design creations in an interactive gallery.
          </p>
        </Reveal>

        <div className="graphic-gallery-stage">
          <div className={`graphic-gallery ${selectedImage !== null ? "is-preview-open" : ""}`}>
            {graphicImages.map((image, index) => (
              <div
                className="graphic-gallery-card"
                key={image}
                style={{ '--gallery-index': index }}
                onClick={() => setSelectedImage(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedImage(index)
                  }
                }}
              >
                <div className="graphic-gallery-image">
                  <img
                    src={`/images/graphic-showcase/${image}`}
                    alt={`Graphic design ${index + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {selectedMockup !== null && (
        <div className="mockup-lightbox" onClick={() => setSelectedMockup(null)}>
          <button className="mockup-lightbox-close" onClick={() => setSelectedMockup(null)} aria-label="Close preview">
            <X />
          </button>
          <img
            src={`/images/mockup-gallery/${selectedMockup}`}
            alt="Selected project mockup"
            onClick={(event) => event.stopPropagation()}
          />
          <a
            className="mockup-lightbox-download"
            href={`/images/mockup-gallery/${selectedMockup}`}
            download
            onClick={(event) => event.stopPropagation()}
          >
            <Download /> Download
          </a>
        </div>
      )}

      {selectedImage !== null && (
        <div className="graphic-lightbox" onClick={() => setSelectedImage(null)}>
          <button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close preview">
            <X />
          </button>

          <button className="lightbox-prev" onClick={(event) => { event.stopPropagation(); showPrevious() }} aria-label="Previous image">
            <ChevronLeft />
          </button>

          <img
            className="lightbox-image"
            src={`/images/graphic-showcase/${graphicImages[selectedImage]}`}
            alt={`Graphic design ${selectedImage + 1}`}
            onClick={(event) => event.stopPropagation()}
          />

          <button className="lightbox-next" onClick={(event) => { event.stopPropagation(); showNext() }} aria-label="Next image">
            <ChevronRight />
          </button>

          <a
            className="lightbox-download"
            href={`/images/graphic-showcase/${graphicImages[selectedImage]}`}
            download
            onClick={(event) => event.stopPropagation()}
          >
            <Download /> Download
          </a>
        </div>
      )}
    </section>
  )
}
