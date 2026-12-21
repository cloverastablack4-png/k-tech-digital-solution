'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { DEFAULT_SETTINGS } from '@/lib/data';

const GROUPS: { title: string; hint?: string; items: [string, string, string?][] }[] = [
  { title: 'Contact details', hint: 'Used on the header button, footer, Contact page and About page.', items: [
    ['phone', 'Phone number (as shown)', '+92 311 7434547'],
    ['whatsapp', 'WhatsApp number (digits only, with country code)', '923117434547'],
    ['whatsapp_text', 'Pre-filled WhatsApp message'],
    ['email', 'Email (optional, shown in the footer if filled)'],
    ['address', 'Office address'],
    ['city_line', 'City line in footer'],
    ['map_query', 'Google Maps search text', 'Text used for the "Open in Maps" button'],
    ['reply_note', 'Reply-time note on Contact page'],
  ] },
  { title: 'Course details (shown in every course popup)', items: [
    ['schedule', 'Schedule'], ['internship', 'Internship'], ['format', 'Format'], ['where', 'Where classes are held'],
  ] },
];

export default function SettingsTab() {
  const supabase = createClient();
  const [v, setV] = useState<Record<string, string>>({ ...DEFAULT_SETTINGS });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    supabase.from('site_settings').select('key,value').then(({ data }) => {
      const o = { ...DEFAULT_SETTINGS } as Record<string, string>;
      (data || []).forEach((r: { key: string; value: string }) => {
        let x = r.value;
        if (typeof x === 'string' && x.startsWith('"')) { try { x = JSON.parse(x); } catch { /* raw */ } }
        if (r.key in o) o[r.key] = x ?? '';
      });
      setV(o);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    const rows = Object.entries(v).map(([key, value]) => ({ key, value }));
    const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
    setMsg(error ? error.message : 'Saved. The website updates within a minute.');
  }

  return (
    <div>
      {GROUPS.map((g) => (
        <div className="admin-card-form" key={g.title}>
          <h3 style={{ marginTop: 0 }}>{g.title}</h3>
          {g.hint && <p className="adm-hint" style={{ marginTop: -6 }}>{g.hint}</p>}
          {g.items.map(([k, label, hint]) => (
            <div className="form-field" key={k}>
              <label>{label}</label>
              <input value={v[k] ?? ''} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
              {hint && <small className="adm-hint">{hint}</small>}
            </div>
          ))}
        </div>
      ))}
      <button className="admin-add-btn" onClick={save}>Save all settings</button>
      {msg && <span className={msg.startsWith('Saved') ? 'adm-ok' : 'form-error'} style={{ marginLeft: 12 }}>{msg}</span>}
    </div>
  );
}
