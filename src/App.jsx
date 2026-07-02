import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { projects } from './data/projects'
import CaseStudy from './pages/CaseStudy'

const skillGroups = [
  {
    title: 'UX Design',
    skills: ['Interaction design', 'Information architecture', 'Prototyping', 'Design systems'],
  },
  {
    title: 'AI Product Thinking',
    skills: ['Human-AI workflows', 'Validation logic', 'Trust calibration', 'Responsible AI patterns'],
  },
  {
    title: 'Research',
    skills: ['User interviews', 'Contextual inquiry', 'Synthesis', 'Usability testing'],
  },
  {
    title: 'Strategy',
    skills: ['Problem framing', 'Product narratives', 'Service design', 'Systems thinking'],
  },
  {
    title: 'Visual Design',
    skills: ['Layout', 'Typography', 'Interface polish', 'Immersive experiences'],
  },
]

const clientLogos = [
  { name: 'Client 1', src: '/logos/client-1.png' },
  { name: 'Client 2', src: '/logos/client-2.webp' },
  { name: 'Client 3', src: '/logos/client-3.png' },
  { name: 'Client 4', src: '/logos/client-4.png' },
  { name: 'Client 5', src: '/logos/client-5.png' },
  { name: 'Client 6', src: '/logos/client-6.png' },
]

function ScrollToHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
      return
    }

    window.scrollTo(0, 0)
  }, [hash, pathname])

  return null
}

function Layout({ children }) {
  return (
    <>
      <ScrollToHash />
      <nav className="topbar" aria-label="Primary navigation">
        <div className="topbar-inner">
          <Link className="brand" to="/" aria-label="Anjali portfolio home">
            Anjali Reghu
          </Link>
          <div className="nav-links">
            <Link to="/#work">Work</Link>
            <Link to="/#about">About Me</Link>
            <a href="/Anjali-Reghu-Resume.pdf">Resume</a>
            <Link to="/#contact">Contact</Link>
          </div>
        </div>
      </nav>

      {children}
    </>
  )
}

function Home() {
  return (
      <main className="site-shell">
      <section className="hero-section section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Senior Product Designer | Dublin </p>
          <h1>
           Designing B2B products where the stakes are high and the users are hard to reach.
          </h1>
          <p className="hero-intro">
            Currently leading product strategy at VitalView AI, where I turn complex
            medical scans into clear, high-trust workflows for clinicians.
          </p>
          <div className="hero-actions" aria-label="Portfolio actions">
            <Link className="button button-primary" to="/#work">
              View selected work
            </Link>
            <Link className="button button-secondary" to="/#contact">
              Start a conversation
            </Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="/images/anjali-illustration.png"
            alt="Illustration of Anjali Reghu"
          />
        </div>
        <div className="logo-strip" aria-label="B2B product teams">
          <p className="logo-strip-label">Worked on B2B products used by teams at:</p>
          <div className="logo-grid">
            {clientLogos.map((logo) => (
              <div className="logo-item" key={logo.name}>
                <img src={logo.src} alt={logo.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects that sit between product logic and lived experience.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <Link className="project-card project-card-link" to={project.path} key={project.title}>
              <div className="project-meta">
                <span>{project.number}</span>
                <span>{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Analytical, observant, and drawn to the shape of messy problems.</h2>
        </div>
        <div className="about-copy">
          <p>
            My background in architecture trained me to read space, systems, and
            human behavior at the same time. In UX, that translates into careful
            listening, sharp observation, and an ability to make sense of chaos
            without flattening what makes it human.
          </p>
          <p>
            I am interested in products where trust matters: healthcare AI,
            validation workflows, immersive environments, and services where the
            smallest handoff can change the whole experience.
          </p>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>A toolkit for moving from ambiguity to usable structure.</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let's build thoughtful systems for complex spaces.</h2>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href="https://www.linkedin.com/" target="_blank">
            LinkedIn
          </a>
          <a className="button button-secondary" href="mailto:hello@example.com">
            Email placeholder
          </a>
          <Link className="button button-secondary" to="/" aria-label="Resume placeholder">
            Resume placeholder
          </Link>
        </div>
      </section>
      </main>
  )
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        {projects.map((project) => (
          <Route
            path={project.path}
            element={<CaseStudy projectSlug={project.slug} />}
            key={project.slug}
          />
        ))}
        <Route path="/work/:slug" element={<CaseStudy />} />
      </Routes>
    </Layout>
  )
}

export default App
