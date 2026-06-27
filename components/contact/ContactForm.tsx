'use client';

import { useState } from 'react';
import { ERROR_RED } from '@/lib/theme';
import { submitContactForm } from '@/app/contact/actions';

const SUBJECTS = ['Commande personnalisée', 'Question', 'Collaboration', 'Autre'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const label: React.CSSProperties = {
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  opacity: 0.6,
};
const errStyle: React.CSSProperties = { fontSize: 12, color: ERROR_RED, minHeight: 14 };
const fieldBase: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid color-mix(in srgb, currentColor 35%, transparent)',
  padding: '8px 2px',
  fontSize: 16,
  color: 'inherit',
  outline: 'none',
};

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Commande personnalisée');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = 'Indiquez votre nom.';
    if (!EMAIL_RE.test(email)) next.email = 'Email invalide.';
    if (message.trim().length < 10) next.message = 'Quelques mots de plus, s.v.p.';
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await submitContactForm({ name: name.trim(), email, subject, message });
      if (res.ok) {
        setSentName(name.trim());
        setSent(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const onReset = () => {
    setName('');
    setEmail('');
    setSubject('Commande personnalisée');
    setMessage('');
    setErrors({});
    setSent(false);
  };

  if (sent) {
    return (
      <div
        style={{
          border: '1px solid color-mix(in srgb, currentColor 25%, transparent)',
          borderRadius: 6,
          padding: '46px 36px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 28, marginBottom: 14 }}>
          Merci, {sentName} !
        </p>
        <p style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.75 }}>
          Votre message est bien parti. Je vous réponds très vite, point par point.
        </p>
        <button
          type="button"
          onClick={onReset}
          style={{
            marginTop: 26,
            padding: '12px 30px',
            border: '1px solid currentColor',
            borderRadius: 40,
            background: 'transparent',
            color: 'inherit',
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            cursor: 'pointer',
          }}
        >
          Nouveau message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Nom</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Votre nom"
          className="hs-field"
          style={fieldBase}
        />
        <span style={errStyle}>{errors.name || ''}</span>
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Email</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.com"
          className="hs-field"
          style={fieldBase}
        />
        <span style={errStyle}>{errors.email || ''}</span>
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Sujet</span>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ ...fieldBase, cursor: 'pointer' }}
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s} style={{ color: '#16150e' }}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Message</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          placeholder="Décrivez votre projet, le format, l'échéance…"
          className="hs-textarea"
          style={{
            background: 'transparent',
            border: '1px solid color-mix(in srgb, currentColor 35%, transparent)',
            borderRadius: 4,
            padding: 12,
            fontSize: 16,
            color: 'inherit',
            outline: 'none',
            resize: 'vertical',
          }}
        />
        <span style={errStyle}>{errors.message || ''}</span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="hs-pill-fill"
        style={{
          alignSelf: 'flex-start',
          padding: '15px 40px',
          border: 'none',
          borderRadius: 40,
          fontSize: 12,
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          cursor: submitting ? 'default' : 'pointer',
          background: 'var(--hs-fg)',
          color: 'var(--hs-bg)',
        }}
      >
        {submitting ? 'Envoi…' : 'Envoyer'}
      </button>
    </form>
  );
}
