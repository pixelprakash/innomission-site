import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../redesign/ui';
import { sendInquiry, Honeypot } from '../utils/inquiry';
import { EMAIL, HQ, INQUIRY_TYPES, PARTNER_INTRO, TOUCHPOINTS } from './content';

const blank = { name: '', org: '', email: '', type: '', details: '' };

const validate = (f) => {
  const e = {};
  if (!f.name.trim()) e.name = 'Please tell us your name.';
  if (!f.org.trim()) e.org = 'Which organisation or institution are you with?';
  if (!f.email.trim()) e.email = 'We need an email address to reply to.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'That email address looks incomplete.';
  return e;
};

const typeLabel = (f) => (INQUIRY_TYPES.find(([v]) => v === f.type) || [])[1] || 'General inquiry';

const mailtoFor = (f) => {
  const type = typeLabel(f);
  const body = [`Name: ${f.name}`, `Organisation: ${f.org}`, `Work email: ${f.email}`, `Collaboration type: ${type}`, '', f.details].join('\n');
  return `mailto:${EMAIL}?subject=${encodeURIComponent(`${type} — ${f.org}`)}&body=${encodeURIComponent(body)}`;
};

function InquiryForm() {
  const { search } = useLocation();
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  // links such as /contact?type=ux arrive with the dropdown already chosen
  useEffect(() => {
    const t = new URLSearchParams(search).get('type');
    if (INQUIRY_TYPES.some(([v]) => v === t)) setForm((f) => ({ ...f, type: t }));
  }, [search]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`v2-${first}`).focus(); return; }

    const botcheck = e.currentTarget.elements.botcheck.checked;
    setStatus('sending');
    const ok = await sendInquiry({
      subject: `Website inquiry: ${typeLabel(form)} (${form.org})`,
      name: form.name,
      email: form.email,
      Organisation: form.org,
      'Collaboration type': typeLabel(form),
      message: form.details.trim() || '(no project details given)',
      ...(botcheck && { botcheck }),
    });
    setStatus(ok ? 'sent' : 'failed');
  };

  if (status === 'sent') {
    return (
      <div className="rd-formcard rd-formcard--done" role="status">
        <p className="rd-body">Thank you for contacting InnoMission. Our team reviews every partnership inquiry personally and will respond within 1–2 business days.</p>
        <Button variant="outline" onClick={() => { setForm(blank); setStatus('idle'); }}>Start another inquiry</Button>
      </div>
    );
  }

  const field = (name, label, props = {}, required = false) => (
    <div className="rd-field">
      <label htmlFor={`v2-${name}`}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input id={`v2-${name}`} name={name} value={form[name]} onChange={change} required={required} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `v2-${name}-err` : undefined} {...props} />
      {errors[name] && <p id={`v2-${name}-err`} className="rd-field__error" role="alert">{errors[name]}</p>}
    </div>
  );

  return (
    <form className="rd-formcard" onSubmit={submit} noValidate aria-label="Partnership inquiry">
      <Honeypot />
      {field('name', 'Full Name', { autoComplete: 'name' }, true)}
      {field('org', 'Organization / Institution', { autoComplete: 'organization' }, true)}
      {field('email', 'Work Email Address', { type: 'email', autoComplete: 'email' }, true)}
      <div className="rd-field">
        <label htmlFor="v2-type">Collaboration Type</label>
        <select id="v2-type" name="type" value={form.type} onChange={change}>
          <option value="">Choose one…</option>
          {INQUIRY_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div className="rd-field">
        <label htmlFor="v2-details">Project Details</label>
        <textarea id="v2-details" name="details" rows={5} value={form.details} onChange={change} placeholder="Scope, timelines, or institutional context" />
      </div>
      <button type="submit" className="rd-btn rd-btn--primary rd-btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
      </button>
      {status === 'failed' && (
        <p className="rd-field__error" role="alert">
          Your inquiry did not send. Please try again, or <a href={mailtoFor(form)}>email it to {EMAIL}</a>.
        </p>
      )}
    </form>
  );
}

/* "Partner With Us": who we help on the left, the form on the right */
export default function Partner({ heading: H = 'h2' }) {
  return (
    <section id="partner" className="rd-section v2-partner" aria-labelledby="partner-title">
      <div className="rd-wrap v2-partner__grid">
        <div>
          <H id="partner-title" className={H === 'h1' ? 'rd-h1 rd-h1--page' : 'rd-h2'}>Partner With Us</H>
          <p className="rd-lede">{PARTNER_INTRO}</p>
          <dl className="v2-ruled">
            {TOUCHPOINTS.map(([who, what]) => (
              <div key={who}><dt>{who}</dt><dd>{what}</dd></div>
            ))}
          </dl>
          <p className="v2-direct">
            Official inquiries <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
            Headquarters {HQ}
          </p>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
