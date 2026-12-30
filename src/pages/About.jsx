import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import StickerCollage from '../components/StickerCollage'

// Library index card with a photo held by a paper clip
function RecordCard({ rows }) {
  return (
    <aside className="record-card" aria-label="Catalog record">
      <p className="record-card__call">
        <span>Catalog record</span>
        <span>MM 00</span>
      </p>

      <div className="record-card__photo">
        <img src={`${import.meta.env.BASE_URL}about-photo-mariana.webp`} alt="Mariana Mota" />
        <svg className="record-card__clip" viewBox="0 0 24 62" aria-hidden="true">
          <path d="M6 18V46a6 6 0 0 0 12 0V12a8 8 0 0 0-16 0V48" />
        </svg>
      </div>

      <dl className="record-card__fields">
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

function About() {
  const { about, records, skills } = profile

  return (
    <section className="section about">
      <Link className="back-link" to="/">
        ← Back
      </Link>

      <div className="about__hero">
        {/* the spaces keep it one sentence for screen readers and search */}
        <h1 className="about__hello">
          {about.hello.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <RecordCard rows={[...records.about, ...about.recordExtras]} />
      </div>

      <div className="open-book">
        <div className="open-book__page open-book__page--text">
          {about.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <section>
            <h2>Skills</h2>
            <ul className="open-book__skills">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="open-book__spiral" aria-hidden="true" />

        <div className="open-book__page open-book__page--collage">
          <StickerCollage />
        </div>
      </div>
    </section>
  )
}

export default About
