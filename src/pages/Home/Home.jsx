import { ArrowUpRight, Palette, Layers, PenTool, Megaphone, Target, Code2, MapPin, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import heroPortrait from '../../assets/hero/dev-portrait.png'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import ProjectBentoGrid from '../../components/projects/ProjectBentoGrid'
import { siteConfig } from '../../data/site'

import {
  SiReact, SiTypescript, SiVite, SiFramer, SiGithub, SiGit,
  SiAxios, SiZod, SiTanstack, SiFigma, SiInstagram, SiPinterest,
  SiGoogle, SiYoutube
} from 'react-icons/si'
import {
  FaCss3Alt, FaRobot, FaWandMagicSparkles, FaImage,
  FaBullhorn, FaPaintbrush, FaLinkedinIn, FaChartLine, FaCode
} from 'react-icons/fa6'

import './Home.css'

const bannerItems = [
  { label: 'UI/UX Design', icon: Palette },
  { label: 'Figma', icon: Layers },
  { label: 'Graphic Design', icon: PenTool },
  { label: 'Social Media', icon: Megaphone },
  { label: 'Meta Ads', icon: Target },
  { label: 'Frontend Development', icon: Code2 },
]

function SkillBanner() {
  return (
    <section className="skill-banner" aria-label="Creative skills and interests">
      <div className="skill-banner-heading">WHAT I LOVE TO EXPLORE</div>
      <div className="hero-marquee">
        <div className="hero-marquee-track">
          {[...bannerItems, ...bannerItems].map((item, index) => {
            const Icon = item.icon
            return (
              <div className="marquee-item" key={`${item.label}-${index}`}>
                <span className="marquee-icon"><Icon size={20} /></span>
                <span>{item.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const roles = ['UI/UX Designer', 'Full Stack Developer', 'Social Media Executive']
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })

  const handleContactSubmit = (e) => {
    e.preventDefault()
    const text = `Hello Dev!%0A%0AName: ${encodeURIComponent(contactForm.name)}%0AEmail: ${encodeURIComponent(contactForm.email)}%0A%0AMessage: ${encodeURIComponent(contactForm.message)}`
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const delay = isDeleting ? 55 : 105

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentRole.slice(0, displayedRole.length + 1)
        setDisplayedRole(nextText)
        if (nextText === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1300)
        }
      } else {
        const nextText = currentRole.slice(0, displayedRole.length - 1)
        setDisplayedRole(nextText)
        if (!nextText) {
          setIsDeleting(false)
          setRoleIndex((current) => (current + 1) % roles.length)
        }
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [displayedRole, isDeleting, roleIndex])

  return (
    <div className="page home-page">
      <section className="hero section">
        <div className="hero-content">
          <Reveal>
            <p className="hero-label">
              <span className="hero-label-line" />
              HELLO, I'M
            </p>

            <h1 className="hero-name">
              Dev Bhure<span>.</span>
            </h1>

            <h2 className="hero-role">
              <span className="hero-role-text">{displayedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </h2>

            <p className="hero-description">
              I create thoughtful digital experiences by combining creative design,
              technology and ideas that make an impact.
            </p>

            <div className="hero-actions">
              <Button href="/projects" variant="hero-button hero-button-primary">
                View Projects <ArrowUpRight size={17} />
              </Button>
              <Button href="/contact" variant="hero-button hero-button-secondary">
                Contact Me
              </Button>
            </div>

            <div className="hero-meta">
              <span><MapPin size={15} /> Vadodara, India</span>
              <span className="hero-availability">
                <i /> Available for Work
              </span>
            </div>
          </Reveal>
        </div>

        <div className="hero-character">
          <div className="hero-portrait-backdrop" />
          <div className="hero-decoration-dots" />
          <div className="hero-orbit" />
          <img src={heroPortrait} alt="Dev Bhure portrait" />
          <div className="hero-skill-badge hero-skill-design">
            <span><Palette size={17} /></span>
            <div><strong>UI/UX Design</strong><small>Creative thinking</small></div>
          </div>
          <div className="hero-skill-badge hero-skill-code">
            <span><Code2 size={17} /></span>
            <div><strong>Development</strong><small>Building experiences</small></div>
          </div>
          <div className="hero-sparkle"><Sparkles size={23} /></div>
        </div>
      </section>

      <SkillBanner />

      <section className="section toolkit-section" id="toolkit">
        <Reveal>
          <div className="toolkit-heading">
            <div className="toolkit-heading-title">
              <p className="eyebrow">02 / TOOLS & TECHNOLOGIES</p>
              <h2>Tools & Technologies Behind My <span>Work.</span></h2>
            </div>
            <p className="toolkit-heading-description">
              From developing web applications and designing user experiences to creating
              engaging social media content, I use these tools and technologies to bring ideas to life.
            </p>
          </div>

          <div className="toolkit-cards">

            <article className="toolkit-card">
              <div className="toolkit-card-top">
                <div className="toolkit-card-heading">
                  <span className="toolkit-number">01</span>
                  <span className="toolkit-category">DEVELOPMENT</span>
                </div>
                <div className="toolkit-illustration code-illustration">
                  <div className="code-window">
                    <div className="code-window-dots"><i/><i/><i/></div>
                    <FaCode />
                    <div className="code-lines"><i/><i/><i/><i/></div>
                  </div>
                  <span className="illustration-float">&lt;/&gt;</span>
                </div>
              </div>
              <h3>Full Stack Development</h3>
              <p>Technologies I use to build modern web applications.</p>
              <div className="toolkit-tools">
                <div className="toolkit-tool"><SiReact/><span>React</span></div>
                <div className="toolkit-tool"><SiTypescript/><span>TypeScript</span></div>
                <div className="toolkit-tool"><SiVite/><span>Vite</span></div>
                <div className="toolkit-tool"><SiGithub/><span>GitHub</span></div>
                <div className="toolkit-tool"><SiGit/><span>Git</span></div>
                <div className="toolkit-tool"><FaCss3Alt/><span>CSS3</span></div>
                <div className="toolkit-tool"><SiFramer/><span>Framer</span></div>
                <div className="toolkit-tool"><SiAxios/><span>Axios</span></div>
                <div className="toolkit-tool"><FaChartLine/><span>Recharts</span></div>
                <div className="toolkit-tool"><SiZod/><span>Zod</span></div>
                <div className="toolkit-tool"><SiTanstack/><span>TanStack</span></div>
                <div className="toolkit-tool"><FaCode/><span>Lucide</span></div>
              </div>
              <div className="toolkit-more">+ More Development Tools <span>↗</span></div>
            </article>

            <article className="toolkit-card">
              <div className="toolkit-card-top">
                <div className="toolkit-card-heading">
                  <span className="toolkit-number">02</span>
                  <span className="toolkit-category">DESIGN</span>
                </div>
                <div className="toolkit-illustration design-illustration">
                  <div className="design-window">
                    <div className="design-window-bar"/>
                    <div className="design-preview"><FaImage/></div>
                    <div className="design-lines"><i/><i/><i/></div>
                  </div>
                  <span className="design-cursor">↖</span>
                  <span className="design-sparkle">✦</span>
                </div>
              </div>
              <h3>UI/UX Design</h3>
              <p>Tools for turning ideas into thoughtful digital experiences.</p>
              <div className="toolkit-tools">
                <div className="toolkit-tool"><SiFigma/><span>Figma</span></div>
                <div className="toolkit-tool"><FaRobot/><span>ChatGPT</span></div>
                <div className="toolkit-tool"><FaWandMagicSparkles/><span>Claude</span></div>
                <div className="toolkit-tool"><FaPaintbrush/><span>Stitch AI</span></div>
              </div>
              <div className="toolkit-more">+ More Design Tools <span>↗</span></div>
            </article>

            <article className="toolkit-card">
              <div className="toolkit-card-top">
                <div className="toolkit-card-heading">
                  <span className="toolkit-number">03</span>
                  <span className="toolkit-category">CONTENT & SOCIAL</span>
                </div>
                <div className="toolkit-illustration social-illustration">
                  <FaBullhorn className="social-megaphone"/>
                  <SiInstagram className="social-instagram"/>
                  <SiPinterest className="social-pinterest"/>
                  <span className="social-sparkle">✦</span>
                </div>
              </div>
              <h3>Social Media & Content Creation</h3>
              <p>Tools I use to create and manage engaging content.</p>
              <div className="toolkit-tools">
                <div className="toolkit-tool"><FaRobot/><span>ChatGPT</span></div>
                <div className="toolkit-tool"><FaPaintbrush/><span>Canva</span></div>
                <div className="toolkit-tool"><SiFigma/><span>Figma</span></div>
                <div className="toolkit-tool"><SiInstagram/><span>Instagram</span></div>
                <div className="toolkit-tool"><FaLinkedinIn/><span>LinkedIn</span></div>
                <div className="toolkit-tool"><SiPinterest/><span>Pinterest</span></div>
                <div className="toolkit-tool"><FaImage/><span>BG Remover</span></div>
                <div className="toolkit-tool"><FaWandMagicSparkles/><span>Leonardo AI</span></div>
                <div className="toolkit-tool"><SiGoogle/><span>Google Flow</span></div>
                <div className="toolkit-tool"><SiYoutube/><span>Video</span></div>
              </div>
              <div className="toolkit-more">+ More Creative Tools <span>↗</span></div>
            </article>

          </div>
          <div className="toolkit-footer"><span/> CREATIVE TOOLKIT <span/></div>
        </Reveal>
      </section>

      <section className="section featured-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED DESIGNS / 2026</p>
              <h2>Designing digital <span>experiences.</span></h2>
            </div>
          </div>
          <p className="page-lead">
            A collection of UI/UX explorations, interface concepts and user-centered solutions.
          </p>
        </Reveal>
        <ProjectBentoGrid />
        <div className="featured-projects-cta">
          <Button href="/projects">Explore projects</Button>
        </div>
      </section>

      <section className="section home-cta">
        <Reveal>
          <p className="eyebrow">03 / WHAT'S NEXT?</p>
          <h2>Have an idea? Let's make it <span>real.</span></h2>
          <form className="contact-form home-contact-form" onSubmit={handleContactSubmit}>
            <label>
              Your name
              <input required value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} placeholder="Enter your name" />
            </label>
            <label>
              Your email
              <input required type="email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} placeholder="Enter your email" />
            </label>
            <label>
              Your message
              <textarea required rows="4" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} placeholder="Tell me about your idea..." />
            </label>
            <button type="submit" className="contact-submit">Send via WhatsApp <ArrowUpRight size={18} /></button>
            <p className="contact-note">Your message will open in WhatsApp for you to send.</p>
          </form>
        </Reveal>
      </section>
    </div>
  )
}
