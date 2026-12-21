import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { BRAND, SERVICES, waLink } from '../data/content.js';

const EMPTY = { name: '', email: '', service: '', message: '' };

const INFO = [
  { icon: 'phone', label: 'Phone / WhatsApp', value: BRAND.phone },
  { icon: 'mail', label: 'Email', value: BRAND.email },
  { icon: 'web', label: 'Website', value: BRAND.website },
  { icon: 'pin', label: 'Location', value: BRAND.location },
];

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email';
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters)';
  return e;
}

const compose = (f) =>
  `Hello Susang TechLabs,\n\nName: ${f.name}\nEmail: ${f.email}\nService: ${f.service || 'Not sure yet'}\n\nProject details:\n${f.message}`;

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState('');

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (channel) => (e) => {
    e.preventDefault();
    const v = validate(f);
    setErrors(v);
    if (Object.keys(v).length) return;
    if (channel === 'wa') {
      window.open(waLink(compose(f)), '_blank', 'noopener');
    } else {
      const subject = encodeURIComponent(`Project enquiry from ${f.name}`);
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${encodeURIComponent(compose(f))}`;
    }
    setSent(channel);
    setF(EMPTY);
  };

  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <SectionHead
          index="05"
          kicker="Contact"
          title={<>Let’s talk about <span className="acc">your project</span></>}
          text="Send the form by email or straight to WhatsApp — whichever you prefer."
        />
        <div className="cg">
          <Reveal>
            <form onSubmit={submit('mail')} noValidate>
              <div className="f-row">
                <label>Your name
                  <input value={f.name} onChange={set('name')} placeholder="Jane Doe" aria-invalid={!!errors.name} />
                  {errors.name && <span className="err">{errors.name}</span>}
                </label>
                <label>Email
                  <input type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" aria-invalid={!!errors.email} />
                  {errors.email && <span className="err">{errors.email}</span>}
                </label>
              </div>
              <label>What do you need?
                <select value={f.service} onChange={set('service')}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>Something else</option>
                </select>
              </label>
              <label>Project details
                <textarea rows="4" value={f.message} onChange={set('message')} placeholder="What would you like to build?" aria-invalid={!!errors.message} />
                {errors.message && <span className="err">{errors.message}</span>}
              </label>
              <div className="fa">
                <button className="btn" type="submit">Send by Email <Icon name="arrow" size={16} /></button>
                <button className="btn wa" type="button" onClick={submit('wa')}>Send on WhatsApp</button>
              </div>
              <AnimatePresence>
                {sent && (
                  <motion.p className="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {sent === 'wa' ? 'WhatsApp opened with your message — just hit send.' : 'Your email app opened with your message ready to send.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal className="ci" delay={0.12}>
            <div className="ci-head">
              <span className="ci-kicker">Direct line</span>
              <h3>Prefer to reach out directly?</h3>
            </div>
            <div className="ci-rows">
              {INFO.map((c) => (
                <div className="crow" key={c.label}>
                  <span className="crow-ic"><Icon name={c.icon} size={20} /></span>
                  <span className="crow-tx"><small>{c.label}</small><b>{c.value}</b></span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
