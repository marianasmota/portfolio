import { Link } from 'react-router-dom'
import { profile, projects } from '../data/content'
import Contact from '../components/Contact'
import { CompactCatalog } from '../components/CatalogCard'
import { useOrbit } from '../components/useOrbit'

const base = import.meta.env.BASE_URL

// Grid area for each card around the centred name (see .home-board in App.css)
const areas = {
  personas: 'p',
  gloria: 'g',
  ebikes: 'e',
  'crypto-wallet': 'c',
}

function BoardCard({ to, area, eyebrow, title, book, children }) {
  return (
    // .orbit-item is what moves in orbit mode; in the static grid it is display: contents
    <div className="orbit-item" data-orbit={area}>
      <Link
        className={`board-card board-card--${area}${book ? ' board-card--book' : ''}`}
        to={to}
        style={{ gridArea: area }}
      >
        <span className="board-card__label">
          {eyebrow && <span className="board-card__eyebrow">{eyebrow}</span>}
          {title}
        </span>
        <div className="board-card__frame">{children}</div>
      </Link>
    </div>
  )
}

function Home() {
  const { ref: orbitRef, enabled: orbiting } = useOrbit()

  return (
    <>
      <section
        ref={orbitRef}
        className={`home-board${orbiting ? ' home-board--orbit' : ''}`}
      >
        <div className="home-board__intro" style={{ gridArea: 't' }}>
          <h1 className="home-board__title">{profile.name}</h1>
          <h3 className="home-board__subtitle">{profile.home.subtitle}</h3>
        </div>

        {projects.map((project, i) => (
          <BoardCard
            key={project.id}
            to={`/library/${project.id}`}
            area={areas[project.id]}
            eyebrow="Case"
            title={project.name}
            book
          >
            {/* Inside page: the cover itself, blurred into glass, with the record on top */}
            <div className="home-book__page">
              <img className="home-book__glass" src={`${base}${project.image}`} alt="" />
              <CompactCatalog project={project} number={i + 1} />
            </div>
            {/* Cover: swings open on hover like a hardback */}
            <div
              className="home-book__cover"
              style={{ '--endpaper': `linear-gradient(160deg, ${project.spine.gradient.join(', ')})` }}
            >
              <img className="home-book__front" src={`${base}${project.image}`} alt="" />
              <span className="home-book__back" />
            </div>
          </BoardCard>
        ))}

        <BoardCard to="/about" area="a" title="About">
          <img src={`${base}about-photo-mariana.webp`} alt="" />
        </BoardCard>

        <BoardCard to="/library" area="w" title="All work">
          <span className="mini-shelf" aria-hidden="true">
            {projects.map((p) => (
              <span
                key={p.id}
                className="mini-shelf__book"
                style={{
                  background: `linear-gradient(180deg, ${p.spine.gradient.join(', ')})`,
                  height: `${p.spine.height * 70}%`,
                }}
              />
            ))}
          </span>
        </BoardCard>
      </section>

      <Contact />
    </>
  )
}

export default Home
