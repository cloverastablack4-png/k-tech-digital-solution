'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { DEFAULT_SETTINGS } from '@/lib/data';
import AIcon from './AIcon';
import { useAdmin } from './ctx';

const GROUPS: { title: string; hint: string; items: [string, string, string?, boolean?][] }[] = [
  { title: 'Contact details', hint: 'Shown in the header button, footer, Contact page and About page.', items: [
    ['phone', 'Phone number (as shown)'],
    ['whatsapp', 'WhatsApp number', 'Digits only, with country code. Example: 923117434547'],
    ['email', 'Email', 'Optional. Shown in the footer when filled.'],
    ['reply_note', 'Reply-time note', 'Shown on the Contact page.'],
    ['whatsapp_text', 'Pre-filled WhatsApp message', 'The text a visitor sees when WhatsApp opens.', true],
  ] },
  { title: 'Office location', hint: 'Used on the Contact and About pages and the Open in Maps button.', items: [
    ['address', 'Office address', undefined, true],
    ['city_line', 'City line in footer'],
    ['map_query', 'Google Maps search text', 'Usually the address plus the city.'],
  ] },
  { title: 'Course popup details', hint: 'These four lines appear inside every course popup on the Trainings page.', items: [
    ['schedule', 'Schedule', undefined, true], ['internship', 'Internship', undefined, true], ['format', 'Format', undefined, true], ['where', 'Where classes are held', undefined, true],
  ] },
];

export default function SettingsTab() {
  const supabase = createClient();
  const { notify } = useAdmin();
  const [v, setV] = useState<Record<string, string>>({ ...DEFAULT_SETTINGS });
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.from('site_settings').select('key,value').then(({ data }) => {
      const o = { ...DEFAULT_SETTINGS } as Record<string, string>;
      (data || []).forEach((r: { key: string; value: unknown }) => {
        let x = r.value as string;
        if (typeof x === 'string' && x.startsWith('"')) { try { x = JSON.parse(x); } catch { /* raw */ } }
        if (r.key in o && typeof x === 'string') o[r.key] = x;
      });
      setV(o);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    setBusy(true);
    const { error } = await supabase.from('site_settings').upsert(Object.entries(v).map(([key, value]) => ({ key, value })), { onConflict: 'key' });
    setBusy(false);
    if (error) notify(error.message, true); else { setDirty(false); notify('Saved. The website updates within a minute.'); }
  }

  return (
    <div>
      {GROUPS.map((g) => (
        <div className="ad-panel" key={g.title}>
          <h3>{g.title}</h3>
          <p className="ad-h" style={{ margin: '-8px 0 16px' }}>{g.hint}</p>
          <div className="ad-sg">
            {g.items.map(([k, label, hint, full]) => (
              <div className={`ad-f${full ? ' full' : ''}`} key={k}>
                <label>{label}</label>
                <input value={v[k] ?? ''} onChange={(e) => { setV({ ...v, [k]: e.target.value }); setDirty(true); }} />
                {hint && <span className="ad-h">{hint}</span>}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="ad-savebar">
        <button className="ad-btn pri" disabled={busy || !dirty} onClick={save}><AIcon n="check" s={16} />{busy ? 'Saving…' : 'Save all changes'}</button>
        <span className="ad-h" style={{ margin: 0 }}>{dirty ? 'You have unsaved changes.' : 'All changes saved.'}</span>
      </div>
    </div>
  );
}
