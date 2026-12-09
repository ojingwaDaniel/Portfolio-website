import { useRef, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { Button, External, Reveal, Section } from '../ui';

const service = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const template = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const canSend = Boolean(service && template && publicKey);
const icons = [Mail, Phone, MapPin];
const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', maxLength: 150 },
  { name: 'message', label: 'Message', maxLength: 5000 },
];

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const pending = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const details = Object.fromEntries(fields.map(({ name }) => [name, form.elements[name].value.trim()]));
    if (Object.values(details).some(value => !value)) {
      setStatus('invalid');
      return;
    }
    if (!canSend) {
      const body = `${details.message}\n\nFrom ${details.name} (${details.email})`;
      window.location.href = `${profile.contact[0].href}?subject=${encodeURIComponent(details.subject)}&body=${encodeURIComponent(body)}`;
      setStatus('draft');
      return;
    }
    pending.current = true;
    setStatus('sending');
    try {
      const { send } = await import('@emailjs/browser');
      await send(service, template, details, { publicKey });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      pending.current = false;
    }
  }

  return (
    <Section id="contact" title="Let’s build together" className="contact-section">
      <div className="contact-grid">
        <Reveal className="contact-info">
          <p>Tell me what you’re building, what you need tested, or where your team could use technical support.</p>
          <address>{profile.contact.map(({ label, value, href }, index) => {
            const Icon = icons[index];
            return <a href={href} key={label} {...(label === 'Location' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="tile-icon"><Icon size={18} aria-hidden="true" /></span>
              <span><small className="mono">{label}</small><strong>{value}</strong></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>;
          })}</address>
          <div className="contact-social">{profile.social.map(link => <External key={link.label} href={link.href}>{link.label}</External>)}</div>
        </Reveal>
        <Reveal delay={0.08}>
          <form className="panel contact-form" onSubmit={submit} aria-busy={status === 'sending'}>
            {fields.map(({ label, name, type = 'text', autoComplete, maxLength }) => (
              <label key={name} className={name === 'subject' || name === 'message' ? 'field field--full' : 'field'}>
                {label}
                {name === 'message' ? <textarea name={name} rows={5} required maxLength={maxLength} /> :
                  <input name={name} type={type} autoComplete={autoComplete} required maxLength={maxLength} />}
              </label>
            ))}
            <div className="field--full form-actions">
              <Button type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : canSend ? 'Send message' : 'Open email draft'} <Send size={16} aria-hidden="true" />
              </Button>
              {!canSend && <p className="note">Opens your email app with the message filled in.</p>}
              <div role="status" className="form-status">
                {status === 'invalid' && 'Please enter text in every field.'}
                {status === 'failed' && <>Couldn’t send your message. Try again or <a href={profile.contact[0].href}>email me directly</a>.</>}
                {status === 'sent' && 'Your message was sent. Thanks for reaching out.'}
                {status === 'draft' && 'Send the draft from your email app to complete your message.'}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
