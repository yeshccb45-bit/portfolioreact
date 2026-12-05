export function SectionHeading({ index, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-heading-eyebrow">
        <span className="section-index">{index}</span>
        <span className="section-index-line" aria-hidden="true" />
      </div>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
