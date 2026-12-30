import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import StickerCollage from '../components/StickerCollage'

const asset = (file) => `${import.meta.env.BASE_URL}${file}`

// Same liquid-glass record as in the Library, plus a photo held by a paper clip
function RecordCard({ title, rows, subjects }) {
  return (
    <aside className="catalog-card record-card" aria-label="Catalog record">
      <div className="record-card__tint" aria-hidden="true">
        <img className="catalog-card__glass" src={asset('about-cover.webp')} alt="" />
      </div>

      <div className="record-card__photo">
        <img src={asset('about-photo-mariana.webp')} alt="Mariana Mota" />
        <svg className="record-card__clip" viewBox="0 0 24 62" aria-hidden="true">
          <path d="M6 18V46a6 6 0 0 0 12 0V12a8 8 0 0 0-16 0V48" />
        </svg>
      </div>

      <p className="catalog-card__call">
        <span>Catalog record</span>
        <span>MM 00</span>
      </p>
      <p className="catalog-card__title">{title}</p>

      <dl className="catalog-card__fields">
        {rows.map((row) => (
          <div className="catalog-card__row" key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className="catalog-card__subjects">
        {subjects.map((subject, i) => (
          <span key={subject}>
            {i + 1}. {subject}
          </span>
        ))}
      </p>
    </aside>
  )
}

function About() {
  const { about, skills } = profile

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
        <RecordCard title={profile.name} rows={about.record} subjects={about.subjects} />
      </div>

      <div className="open-book">
        <div className="open-book__page open-book__page--text">
          {about.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {s.jobs && (
                <ul className="open-book__jobs">
                  {s.jobs.map((job) => (
                    <li key={job.company}>
                      <h3>
                        {job.role}{' '}
                        <span>
                          · {job.company} · <span className="open-book__period">{job.period}</span>
                        </span>
                      </h3>
                      <p>{job.text}</p>
                    </li>
                  ))}
                </ul>
              )}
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
