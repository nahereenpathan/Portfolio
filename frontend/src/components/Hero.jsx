export default function Hero({ profile }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-role">{profile.role} in {profile.location}</p>
          <h1 className="hero-name">
            <span>Nahereen</span>
            <span>Pathan</span>
          </h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn" href="#projects">See my projects</a>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
              Open my resume (PDF)
            </a>
          </div>
          <p className="hero-links">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <figure className="hero-photo">
          <img src={profile.photo} alt={profile.photoAlt} width="864" height="1152" />
        </figure>
      </div>
    </section>
  );
}
