'use client';

import { useState } from 'react';
import Chips from './Chips';
import { createClient } from '@/lib/supabase/client';
import { WHATSAPP } from '@/lib/content';

const NEEDS = ['AI agents & automation', 'Website or web app', 'Software (POS, ERP, CRM)', 'Digital marketing & SEO', 'Institute admission', 'Collaboration', 'Not sure yet'];
const CONTACT = ['WhatsApp', 'Phone call', 'Email'];

export default function ContactEnquiry({ wa = WHATSAPP }: { wa?: string }) {
  const [needs, setNeeds] = useState<string[]>([]);
  const [contact, setContact] = useState('WhatsApp');
  const [f, setF] = useState({ name: '', phone: '', email: '', biz: '', note: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [missing, setMissing] = useState('');

  const toggle = (v: string) => setNeeds((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!needs.length) { setMissing('Please select what you need help with.'); return; }
    setMissing('');
    setStatus('sending');
    const message = [
      `Needs: ${needs.join(', ')}`,
      `Preferred contact: ${contact}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n');
    const supabase = createClient();
    const { error } = await supabase.from('leads').insert({
      name: f.name, email: f.email, phone: f.phone, business_name: f.biz,
      interested_package: needs.join(', '), message, source_page: 'contact',
    });
    setStatus(error ? 'error' : 'sent');
  }

  if (status === 'sent') {
    return (
      <div className="eqc eqdone">
        <h3>Thank you, we&apos;ve got your message.</h3>
        <p>Our team will reach out on {contact === 'Phone call' ? 'phone' : contact.toLowerCase()} shortly.</p>
        <a className="btn b1" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form className="eqc" onSubmit={submit}>
      <div className="eqq"><b>1</b> What do you need help with? <small>Select all that apply</small></div>
      <Chips options={NEEDS} value={needs} onToggle={toggle} />
      {missing && <div className="eqe">{missing}</div>}

      <div className="eqq"><b>2</b> Your details</div>
      <div className="eqf">
        <label>Your name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label>WhatsApp / Phone<input required inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
        <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
        <label>Business name (optional)<input value={f.biz} onChange={(e) => setF({ ...f, biz: e.target.value })} autoComplete="organization" /></label>
      </div>

      <div className="eqq"><b>3</b> How should we contact you?</div>
      <Chips single options={CONTACT} value={[contact]} onToggle={(v) => setContact(v)} />

      <label className="eqn">Anything you would like us to know? (optional)
        <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>

      {status === 'error' && <div className="eqe">Something went wrong. Please try again or message us on WhatsApp.</div>}
      <button type="submit" className="btn b1 eqs" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
