import { useId, useState } from 'react';
import { Container, Icon, Link } from '../components/ui';
import { contactPage as c } from '../data/contact';
import '../styles/contact.css';

const FIELDS = [
  { name: 'firstName', label: 'First Name', type: 'text', autoComplete: 'given-name', half: true },
  { name: 'lastName', label: 'Last Name', type: 'text', autoComplete: 'family-name', half: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', type: 'textarea' },
];
const EMPTY = { firstName: '', lastName: '', email: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  for (const f of FIELDS) if (!values[f.name].trim()) errors[f.name] = `Please enter your ${f.label.toLowerCase()}.`;
  if (values.email.trim() && !EMAIL.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  return errors;
}

function ContactForm() {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | unavailable

  const update = (name) => (e) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };
  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ firstName: true, lastName: true, email: true, message: true });
    if (Object.keys(found).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    if (!c.endpoint) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(c.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, source: 'System Readiness Score contact form' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setValues(EMPTY);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="ct-done" role="status">
        <span className="ct-done-icon" aria-hidden="true">
          <Icon name="check" />
        </span>
        <h3>Thank you.</h3>
        <p>Your message has been sent. Our team will be in touch to discuss your System Readiness Score™.</p>
        <button type="button" className="ct-link" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={submit} noValidate aria-describedby="ct-form-intro">
      {FIELDS.map((f) => {
        const err = touched[f.name] && errors[f.name];
        const props = {
          id: `${id}-${f.name}`,
          name: f.name,
          placeholder: f.label,
          value: values[f.name],
          onChange: update(f.name),
          onBlur: blur(f.name),
          required: true,
          'aria-required': true,
          'aria-invalid': err ? true : undefined,
          'aria-describedby': err ? `${id}-${f.name}-err` : undefined,
          autoComplete: f.autoComplete,
        };
        return (
          <div key={f.name} className={'ct-field' + (f.half ? ' is-half' : '') + (err ? ' has-error' : '')}>
            <label htmlFor={props.id}>
              {f.label} <span aria-hidden="true">*</span>
            </label>
            {f.type === 'textarea' ? <textarea rows={5} {...props} /> : <input type={f.type} {...props} />}
            {err && (
              <p id={`${id}-${f.name}-err`} className="ct-error">
                {err}
              </p>
            )}
          </div>
        );
      })}

      <div className="ct-actions">
        <button type="submit" className="ct-submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : c.form.submit}
          <Icon name="arrow" />
        </button>
        <p className="ct-required">All fields are required.</p>
      </div>

      {status === 'error' && (
        <p className="ct-notice" role="alert">
          Something went wrong and your message wasn’t sent. Please try again, or{' '}
          <Link href={c.booking}>book a discovery call</Link>.
        </p>
      )}
      {status === 'unavailable' && (
        <p className="ct-notice" role="alert">
          Online messages aren’t available just yet, so nothing was sent. Please <Link href={c.booking}>book a discovery call</Link> and
          we’ll talk directly.
        </p>
      )}
    </form>
  );
}

export function ContactPage() {
  return (
    <div className="ct-page">
      <title>Contact | The StratonHunter Group</title>
      <meta name="description" content={c.body[1]} />

      <section className="ct-hero surface-dark" aria-labelledby="ct-title">
        <div className="ct-grid-lines" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <Container className="ct-shell">
          <div className="ct-copy">
            <p className="ct-eyebrow">{c.eyebrow}</p>
            <h1 id="ct-title" className="ct-title">
              {c.title.map((line, i) => (
                <span key={line} className={i === c.title.length - 1 ? 'hero-title-accent' : undefined}>{line}</span>
              ))}
            </h1>
            <p className="ct-mantra">
              <span className="ct-dot" aria-hidden="true" /> {c.mantra}
            </p>
            {c.body.map((p) => (
              <p key={p.slice(0, 20)} className="ct-body">
                {p}
              </p>
            ))}
            <p className="ct-prompt">{c.prompt}</p>

            <dl className="ct-details">
              <div>
                <dt>Prefer to talk first?</dt>
                <dd>
                  <Link href={c.booking} className="ct-book">
                    Book a Discovery Call <Icon name="arrow" />
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{c.location}</dd>
              </div>
            </dl>
          </div>

          <div className="ct-card">
            <h2>{c.form.title}</h2>
            <p id="ct-form-intro" className="ct-card-intro">
              {c.form.intro}
            </p>
            <ContactForm />
          </div>
        </Container>
      </section>
    </div>
  );
}
