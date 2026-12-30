import { caseStudies } from '../data/caseStudies'

// Rough reading time of a case, from every string in its content.
function readingMinutes(id) {
  let words = 0
  const walk = (node) => {
    if (typeof node === 'string') words += node.split(/\s+/).length
    else if (Array.isArray(node)) node.forEach(walk)
    else if (node && typeof node === 'object') Object.values(node).forEach(walk)
  }
  walk(caseStudies[id])
  return Math.max(1, Math.round(words / 220))
}

// The library "ficha catalográfica" shown next to an open book.
function CatalogCard({ project, number, className = '', glass }) {
  return (
    <aside className={`catalog-card ${className}`} aria-hidden="true">
      {glass && <img className="catalog-card__glass" src={glass} alt="" />}
      <p className="catalog-card__call">
        <span>Catalog record</span>
        <span>MM {String(number).padStart(2, '0')}</span>
      </p>

      <p className="catalog-card__title">{project.name}</p>

      <dl className="catalog-card__fields">
        {project.record.map((row) => (
          <div className="catalog-card__row" key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <div className="catalog-card__row">
          <dt>Reading</dt>
          <dd>{readingMinutes(project.id)} min</dd>
        </div>
      </dl>

      <p className="catalog-card__subjects">
        {project.tags.map((tag, i) => (
          <span key={tag}>
            {i + 1}. {tag}
          </span>
        ))}
      </p>
    </aside>
  )
}

// Shorter version for the inside page of the home-page books.
const compactFields = ['Role', 'Company', 'Type', 'Period', 'Key result']

export function CompactCatalog({ project, number }) {
  const rows = project.record
    .filter((row) => compactFields.includes(row.label))
    .map((row) => ({ label: row.label, value: row.short ?? row.value }))
  return (
    <MiniCatalog
      call={`MM ${String(number).padStart(2, '0')}`}
      title={project.name}
      rows={[...rows, { label: 'Reading', value: `${readingMinutes(project.id)} min` }]}
    />
  )
}

export function MiniCatalog({ call, title, rows }) {
  return (
    <div className="mini-catalog" aria-hidden="true">
      <p className="mini-catalog__call">
        <span>Catalog record</span>
        <span>{call}</span>
      </p>
      <p className="mini-catalog__title">{title}</p>
      <dl className="mini-catalog__fields">
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default CatalogCard
