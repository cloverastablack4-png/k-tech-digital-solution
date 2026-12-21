'use client';

import { useState } from 'react';
import Chips from './Chips';
import { createClient } from '@/lib/supabase/client';
import { WHATSAPP } from '@/lib/content';

const WHO = ['College / School', 'Training institute', 'Foundation / NGO', 'Business / Company', 'Other'];
const WANT = ['Free skills seminar', 'Student skill programs', 'Internships / hiring', 'Run a course together', 'Technology / software project', 'Something else'];
const CONTACT = ['WhatsApp', 'Phone call', 'Email'];

export default function CollabEnquiry() {
  const [who, setWho] = useState('');
  const [want, setWant] = useState<string[]>([]);
  const [contact, setContact] = useState('WhatsApp');
  const [f, setF] = useState({ org: '', name: '', phone: '', email: '', city: '', note: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [missing, setMissing] = useState('');

  const toggle = (v: string) => setWant((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!who) { setMissing('Please tell us who you are.'); return; }
    if (!want.length) { setMissing('Please select what you are looking for.'); return; }
    setMissing('');
    setStatus('sending');
    const message = [
      `Organization type: ${who}`,
      `Looking for: ${want.join(', ')}`,
      f.city && `City / area: ${f.city}`,
      `Preferred contact: ${contact}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n');
    const supabase = createClient();
    const { error } = await supabase.from('leads').insert({
      name: f.name, email: f.email, phone: f.phone, business_name: f.org,
      interested_package: `Collaboration: ${want.join(', ')}`, message, source_page: 'collaborations',
    });
    setStatus(error ? 'error' : 'sent');
  }

  if (status === 'sent') {
    return (
      <div className="eqc eqdone">
        <h3>Thank you, we&apos;ve received your request.</h3>
        <p>Our team will contact you on {contact === 'Phone call' ? 'phone' : contact.toLowerCase()} to talk about the next steps.</p>
        <a className="btn b1" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form className="eqc" onSubmit={submit}>
      <div className="eqq"><b>1</b> Who are you?</div>
      <Chips single options={WHO} value={who ? [who] : []} onToggle={(v) => setWho(who === v ? '' : v)} />

      <div className="eqq"><b>2</b> What are you looking for? <small>Select all that apply</small></div>
      <Chips options={WANT} value={want} onToggle={toggle} />
      {missing && <div className="eqe">{missing}</div>}

      <div className="eqq"><b>3</b> Your details</div>
      <div className="eqf">
        <label>Organization name<input required value={f.org} onChange={(e) => setF({ ...f, org: e.target.value })} autoComplete="organization" /></label>
        <label>Contact person<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label>WhatsApp / Phone<input required inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
        <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
        <label>City / area<input value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} placeholder="e.g. Lahore, Johar Town" /></label>
      </div>

      <div className="eqq"><b>4</b> How should we contact you?</div>
      <Chips single options={CONTACT} value={[contact]} onToggle={(v) => setContact(v)} />

      <label className="eqn">Anything you would like us to know? (optional)
        <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>

      {status === 'error' && <div className="eqe">Something went wrong. Please try again or message us on WhatsApp.</div>}
      <button type="submit" className="btn b1 eqs" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Partnership Request'}
      </button>
    </form>
  );
}
