const LINKS = [
  ['#projects', 'Projects'],
  ['#skills', 'Skills'],
  ['#journey', 'Education'],
  ['#achievements', 'Achievements'],
  ['#contact', 'Contact'],
];

export default function Header({ profile }) {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
          {profile.name}
        </a>
        <nav aria-label="Sections">
          <ul className="nav">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-small" href={profile.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </div>
    </header>
  );
}
