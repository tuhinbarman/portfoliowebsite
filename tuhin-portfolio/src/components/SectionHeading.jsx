export default function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{children}</h2>
      </div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  )
}
