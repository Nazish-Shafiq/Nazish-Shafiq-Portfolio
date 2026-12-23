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

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id))
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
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
            <div className="availability"><span /> Available for opportunities</div>
            <h1>Building reliable digital products<span> with purpose.</span></h1>
            <p className="hero-name">Nazish Shafiq · Full-Stack Software Engineer</p>
            <p className="hero-summary">I develop React.js experiences, ASP.NET Core APIs, SQL-backed systems, and AI-powered applications using RAG.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('projects')}>View My Work <ArrowRight size={18} /></button>
              <a className="secondary-button" href="/documents/Nazish_Shafiq_CV%20(3).pdf" download="Nazish_Shafiq_CV (3).pdf"><Download size={18} /> Download CV</a>
              <button className="secondary-button" onClick={() => scrollTo('contact')}>Contact Me</button>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="code-window">
              <div className="window-bar"><i /><i /><i /></div>
              <div className="code-line"><b>const</b> engineer = {'{'}</div>
              <div className="code-line indent">name: <em>&apos;Nazish Shafiq&apos;</em>,</div>
              <div className="code-line indent">stack: [<em>&apos;React&apos;</em>, <em>&apos;.NET&apos;</em>, <em>&apos;AI&apos;</em>],</div>
              <div className="code-line indent">focus: <em>&apos;quality products&apos;</em></div>
              <div className="code-line">{'}'}</div>
            </div>
            <div className="tech-pill pill-one">React.js</div>
            <div className="tech-pill pill-two">ASP.NET Core</div>
            <div className="tech-pill pill-three">RAG / AI</div>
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
                  <span className="repo-note">Repository link available on request</span>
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
