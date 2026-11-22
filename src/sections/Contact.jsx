import { useState } from 'react';
import { CONTACT_ENDPOINT, MAIL_TO } from '../config.js';
import { profile, links, topics } from '../data/content.js';
import { cx } from '../lib/cx.js';
import RevealText from '../components/RevealText.jsx';
import Fade from '../components/Fade.jsx';
import Btn from '../components/Btn.jsx';

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const EMPTY = { topic: topics[0].value, name: '', email: '', message: '', company: '' };

function Field({ id, name, label, value, onChange, error, textarea, type = 'text', autoComplete }) {
  const Input = textarea ? 'textarea' : 'input';
  return (
    <div className={cx('fld', error && 'err')}>
      <Input
        id={id}
        name={name}
        type={textarea ? undefined : type}
        placeholder=" "
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

// Contact section + footer. The form posts JSON to VITE_CONTACT_ENDPOINT when it is set,
// otherwise it opens the visitor's email app with the message filled in.
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', kind: '' });
  const [sending, setSending] = useState(false);

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((errs) => (errs[key] ? { ...errs, [key]: false } : errs));
    setStatus((s) => (s.kind === 'bad' ? { text: '', kind: '' } : s));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.company) return; // honeypot: real visitors never fill this in

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const next = {
      name: name.length < 2,
      email: !EMAIL_PATTERN.test(email),
      message: message.length < 10,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      setStatus({ text: 'Please fill in the highlighted fields.', kind: 'bad' });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`${form.topic} — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${MAIL_TO}?subject=${subject}&body=${body}`;
      setStatus({ text: 'Opening your email app…', kind: 'ok' });
      return;
    }

    setSending(true);
    setStatus({ text: 'Sending…', kind: '' });
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic: form.topic, message }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setForm(EMPTY);
      setStatus({ text: 'Thanks! Your message has been sent.', kind: 'ok' });
    } catch {
      setStatus({ text: `Something went wrong. Please email ${MAIL_TO} directly.`, kind: 'bad' });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact">
      <div className="cgrid">
        <div>
          <Fade as="p" className="tag">Contact</Fade>
          <RevealText text="Have a project in mind? Let’s talk." />
          <Fade as="p" style={{ color: 'var(--mut)', maxWidth: 420 }}>
            Open to full stack roles, freelance projects and collaborations. Send a message and I’ll reply as soon as I can.
          </Fade>
          <Fade className="cta">
            <Btn primary href={`mailto:${links.email}`}>{links.email}</Btn>
            <Btn href={links.github} external>GitHub</Btn>
            <Btn href={links.linkedin} external>LinkedIn</Btn>
          </Fade>
        </div>

        <Fade as="form" className="cform" noValidate onSubmit={onSubmit}>
          <div className="topics" role="radiogroup" aria-label="What is this about?">
            {topics.map((t) => (
              <label key={t.value}>
                <input
                  type="radio"
                  name="topic"
                  value={t.value}
                  checked={form.topic === t.value}
                  onChange={update('topic')}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </div>
          <div className="f2">
            <Field id="contact-name" name="name" label="Your name" value={form.name} onChange={update('name')} error={errors.name} autoComplete="name" />
            <Field id="contact-email" name="email" label="Email address" type="email" value={form.email} onChange={update('email')} error={errors.email} autoComplete="email" />
          </div>
          <Field id="contact-message" name="message" label="Tell me about your project" textarea value={form.message} onChange={update('message')} error={errors.message} />
          <input
            className="hp"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.company}
            onChange={update('company')}
          />
          <div className="frow">
            <Btn variant="send" type="submit" disabled={sending}>Send message</Btn>
            <p className={cx('fst', status.kind)} role="status">{status.text}</p>
          </div>
        </Fade>
      </div>

      <RevealText className="bigname" text={profile.first.toUpperCase().charAt(0) + profile.first.slice(1).toLowerCase()} />

      <Fade className="fbar">
        <span>© {profile.year} {profile.name}</span>
        <span>{profile.location}</span>
        <a href="#top">Back to top ↑</a>
      </Fade>
    </footer>
  );
}
