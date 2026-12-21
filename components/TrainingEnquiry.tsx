'use client';

import { useEffect, useState } from 'react';
import Chips from './Chips';
import { createClient } from '@/lib/supabase/client';
import { WHATSAPP } from '@/lib/content';

const LEVEL = ['Complete beginner', 'Some experience', 'Working professional', 'Student'];
const TIMING = ['Morning', 'Afternoon', 'Evening', 'Weekend'];
const CONTACT = ['WhatsApp', 'Phone call', 'Email'];

export default function TrainingEnquiry({ groups: COURSE_GROUPS, courses: COURSES, wa = WHATSAPP }: { groups: string[]; courses: { name: string; group: string }[]; wa?: string }) {
  const [courses, setCourses] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [level, setLevel] = useState('');
  const [timing, setTiming] = useState('');
  const [contact, setContact] = useState('WhatsApp');
  const [f, setF] = useState({ name: '', phone: '', email: '', note: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const h = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      const group = COURSES.find((c) => c.name === name)?.group;
      if (group) setCourses((s) => (s.includes(group) ? s : [...s, group]));
      setPicked((s) => (s.includes(name) ? s : [...s, name]));
    };
    window.addEventListener('ktech:course', h);
    return () => window.removeEventListener('ktech:course', h);
  }, []);

  const toggle = (v: string) => setCourses((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
  const pick = (cur: string, set: (v: string) => void) => (v: string) => set(cur === v ? '' : v);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!courses.length) { setMissing(true); return; }
    setMissing(false);
    setStatus('sending');
    const message = [
      `Domains: ${courses.join(', ')}`,
      picked.length && `Courses clicked: ${picked.join(', ')}`,
      location && `Location: ${location}`,
      level && `Level: ${level}`,
      timing && `Preferred timing: ${timing}`,
      `Preferred contact: ${contact}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n');
    const supabase = createClient();
    const { error } = await supabase.from('leads').insert({
      name: f.name, email: f.email, phone: f.phone, business_name: '',
      interested_package: `Training: ${(picked.length ? picked : courses).join(', ')}`, message, source_page: 'trainings',
    });
    setStatus(error ? 'error' : 'sent');
  }

  if (status === 'sent') {
    return (
      <div className="eqc eqdone">
        <h3>Thanks, we&apos;ve got your application.</h3>
        <p>We will contact you on {contact === 'Phone call' ? 'phone' : contact.toLowerCase()} with the next batch details.</p>
        <a className="btn b1" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form className="eqc" onSubmit={submit}>
      <div className="eqq"><b>1</b> Which domain interests you? <small>Select all that apply</small></div>
      <Chips options={COURSE_GROUPS} value={courses} onToggle={toggle} />
      {missing && <div className="eqe">Please select at least one domain.</div>}

      <div className="eqq"><b>2</b> Your location</div>
      <div className="eqf eqf1">
        <label>Area / city in Lahore<input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Township, Iqbal Town, Chuburji" autoComplete="address-level2" /></label>
      </div>

      <div className="eqrow">
        <div>
          <div className="eqq"><b>3</b> Your level</div>
          <Chips single options={LEVEL} value={level ? [level] : []} onToggle={pick(level, setLevel)} />
        </div>
        <div>
          <div className="eqq"><b>4</b> Preferred timing</div>
          <Chips single options={TIMING} value={timing ? [timing] : []} onToggle={pick(timing, setTiming)} />
        </div>
      </div>

      <div className="eqq"><b>5</b> Your details</div>
      <div className="eqf">
        <label>Name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label>WhatsApp / Phone<input required inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
        <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
      </div>

      <div className="eqq"><b>6</b> How should we contact you?</div>
      <Chips single options={CONTACT} value={[contact]} onToggle={(v) => setContact(v)} />

      <label className="eqn">Any question? (optional)
        <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>

      {status === 'error' && <div className="eqe">Something went wrong. Please try again or message us on WhatsApp.</div>}
      <button type="submit" className="btn b1 eqs" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Apply Now'}
      </button>
    </form>
  );
}
