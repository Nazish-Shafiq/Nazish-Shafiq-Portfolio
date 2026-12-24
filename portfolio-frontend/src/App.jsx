import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Download, ExternalLink, Mail, MapPin, Menu, X } from 'lucide-react'
import { experience, projects, skills } from './data'
import './App.css'

const navItems = [
  ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact'],
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

const chatbotMessages = [
  { role: 'user', text: 'What is RAG?' },
  { role: 'bot', text: 'It finds relevant text in your documents, then uses it to write an answer.' },
  { role: 'user', text: 'What did Nazish use to build it?' },
  { role: 'bot', text: 'A simple RAG pipeline, with Docker.' },
]

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.44-2.71 5.41-5.29 5.7.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [visibleChatMessages, setVisibleChatMessages] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? chatbotMessages.length : 0,
  )

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id))
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const delays = [500, 1400, 2300, 3200]
    const timers = delays.map((delay, index) => window.setTimeout(
      () => setVisibleChatMessages(index + 1),
      delay,
    ))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = async (event) => {
    event.preventDefault()
    setStatus({ type: 'loading', message: 'Sending message...' })
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5181'
      await axios.post(`${apiBase}/api/contact`, form)
      setStatus({ type: 'success', message: 'Thank you. Your message was sent successfully.' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to send your message. Please try again or email me directly.'
      setStatus({ type: 'error', message })
    }
  }

  return (
    <>
      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="Go to top">NS<span>.</span></button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => scrollTo('contact')}>Let&apos;s talk <ArrowRight size={16} /></button>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="top">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1>Hi, I’m Nazish. I build full-stack web applications.</h1>
            <p className="hero-role">Full-Stack Software Engineer</p>
            <p className="hero-summary">I create React.js interfaces, ASP.NET Core APIs and SQL-backed systems. I’ve also built a simple RAG chatbot using Docker.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('projects')}>View My Work <ArrowRight size={18} /></button>
              <a className="secondary-button" href="/documents/Nazish_Shafiq_CV%20(3).pdf" download="Nazish_Shafiq_CV (3).pdf"><Download size={18} /> Download CV</a>
            </div>
          </motion.div>
          <motion.div className="chatbot-panel" aria-label="RAG chatbot preview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="chatbot-header">
              <div className="chatbot-mark" aria-hidden="true">R</div>
              <div>
                <h2>RAG chatbot preview</h2>
                <span>Scripted demo</span>
              </div>
            </div>
            <div className="chatbot-messages" aria-live="polite">
              {chatbotMessages.slice(0, visibleChatMessages).map((message, index) => (
                <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                  <span>{message.role === 'user' ? 'You' : 'RAG bot'}</span>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>
            <p className="chatbot-note">Scripted demo of the project</p>
          </motion.div>
        </section>

        <section id="about" className="section">
          <SectionHeading eyebrow="01 · About" title="Engineer. Problem solver. Lifelong learner." />
          <div className="about-grid">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-copy">
              <p>I am a Full-Stack Software Engineer and Computer Science graduate (2025) with hands-on web development experience across internships and projects.</p>
              <p>I currently work as a Software Engineer Intern at Astrik, developing full-stack applications with React.js, ASP.NET Core, C#, REST APIs, and MySQL. I also have experience developing AI-powered chatbots using Retrieval-Augmented Generation (RAG). Previously, I worked as a Digital Department Intern at JS Bank, developing interactive dashboards and reusable React components.</p>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="degree-card">
              <BriefcaseBusiness />
              <div><span>Education</span><strong>Bachelor of Computer Science</strong><small>Virtual University of Pakistan · 2021 – Oct 2025</small></div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section section-tinted">
          <SectionHeading eyebrow="02 · Expertise" title="Technical toolkit" text="A practical stack for building complete, maintainable products." />
          <div className="skills-grid">
            {skills.map((group, index) => (
              <motion.article className="skill-card" key={group.category} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
                <h3>{group.category}</h3>
                <div>{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHeading eyebrow="03 · Journey" title="Professional experience" />
          <div className="timeline">
            {experience.map((item, index) => (
              <motion.article className="timeline-item" key={item.company} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="timeline-marker">{index + 1}</div>
                <div className="timeline-card">
                  <div className="timeline-top"><div><h3>{item.role}</h3><strong>{item.company}</strong></div><span>{item.duration}</span></div>
                  {item.department && <small>{item.department}</small>}
                  <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section section-tinted">
          <SectionHeading eyebrow="04 · Selected work" title="Projects built to solve real problems" />
          <div className="projects-grid">
            {projects.map((project) => (
              <motion.article className={project.featured ? 'project-card featured' : 'project-card'} key={project.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {project.featured && <div className="featured-label">Featured project</div>}
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-detail"><strong>Problem addressed</strong><p>{project.problem}</p></div>
                <div className="project-detail"><strong>My contribution</strong><p>{project.contribution}</p></div>
                <div className="project-detail"><strong>Key features</strong><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
                <div className="stack">{project.stack}</div>
                <div className="project-actions">
                  {project.live && <a className="primary-button" href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16} /></a>}
                  {project.repository ? (
                    <a className="github-button" href={project.repository} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon /> View GitHub Repository
                    </a>
                  ) : (
                    <span className="repo-note">Repository link available on request</span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <SectionHeading eyebrow="05 · Education & certifications" title="Academic foundation" />
          <div className="education-grid">
            <article className="education-card"><span>Degree</span><h3>Bachelor of Computer Science</h3><p>Virtual University of Pakistan</p></article>
            <article className="education-card"><span>Training</span><h3>Web & App Development</h3><p>Saylani Mass Training Program</p></article>
          </div>
          <h3 className="cert-title">Certifications</h3>
          <div className="cert-grid">
            {['HTML Essentials', 'CSS Essentials', 'JavaScript Essentials'].map((cert) => (
              <article className="cert-card" key={cert}><div>{cert.charAt(0)}</div><strong>{cert}</strong><span>Cisco</span></article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <SectionHeading eyebrow="06 · Contact" title="Have a project or opportunity?" text="I’d be glad to hear about it." />
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let&apos;s start a conversation.</h3>
              <p>Reach out about full-stack development, collaboration, or software engineering opportunities.</p>
              <a href="mailto:nazishshafiq133@gmail.com"><Mail /> nazishshafiq133@gmail.com</a>
              <div><MapPin /> Karachi, Pakistan</div>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/nazish-shafiq-278946295" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
                <a href="https://github.com/Nazish-Shafiq" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
              </div>
              <a className="cv-button" href="/documents/Nazish_Shafiq_CV%20(3).pdf" download="Nazish_Shafiq_CV (3).pdf"><Download size={18} /> Download CV</a>
            </div>
            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-row">
                <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              </div>
              <label>Subject<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
              <label>Message<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
              <button className="primary-button" type="submit" disabled={status.type === 'loading'}>{status.type === 'loading' ? 'Sending...' : 'Send Message'} <ArrowRight size={18} /></button>
              {status.message && <div className={`form-status ${status.type}`} role="status">{status.message}</div>}
            </form>
          </div>
        </section>
      </main>
      <footer><p>© {new Date().getFullYear()} Nazish Shafiq</p><button onClick={() => scrollTo('top')}>Back to top ↑</button></footer>
    </>
  )
}

export default App
