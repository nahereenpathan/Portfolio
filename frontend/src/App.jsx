import { useEffect, useState } from 'react';
import bundled from '../../content/portfolio.json';
import { getPortfolio } from './api.js';
import { useProjectStatus } from './useProjectStatus.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  // Render the bundled copy immediately, then use the API's copy once it answers.
  const [content, setContent] = useState(bundled);
  const status = useProjectStatus();

  useEffect(() => {
    getPortfolio().then(setContent).catch(() => {});
  }, []);

  const { profile, projects, skills, timeline, certifications, achievements, otherAwards } = content;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header profile={profile} />
      <main id="main">
        <Hero profile={profile} />
        <Projects projects={projects} status={status} />
        <Skills skills={skills} about={profile.about} />
        <Journey timeline={timeline} certifications={certifications} />
        <Achievements achievements={achievements} otherAwards={otherAwards} />
        <Contact profile={profile} />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <p>
            Built with React and FastAPI.{' '}
            <a href="https://github.com/nahereenpathan/Portfolio">Read the source</a>
          </p>
        </div>
      </footer>
    </>
  );
}
