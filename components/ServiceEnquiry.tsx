'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { WHATSAPP } from '@/lib/content';

const SERVICES = [
  'AI Agents', 'AI Chatbot', 'AI Calling Agent', 'AI Automation', 'RAG / Knowledge AI',
  'Website', 'Mobile App', 'Custom Software', 'UI/UX Design', 'POS', 'ERP', 'CRM',
  'SEO', 'GEO / AEO / AIO', 'Google Ads', 'Meta Ads', 'ChatGPT Ads', 'Organic Growth', 'Not sure yet',
];
const BUSINESS = ['Retail / Shop', 'Restaurant / Food', 'Clinic / Healthcare', 'Education / Institute', 'E-commerce', 'Service business', 'Startup', 'Other'];
const BUDGET = ['Under 50K', '50K to 150K', '150K to 500K', '500K+', 'Not decided yet'];
const TIMELINE = ['As soon as possible', 'Within 1 month', '1 to 3 months', 'Just exploring'];
const CONTACT = ['WhatsApp', 'Phone call', 'Email'];

function Chips({ options, value, onToggle, single }: { options: string[]; value: string[]; onToggle: (v: string) => void; single?: boolean }) {
  return (
    <div className="chips" role={single ? 'radiogroup' : 'group'}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button type="button" key={o} className={on ? 'chip on' : 'chip'} aria-pressed={on} onClick={() => onToggle(o)}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function ServiceEnquiry() {
  const [services, setServices] = useState<string[]>([]);
  const [business, setBusiness] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [contact, setContact] = useState('WhatsApp');
  const [f, setF] = useState({ name: '', phone: '', email: '', business_name: '', note: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [missing, setMissing] = useState(false);

  // "Get a quote" on a service card pre-selects that service.
  useEffect(() => {
    const h = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setServices((s) => (s.includes(name) ? s : [...s, name]));
    };
    window.addEventListener('ktech:service', h);
    return () => window.removeEventListener('ktech:service', h);
  }, []);

  const toggle = (list: string[], set: (v: string[]) => void) => (v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const pick = (cur: string, set: (v: string) => void) => (v: string) => set(cur === v ? '' : v);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!services.length) { setMissing(true); return; }
    setMissing(false);
    setStatus('sending');
    const message = [
      `Services: ${services.join(', ')}`,
      business && `Business type: ${business}`,
      budget && `Budget (PKR): ${budget}`,
      timeline && `Timeline: ${timeline}`,
      `Preferred contact: ${contact}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n');
    const supabase = createClient();
    const { error } = await supabase.from('leads').insert({
      name: f.name, email: f.email, phone: f.phone, business_name: f.business_name,
      interested_package: services.join(', '), message, source_page: 'services',
    });
    setStatus(error ? 'error' : 'sent');
  }

  if (status === 'sent') {
    return (
      <div className="eqc eqdone">
        <h3>Thanks, we&apos;ve got your enquiry.</h3>
        <p>We will contact you on {contact === 'Phone call' ? 'phone' : contact.toLowerCase()} shortly.</p>
        <a className="btn b1" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form className="eqc" onSubmit={submit}>
      <div className="eqq"><b>1</b> What do you need? <small>Select all that apply</small></div>
      <Chips options={SERVICES} value={services} onToggle={toggle(services, setServices)} />
      {missing && <div className="eqe">Please select at least one service.</div>}

      <div className="eqq"><b>2</b> What type of business?</div>
      <Chips single options={BUSINESS} value={business ? [business] : []} onToggle={pick(business, setBusiness)} />

      <div className="eqrow">
        <div>
          <div className="eqq"><b>3</b> Budget (PKR)</div>
          <Chips single options={BUDGET} value={budget ? [budget] : []} onToggle={pick(budget, setBudget)} />
        </div>
        <div>
          <div className="eqq"><b>4</b> When do you want to start?</div>
          <Chips single options={TIMELINE} value={timeline ? [timeline] : []} onToggle={pick(timeline, setTimeline)} />
        </div>
      </div>

      <div className="eqq"><b>5</b> Your details</div>
      <div className="eqf">
        <label>Name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label>WhatsApp / Phone<input required inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
        <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
        <label>Business name (optional)<input value={f.business_name} onChange={(e) => setF({ ...f, business_name: e.target.value })} /></label>
      </div>

      <div className="eqq"><b>6</b> How should we contact you?</div>
      <Chips single options={CONTACT} value={[contact]} onToggle={(v) => setContact(v)} />

      <label className="eqn">Anything else? (optional)
        <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>

      {status === 'error' && <div className="eqe">Something went wrong. Please try again or message us on WhatsApp.</div>}
      <button type="submit" className="btn b1 eqs" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
