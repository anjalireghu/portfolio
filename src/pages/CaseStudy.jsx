import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

const sections = [
  {
    title: 'Overview',
    body: 'This section will introduce the project context, audience, and the product or service area being explored.',
  },
  {
    title: 'Problem',
    body: 'This section will explain the user problem, business need, constraints, and why the work mattered.',
  },
  {
    title: 'My Role',
    body: 'This section will describe your responsibilities, collaborators, and the parts of the project you directly shaped.',
  },
  {
    title: 'Process',
    body: 'This section will outline the research, synthesis, design decisions, iterations, and validation steps.',
  },
  {
    title: 'Outcome',
    body: 'This section will summarize what changed, what was delivered, and any measurable or qualitative impact.',
  },
  {
    title: 'Reflection',
    body: 'This section will capture what you learned, what you would improve, and how the project influenced your practice.',
  },
]

function CaseStudy({ projectSlug }) {
  const { slug } = useParams()
  const currentSlug = projectSlug || slug
  const project = projects.find((item) => item.slug === currentSlug)

  if (!project) {
    return (
      <main className="site-shell">
        <section className="case-study-hero section">
          <Link className="back-link" to="/#work">
            Back to selected work
          </Link>
          <h1>Case study not found.</h1>
          <p className="case-study-summary">
            The project page you are looking for does not exist yet.
          </p>
        </section>
      </main>
    )
  }

  return (
    <main className="site-shell">
      <article className="case-study-page">
        <header className="case-study-hero section">
          <Link className="back-link" to="/#work">
            Back to selected work
          </Link>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>
          <div className="case-study-details" aria-label="Project details">
            <div>
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>
            <div>
              <span>Timeline</span>
              <strong>{project.timeline}</strong>
            </div>
          </div>
          <div className="tag-list case-study-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </header>

        <div className="case-study-sections">
          {sections.map((section) => (
            <section className="case-study-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}

export default CaseStudy
