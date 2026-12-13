import { useState } from 'react';
import StatusDot, { projectState } from './StatusDot.jsx';

function DemoLogin({ demo }) {
  const [copied, setCopied] = useState('');

  async function copy(value, which) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(which);
      setTimeout(() => setCopied(''), 1600);
    } catch {
      setCopied('');
    }
  }

  return (
    <div className="demo">
      <p className="demo-title">Demo login</p>
      <dl>
        <div>
          <dt>Email</dt>
          <dd>
            <code>{demo.email}</code>
            <button type="button" onClick={() => copy(demo.email, 'email')}>
              {copied === 'email' ? 'Copied' : 'Copy'}
            </button>
          </dd>
        </div>
        <div>
          <dt>Password</dt>
          <dd>
            <code>{demo.password}</code>
            <button type="button" onClick={() => copy(demo.password, 'password')}>
              {copied === 'password' ? 'Copied' : 'Copy'}
            </button>
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function Projects({ projects, status }) {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 className="section-title" id="projects-title">Projects</h2>
        <p className="section-lede">
          Each one is deployed: a FastAPI backend on Render, a React frontend on Vercel, and PostgreSQL on Neon
          where it needs a database.
        </p>
        <div className="project-list">
          {projects.map((p) => (
            <article className="project" key={p.id} aria-labelledby={`${p.id}-name`}>
              <div className="project-side">
                <h3 id={`${p.id}-name`} className="project-name">{p.name}</h3>
                <p className="project-meta">{p.period}</p>
                <StatusDot state={projectState(status, p.id)} withLabel />
                <div className="project-links">
                  <a className="btn" href={p.live}>Open the app</a>
                  <a className="btn btn-ghost" href={p.github}>View code</a>
                </div>
                {p.demo ? <DemoLogin demo={p.demo} /> : <p className="demo-none">No login needed.</p>}
              </div>
              <div className="project-body">
                <p className="project-title">{p.title}</p>
                <p className="project-summary">{p.summary}</p>
                <ul className="project-points">
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="stack" aria-label="Built with">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
