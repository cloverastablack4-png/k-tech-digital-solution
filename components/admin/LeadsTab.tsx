'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import AIcon from './AIcon';
import { useAdmin } from './ctx';

const SRC: Record<string, string> = { contact: 'Contact', trainings: 'Trainings', services: 'Services', collaborations: 'Collaborations' };
const digits = (s: string) => (s || '').replace(/\D/g, '').replace(/^0/, '92');
const ago = (d: string) => {
  const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 60) return `${Math.max(m, 1)} min ago`;
  if (m < 1440) return `${Math.floor(m / 60)} hr ago`;
  if (m < 43200) return `${Math.floor(m / 1440)} d ago`;
  return new Date(d).toLocaleDateString();
};

export function useLeads() {
  const [rows, setRows] = useState<any[] | null>(null);
  const reload = () => createClient().from('leads').select('*').order('created_at', { ascending: false }).then(({ data }) => setRows(data || []));
  useEffect(() => { reload(); }, []);
  return { rows, reload };
}

export function LeadRow({ r, compact }: { r: any; compact?: boolean }) {
  return (
    <div className="ad-rec">
      <div className="ad-lav">{(r.name || '?')[0].toUpperCase()}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <b>{r.name}</b>
        <span>{r.interested_package ? String(r.interested_package).slice(0, compact ? 48 : 90) : 'Enquiry'} · {ago(r.created_at)}</span>
      </div>
      {r.source_page && <span className="ad-tag">{SRC[r.source_page] || r.source_page}</span>}
    </div>
  );
}

export default function LeadsTab({ data }: { data: ReturnType<typeof useLeads> }) {
  const supabase = createClient();
  const { notify, ask } = useAdmin();
  const { rows, reload } = data;
  const [q, setQ] = useState('');
  const [src, setSrc] = useState('All');
  const [open, setOpen] = useState<string | null>(null);

  const sources = useMemo(() => ['All', ...Array.from(new Set((rows || []).map((r) => r.source_page || 'other')))], [rows]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (rows || []).filter((r) => (src === 'All' || (r.source_page || 'other') === src) && (!s || JSON.stringify(r).toLowerCase().includes(s)));
  }, [rows, q, src]);

  function csv() {
    const cols = ['created_at', 'name', 'phone', 'email', 'business_name', 'source_page', 'interested_package', 'message'];
    const esc = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const out = [cols.join(','), ...shown.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([out], { type: 'text/csv' }));
    a.download = `ktech-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }
  async function remove(r: any) {
    if (!(await ask('Delete this lead?', `${r.name}'s enquiry will be removed permanently.`))) return;
    const { error } = await supabase.from('leads').delete().eq('id', r.id);
    if (error) notify(error.message, true); else { notify('Lead deleted.'); reload(); }
  }
  const copy = (t: string) => { navigator.clipboard?.writeText(t); notify('Copied.'); };

  return (
    <div>
      <div className="ad-bar">
        <div className="ad-search"><AIcon n="search" s={16} /><input placeholder="Search name, phone, message…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="ad-chips">{sources.map((s) => <button key={s} className={`ad-chip${src === s ? ' on' : ''}`} onClick={() => setSrc(s)}>{SRC[s] || s[0].toUpperCase() + s.slice(1)}</button>)}</div>
        <span className="ad-count">{shown.length} lead{shown.length === 1 ? '' : 's'}</span>
        <button className="ad-btn gho" onClick={csv} disabled={!shown.length}><AIcon n="download" s={16} />Export CSV</button>
      </div>
      {rows === null && <div className="ad-loading">Loading…</div>}
      {rows !== null && shown.length === 0 && <div className="ad-empty">No leads yet. Enquiries from your website forms will appear here.</div>}
      {shown.map((r) => (
        <div className="ad-lead" key={r.id}>
          <div className="ad-lh" onClick={() => setOpen(open === r.id ? null : r.id)}>
            <div className="ad-lav">{(r.name || '?')[0].toUpperCase()}</div>
            <div className="ad-li"><b>{r.name}</b><span>{[r.phone, r.email].filter(Boolean).join(' · ')}</span></div>
            <div className="ad-li" style={{ flex: 2 }}><span>{r.interested_package || '—'}</span></div>
            {r.source_page && <span className="ad-tag">{SRC[r.source_page] || r.source_page}</span>}
            <span className="ad-h" style={{ margin: 0 }}>{ago(r.created_at)}</span>
          </div>
          {open === r.id && (
            <div className="ad-ld">
              {r.business_name && <div><b>Business / organization:</b> {r.business_name}{'\n'}</div>}
              {r.message || 'No extra details.'}
              <div className="ac">
                {r.phone && <a className="ad-btn pri" style={{ textDecoration: 'none' }} target="_blank" rel="noreferrer" href={`https://wa.me/${digits(r.phone)}`}><AIcon n="phone" s={15} />WhatsApp</a>}
                {r.phone && <a className="ad-btn gho" style={{ textDecoration: 'none' }} href={`tel:${r.phone}`}>Call</a>}
                {r.email && <a className="ad-btn gho" style={{ textDecoration: 'none' }} href={`mailto:${r.email}`}><AIcon n="mail" s={15} />Email</a>}
                <button className="ad-btn gho" onClick={() => copy([r.name, r.phone, r.email].filter(Boolean).join(' | '))}>Copy details</button>
                <button className="ad-btn dan" onClick={() => remove(r)}><AIcon n="trash" s={15} />Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
