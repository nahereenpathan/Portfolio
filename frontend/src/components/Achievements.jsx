import { useRef } from 'react';

export default function Achievements({ achievements, otherAwards }) {
  const track = useRef(null);

  function scrollBy(direction) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('figure');
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollBy(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollBy(-1); }
  }

  return (
    <section className="section achievements" id="achievements" aria-labelledby="ach-title">
      <div className="wrap">
        <div className="ach-head">
          <h2 className="section-title" id="ach-title">Achievements and campus life</h2>
          <div className="ach-controls">
            <button type="button" className="icon-btn" onClick={() => scrollBy(-1)} aria-label="Previous photos">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="icon-btn" onClick={() => scrollBy(1)} aria-label="Next photos">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div
        className="ach-track"
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        role="region"
        aria-label="Achievement photos, scroll sideways"
      >
        {achievements.map((a) => (
          <figure key={a.image} className="ach-card">
            <img src={a.image} alt={a.alt} loading="lazy" />
            <figcaption>
              <strong>{a.title}</strong>
              <span>{a.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap">
        <ul className="awards">
          {otherAwards.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
