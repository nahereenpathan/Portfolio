import { useState } from 'react';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact({ profile }) {
  const [form, setForm] = useState(EMPTY);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    const subject = form.subject.trim() || `Message from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`;
    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked; the address is still visible to copy by hand */
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-text">
          <h2 className="section-title" id="contact-title">Let’s talk</h2>
          <p>{profile.availability}. If you have a role, a project or a question about my work, write to me.</p>
          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="copy-btn" onClick={copyEmail}>{copied ? 'Copied' : 'Copy'}</button>
              </dd>
            </div>
            <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={profile.linkedin}>{profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={profile.github}>{profile.github.replace(/^https?:\/\/(www\.)?/, '')}</a></dd></div>
          </dl>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <p className="form-note">This opens your email app with the message ready to send to {profile.email}.</p>
          <div className="form-row">
            <label>
              Your name
              <input required maxLength={120} value={form.name} onChange={update('name')} autoComplete="name" />
            </label>
            <label>
              Your email
              <input required type="email" value={form.email} onChange={update('email')} autoComplete="email" />
            </label>
          </div>
          <label>
            <span>Subject <span className="optional">(optional)</span></span>
            <input maxLength={150} value={form.subject} onChange={update('subject')} placeholder="Engineering role, project collaboration" />
          </label>
          <label>
            Message
            <textarea required maxLength={4000} rows={6} value={form.message} onChange={update('message')} />
          </label>
          <button className="btn" type="submit">Open in email app</button>
          <p className="form-status" role="status">
            {opened ? `If no email app opened, write to ${profile.email} directly.` : null}
          </p>
        </form>
      </div>
    </section>
  );
}
