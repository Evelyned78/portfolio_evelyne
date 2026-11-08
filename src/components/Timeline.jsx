import SectionTitle from './SectionTitle.jsx'

// Utilisé pour la Formation et les Expériences
export default function Timeline({ id, title, items }) {
  return (
    <section id={id} className="section">
      <SectionTitle>{title}</SectionTitle>
      <ol className="timeline">
        {items.map(item => (
          <li key={item.title + item.period} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <article className="card">
              <p className="eyebrow">
                {item.period}
                {item.contract && <> · {item.contract}</>}
                {item.status && <span className={`badge ${item.status === 'En cours' ? 'badge-live' : ''}`}>{item.status}</span>}
              </p>
              <h3 className="card-title">{item.title}</h3>
              <p className="place">{item.company ?? item.school}</p>
              {item.tasks && (
                <ul className="tasks">
                  {item.tasks.map(t => <li key={t}>{t}</li>)}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
