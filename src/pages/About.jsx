import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import Carousel from '../components/Carousel'

function About() {
  const { about, skills } = profile

  return (
    <section className="section about">
      <Link className="back-link" to="/">
        ← Back
      </Link>

      <div className="about__carousel">
        <Carousel />
        <p className="about__carousel-caption">me, places and things that I love</p>
      </div>

      <h1 className="about__title">About</h1>

      <div className="about__block about__intro">
        <p>{about.greeting}</p>
        <p>{about.intro}</p>
      </div>

      {about.sections.map((s) => (
        <div className="about__block" key={s.heading}>
          <h2 className="section__title case__heading">{s.heading}</h2>
          <p>{s.text}</p>
          {s.languages && <p className="about__target">Languages: {s.languages}</p>}
        </div>
      ))}

      <div className="about__skills">
        <h2 className="section__title case__heading">Skills</h2>
        <ul className="skill-list">
          {skills.map((skill) => (
            <li key={skill} className="skill-list__item">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
