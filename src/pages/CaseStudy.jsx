import { Link, useParams, Navigate } from 'react-router-dom'
import { projects } from '../data/content'
import { caseStudies } from '../data/caseStudies'
import CaseBlocks from '../components/CaseBlocks'

function CaseStudy() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  const study = caseStudies[id]

  if (!project || !study) {
    return <Navigate to="/library" replace />
  }

  const { hero } = study

  return (
    <article className="section case">
      <Link className="back-link" to="/library">
        ‹ Back to Library
      </Link>

      <h1 className="case__title">{project.name} Case</h1>

      <img
        className="case__hero"
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt=""
      />

      {hero && (
        <div className="case__block case__intro">
          {hero.meta && <p className="case__meta-line">{hero.meta}</p>}
          {hero.summary && <CaseBlocks blocks={hero.summary} />}
          {hero.tagline && <p className="case__tagline">{hero.tagline}</p>}
        </div>
      )}

      <nav className="contents" aria-labelledby="contents-title">
        <h2 className="section__title case__heading" id="contents-title">
          Chapters
        </h2>
        <ol className="contents__list">
          {study.sections.map((section, i) => (
            <li key={section.heading}>
              <Link className="contents__link" to={`#chapter-${i + 1}`}>
                <span className="contents__number">{i + 1}</span>
                {section.heading}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      {study.sections.map((section, i) => (
        <div className="case__block chapter" id={`chapter-${i + 1}`} key={section.heading}>
          <h2 className="section__title case__heading">
            Chapter {i + 1} • {section.heading}
          </h2>

          {section.blocks && <CaseBlocks blocks={section.blocks} />}

          {section.meta && (
            <dl className="case-meta">
              {section.meta.map((row) => (
                <div className="case-meta__row" key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {section.subsections?.map((sub) => (
            <div className="case-step" key={sub.heading}>
              <h3>{sub.heading}</h3>
              <CaseBlocks blocks={sub.blocks} />
            </div>
          ))}
        </div>
      ))}

      {study.closingImage && (
        <img
          className="case__closing"
          src={`${import.meta.env.BASE_URL}${study.closingImage}`}
          alt=""
        />
      )}
    </article>
  )
}

export default CaseStudy
