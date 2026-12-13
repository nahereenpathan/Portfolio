export default function Skills({ skills, about }) {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="wrap skills-grid">
        <div className="about">
          <h2 className="section-title" id="skills-title">What I work with</h2>
          {about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div className="skill-groups">
          {skills.map((g) => (
            <div className="skill-group" key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
