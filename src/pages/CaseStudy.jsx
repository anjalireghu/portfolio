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

const ticketRows = [
  'Category grouping',
  'Total item count',
  'Modifier grouping under parent',
  'Quantity notation',
  'Type size / spacing',
  'Zero-value ghost lines',
]

const exhibitNotes = [
  '[TK: Add four redacted ticket photos side by side.]',
  '[TK: Add photo of handwritten "poppadom x1" at ticket foot.]',
  '[TK: Add average handwritten interventions per ticket by platform.]',
  "[TK: Test whether Flipdish's share of errors exceeds its share of orders.]",
]

const serviceNavItems = [
  ['Results', '#results'],
  ['Context', '#context'],
  ['Problem', '#problem'],
  ['Research', '#research'],
  ['Findings', '#findings'],
  ['Design', '#design'],
  ['Testing', '#testing'],
  ['Outcome', '#outcome'],
  ['Reflection', '#reflection'],
]

function DetailedServiceCaseStudy({ project }) {
  const content = project.caseStudy

  return (
    <article className="case-study-page detailed-case-study">
      <header className="case-study-hero section">
        <Link className="back-link" to="/#work">
          Back to selected work
        </Link>
        <p className="case-study-eyebrow">{content.eyebrow}</p>
        <h1>{content.heading}</h1>
        <p className="case-study-summary">{content.summary}</p>
        <div className="case-study-chips" aria-label="Case study skills and methods">
          {content.chips.map((chip) => (
            <span className="case-study-chip" key={chip}>
              {chip}
            </span>
          ))}
        </div>
        <div className="case-study-meta-row" aria-label="Project details">
          <div className="case-study-meta-item">
            <span>Role</span>
            <strong>{project.role}</strong>
          </div>
          <div className="case-study-meta-item">
            <span>Timeline</span>
            <strong>{project.timeline}</strong>
          </div>
          <div className="case-study-meta-item">
            <span>Status</span>
            <strong>{project.status}</strong>
          </div>
          <div className="case-study-meta-item">
            <span>Methods</span>
            <strong>{project.methods}</strong>
          </div>
        </div>
      </header>

      <nav className="case-study-nav" aria-label="On this page">
        <p>On this page</p>
        <div>
          {serviceNavItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="case-study-sections detailed-sections">
        <section className="case-study-section detailed-section results-section" id="results">
          <h2>Results Up Front</h2>
          <div>
            <div className="results-grid result-card-grid">
              {content.stats.map((stat) => (
                <article className="result-card" key={stat}>
                  <p>{stat}</p>
                </article>
              ))}
            </div>
            <p className="case-note">{content.resultsNote}</p>
          </div>
        </section>

        <section className="case-study-split-section" id="context">
          <article className="case-study-split-column">
            <p className="case-study-section-eyebrow">Context</p>
            <h2>A busy restaurant running four order channels at once</h2>
            <p>
              I worked front-of-house at Thindi part-time, which meant I experienced this
              problem as a user before studying it as a designer. Thindi is a busy Indian
              restaurant in Dundrum, Dublin, running dine-in, collection, and delivery
              simultaneously.
            </p>
            <p>
              During evening rush, one packing station handles orders arriving from four
              different channels: Just Eat, Deliveroo, Uber Eats, and the in-house Flipdish
              system. The printed kitchen order ticket becomes the single source of truth for
              what goes into every takeaway bag.
            </p>
          </article>

          <article className="case-study-split-column" id="problem">
            <p className="case-study-section-eyebrow">The Problem</p>
            <h2>Missing items were blamed on staff, but caused by information design</h2>
            <p>
              Thindi&apos;s Dundrum branch was losing 3–4 items from takeaway orders on peak
              days. A missing item can mean a refund, a second delivery, a bad review from a
              hungry customer, and a stressed staff member blamed for it.
            </p>
            <p>
              Management&apos;s fixes, including mandatory counting and item segregation, added
              more verification work at exactly the moments when there was no spare labour to
              do it. I suspected the real issue was not carelessness. It was the printed KOT
              itself: dense, noisy, and not designed for fast packing under pressure.
            </p>
          </article>
        </section>

        <section className="case-study-section detailed-section" id="research">
          <h2>Research</h2>
          <div className="method-grid">
            {content.methodsList.map((method) => (
              <article className="method-card" key={method.title}>
                <h3>{method.title}</h3>
                <p>{method.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-study-section detailed-section findings-section" id="findings">
          <h2>Findings</h2>
          <div>
            <section className="finding-block">
              <h3>What packing actually looks like</h3>
              <div className="case-copy">
                <p>
                  The official process is simple: read the ticket, pack the items, hand it
                  over. In practice, staff had created a five-step manual verification
                  protocol:
                </p>
                <ol className="number-list">
                  {content.packingSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>
                  Every step costs seconds. During rush, the protocol collapses and orders go
                  out uncounted. The protocol itself can also fail under load because ticket
                  lines are printed so close together that staff striking one item can
                  accidentally strike the line above or below it.
                </p>
                <blockquote className="pull-quote">
                  <p>&quot;Sometimes we won&apos;t get time to count items.&quot;</p>
                  <cite>Front-of-house staff</cite>
                </blockquote>
                <p className="case-note">
                  [TK: replace with verbatim approved quote after interview permission.]
                </p>
              </div>
            </section>

            <section className="finding-block">
              <h3>The person-blame / system-blame split</h3>
              <div className="case-copy">
                <p>
                  Management framed the errors as staff negligence during rush. Staff
                  described not having time to verify. Same facts, opposite diagnoses. This
                  reflected a common human-factors pattern: when a system fails under load,
                  the last human to touch it gets the blame.
                </p>
                <p>
                  Adding more verification labour demands the most work exactly when the
                  least is available. A better ticket reduces the need for verification
                  instead.
                </p>
              </div>
            </section>

            <section className="finding-block">
              <h3>Four formats, one kitchen</h3>
              <div className="comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th></th>
                      {content.ticketFormats.map((format) => (
                        <th key={format.name}>{format.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ticketRows.map((row, rowIndex) => (
                      <tr key={row}>
                        <th>{row}</th>
                        {content.ticketFormats.map((format) => (
                          <td key={`${format.name}-${row}`}>{format.values[rowIndex]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="case-insight">
                The staff&apos;s handwritten workarounds mapped directly onto what each format
                lacked. On the Flipdish print, staff hand-wrote item counts at the bottom of
                the ticket, manually reinventing the exact feature Deliveroo prints
                automatically in the same position.
              </p>
              <div className="placeholder-list">
                {exhibitNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </section>

            <section className="finding-block">
              <h3>Four ways one ticket causes errors</h3>
              <div className="failure-grid">
                {content.failureModes.map((mode, index) => (
                  <article className="insight-card failure-card" key={mode.title}>
                    <span>{index + 1}</span>
                    <h3>{mode.title}</h3>
                    <p>{mode.body}</p>
                  </article>
                ))}
              </div>
              <p className="case-note">
                [TK: Add annotated Flipdish ticket with callouts pinned to each failure mode.]
              </p>
            </section>
          </div>
        </section>

        <section className="case-study-section detailed-section" id="design">
          <h2>Design</h2>
          <div>
            <div className="constraints-block">
              <h3>Constraints</h3>
              <ul>
                {content.constraints.map((constraint) => (
                  <li key={constraint}>{constraint}</li>
                ))}
              </ul>
            </div>
            <div className="principles-table-wrap">
              <table className="design-principles-table principles-table">
                <thead>
                  <tr>
                    <th>Principle</th>
                    <th>Kills</th>
                  </tr>
                </thead>
                <tbody>
                  {content.designPrinciples.map(([principle, kills]) => (
                    <tr key={principle}>
                      <td>{principle}</td>
                      <td>{kills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="case-note">
              [TK: Add centerpiece before/after image showing old Flipdish print and
              redesigned ticket side by side.]
            </p>
          </div>
        </section>

        <section className="case-study-section detailed-section" id="testing">
          <h2>Testing</h2>
          <div className="placeholder-list">
            <p>
              [TK: Add packing simulation details: who participated, how many tickets were
              tested, old vs new format, what was measured, and whether errors, time, or both
              improved.]
            </p>
            <p>[TK: Add photo of paper prototypes in use.]</p>
          </div>
        </section>

        <section className="case-study-section detailed-section" id="outcome">
          <h2>Outcome</h2>
          <p>[TK: Add what the owner said, what went to the vendor, and any interim change adopted. Do not inflate.]</p>
        </section>

        <section className="case-study-section detailed-section" id="reflection">
          <h2>Reflection</h2>
          <div className="case-copy">
            <p>
              This project is small in surface area: one piece of paper. That is exactly why I
              chose to treat it seriously. Error-proofing information for people working under
              pressure is the same problem whether the reader is a packer during Friday rush
              or a clinician reading an AI result. The design carries the cognitive load so
              the human does not have to. That is the thread that runs through everything in
              this portfolio.
            </p>
            <p>
              With more time, I would have started the error log from day one. The first weeks
              of observation produced useful stories, but not enough numbers. I would also
              test the redesigned ticket during live rush service, not only through
              simulation.
            </p>
          </div>
        </section>
      </div>
    </article>
  )
}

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
      {project.caseStudy ? (
        <DetailedServiceCaseStudy project={project} />
      ) : (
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
      )}
    </main>
  )
}

export default CaseStudy
