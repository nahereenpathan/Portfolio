export default function Journey({ timeline, certifications }) {
  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="wrap journey-grid">
        <div>
          <h2 className="section-title" id="journey-title">Education and experience</h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <p className="timeline-period">{t.period}</p>
                <div>
                  <h3>{t.title}</h3>
                  <p className="timeline-place">{t.place}</p>
                  <p>{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="section-title section-title-small">Certifications</h2>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="certs-date">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
