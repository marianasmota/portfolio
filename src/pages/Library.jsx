import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { profile, projects } from '../data/content'
import CatalogCard from '../components/CatalogCard'

const base = import.meta.env.BASE_URL

function Library() {
  const [openId, setOpenId] = useState(null)
  const navigate = useNavigate()
  const open = projects.find((p) => p.id === openId)

  // Mouse: hovering opens the book, clicking goes to the case.
  // Touch: first tap opens the book, second tap goes to the case.
  const handleClick = (event, id) => {
    event.preventDefault()
    if (openId === id) navigate(`/library/${id}`)
    else setOpenId(id)
  }

  return (
    <section className="library">
      <h1 className="library__title">{profile.library.title}</h1>
      <h3 className="library__intro">{profile.library.intro}</h3>

      {/* The book stays open while the pointer is anywhere on the shelf, synopsis or record */}
      <div className="library__stage" onMouseLeave={() => setOpenId(null)}>
        <div className="shelf">
          <div className="shelf__books">
            {projects.map((project, i) => {
              const isOpen = project.id === openId
              return (
                <a
                  key={project.id}
                  href={`${base}library/${project.id}`}
                  className={`book${isOpen ? ' is-open' : ''}`}
                  style={{
                    '--spine-color': project.spine.color,
                    '--spine-bg': `linear-gradient(180deg, ${project.spine.gradient.join(', ')})`,
                    '--spine-ink': project.spine.ink ?? 'rgb(255 255 255 / 94%)',
                    '--book-h': project.spine.height,
                  }}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOpenId(project.id)}
                  onFocus={() => setOpenId(project.id)}
                  onClick={(e) => handleClick(e, project.id)}
                  aria-label={`${project.name}: ${project.description}`}
                >
                  <span className="book__spine" aria-hidden="true">
                    <span className="book__spine-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="book__spine-title">{project.name}</span>
                    <span className="book__spine-mark">MM</span>
                  </span>
                  <span className="book__cover" aria-hidden="true">
                    <img src={`${base}${project.image}`} alt="" />
                  </span>
                </a>
              )
            })}
          </div>
          <div className="shelf__board" aria-hidden="true" />
        </div>

        <div className="synopsis" aria-live="polite">
          {open ? (
            <>
              <h1 className="synopsis__title">{open.name} Case</h1>
              <h3 className="synopsis__text">{open.description}</h3>
              <CatalogCard
                key={open.id}
                project={open}
                number={projects.indexOf(open) + 1}
                className="catalog-card--below"
                glass={`${base}${open.image}`}
              />
            </>
          ) : (
            <h3 className="synopsis__hint">{profile.library.hint}</h3>
          )}
        </div>
      </div>
    </section>
  )
}

export default Library
