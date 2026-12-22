'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import AIcon from './AIcon';
import { useAdmin } from './ctx';

export type Field = {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'lines' | 'select' | 'image' | 'file';
  options?: string[] | { value: string; label: string }[];
  hint?: string;
  required?: boolean;
  placeholder?: string;
  section?: string;
};

const BUCKET = 'site-media';

function Upload({ value, onChange, accept, folder }: { value: string; onChange: (v: string) => void; accept: string; folder: string }) {
  const { notify } = useAdmin();
  const [busy, setBusy] = useState(false);
  const isImg = accept.startsWith('image');
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { notify('File is too large (max 8 MB).', true); return; }
    setBusy(true);
    const supabase = createClient();
    const path = `${folder}/${Date.now()}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
    if (error) notify(`Upload failed: ${error.message}`, true);
    else { onChange(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl); notify('Uploaded. Press Save to keep it.'); }
    setBusy(false);
    e.target.value = '';
  }
  return (
    <div className="ad-up">
      {value && isImg ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="ad-th" /> : <div className="ad-thf"><AIcon n={isImg ? 'img' : 'file'} s={26} /></div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Paste a link or upload a file" />
        <div className="ad-ur">
          <label className="ad-btn gho" style={{ padding: '7px 12px', cursor: 'pointer' }}>
            <AIcon n="upload" s={15} />{busy ? 'Uploading…' : 'Upload'}
            <input type="file" accept={accept} onChange={pick} hidden disabled={busy} />
          </label>
          {value && <button type="button" className="ad-btn dan" style={{ padding: '7px 12px' }} onClick={() => onChange('')}>Remove</button>}
        </div>
      </div>
    </div>
  );
}

function FieldInput({ f, v, set, folder }: { f: Field; v: any; set: (v: any) => void; folder: string }) {
  switch (f.type) {
    case 'textarea': return <textarea rows={4} value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder={f.placeholder} />;
    case 'lines': return <textarea rows={5} value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder="One item per line" />;
    case 'select':
      return (
        <select value={v ?? ''} onChange={(e) => set(e.target.value)}>
          <option value="">Select…</option>
          {(f.options || []).map((o) => { const val = typeof o === 'string' ? o : o.value; return <option key={val} value={val}>{typeof o === 'string' ? o : o.label}</option>; })}
        </select>
      );
    case 'image': return <Upload value={v ?? ''} onChange={set} accept="image/*" folder={folder} />;
    case 'file': return <Upload value={v ?? ''} onChange={set} accept="application/pdf" folder={folder} />;
    default: return <input value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder={f.placeholder} />;
  }
}

const toForm = (fields: Field[], row?: any) => {
  const o: Record<string, any> = {};
  fields.forEach((f) => { const raw = row?.[f.key]; o[f.key] = f.type === 'lines' ? (raw || []).join('\n') : raw ?? ''; });
  return o;
};
const toRow = (fields: Field[], form: Record<string, any>) => {
  const o: Record<string, any> = {};
  fields.forEach((f) => {
    const v = form[f.key];
    o[f.key] = f.type === 'lines' ? String(v || '').split('\n').map((x) => x.trim()).filter(Boolean) : typeof v === 'string' && v.trim() === '' ? null : v;
  });
  return o;
};

export type CrudProps = {
  table: string; noun: string; fields: Field[]; folder: string;
  titleKey: string; subKey?: string; descKey?: string; imageKey?: string; coverKey?: string;
  tagKeys?: string[]; groupBy?: string; groupLabels?: Record<string, string>; iconKey?: string;
};

export default function CrudTab(p: CrudProps) {
  const supabase = createClient();
  const { notify, ask } = useAdmin();
  const [rows, setRows] = useState<any[] | null>(null);
  const [form, setForm] = useState<Record<string, any> | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState('');
  const [grp, setGrp] = useState('All');

  const load = useCallback(async () => {
    const { data, error } = await supabase.from(p.table).select('*').order('sort_order');
    if (error) notify(`Could not load: ${error.message}`, true);
    setRows(data || []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.table]);
  useEffect(() => { load(); }, [load]);

  const groups = useMemo(() => (p.groupBy && rows ? Array.from(new Set(rows.map((r) => r[p.groupBy!]).filter(Boolean))) as string[] : []), [rows, p.groupBy]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (rows || []).filter((r) => (grp === 'All' || r[p.groupBy || ''] === grp) && (!s || JSON.stringify(r).toLowerCase().includes(s)));
  }, [rows, q, grp, p.groupBy]);

  const sections = useMemo(() => {
    const out: { name: string; fields: Field[] }[] = [];
    p.fields.forEach((f) => {
      const n = f.section || 'Details';
      const last = out[out.length - 1];
      if (last && last.name === n) last.fields.push(f); else out.push({ name: n, fields: [f] });
    });
    return out;
  }, [p.fields]);

  async function save() {
    if (!form) return;
    const miss = p.fields.find((f) => f.required && !String(form[f.key] ?? '').trim());
    if (miss) { notify(`${miss.label} is required.`, true); return; }
    setBusy(true);
    const payload = toRow(p.fields, form);
    const { error } = editId
      ? await supabase.from(p.table).update(payload).eq('id', editId)
      : await supabase.from(p.table).insert({ ...payload, sort_order: rows && rows.length ? Math.max(...rows.map((r) => r.sort_order || 0)) + 1 : 1 });
    setBusy(false);
    if (error) { notify(error.message, true); return; }
    setForm(null); setEditId(null);
    notify('Saved. The website updates within a minute.');
    load();
  }
  async function toggle(r: any) { await supabase.from(p.table).update({ is_active: !r.is_active }).eq('id', r.id); notify(r.is_active ? 'Hidden from the website.' : 'Now live on the website.'); load(); }
  async function remove(r: any) {
    if (!(await ask(`Delete this ${p.noun}?`, `"${r[p.titleKey]}" will be removed permanently. You can use Hide instead to keep it.`))) return;
    const { error } = await supabase.from(p.table).delete().eq('id', r.id);
    if (error) notify(error.message, true); else { notify('Deleted.'); load(); }
  }
  async function move(r: any, dir: -1 | 1) {
    const list = (rows || []).filter((x) => !p.groupBy || x[p.groupBy] === r[p.groupBy]);
    const i = list.findIndex((x) => x.id === r.id);
    if (!list[i + dir]) return;
    const next = [...list]; [next[i], next[i + dir]] = [next[i + dir], next[i]];
    const base = Math.min(...list.map((x) => x.sort_order ?? 0));
    await Promise.all(next.map((x, n) => supabase.from(p.table).update({ sort_order: base + n }).eq('id', x.id)));
    load();
  }
  const open = (r?: any) => { setForm(toForm(p.fields, r)); setEditId(r?.id ?? null); };

  const Card = ({ r, first, last }: { r: any; first: boolean; last: boolean }) => {
    const img = p.imageKey ? r[p.imageKey] : null;
    const cov = p.coverKey ? r[p.coverKey] : null;
    const tags: string[] = (p.tagKeys || []).flatMap((k) => (Array.isArray(r[k]) ? r[k].slice(0, 3) : r[k] ? [String(r[k])] : []));
    return (
      <div className={`ad-card${r.is_active ? '' : ' off'}`}>
        {p.coverKey && <div className="ad-cov" style={cov ? { backgroundImage: `url(${cov})` } : undefined} />}
        <div className="ad-cb">
          <div className="ad-ct">
            <div className="ad-av">{img ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={img} alt="" /> : String(r[p.titleKey] || '?')[0]}</div>
            <div style={{ minWidth: 0 }}>
              <h4>{r[p.titleKey]}</h4>
              {p.subKey && r[p.subKey] && <small>{r[p.subKey]}</small>}
            </div>
          </div>
          {p.descKey && r[p.descKey] && <p>{r[p.descKey]}</p>}
          <div className="ad-tags">
            <span className={`ad-tag ${r.is_active ? 'g' : 'x'}`}>{r.is_active ? 'Live' : 'Hidden'}</span>
            {tags.map((t, i) => <span className="ad-tag" key={i}>{t}</span>)}
          </div>
        </div>
        <div className="ad-act">
          <button className="ad-ib" title="Move up" disabled={first} onClick={() => move(r, -1)}><AIcon n="up" s={15} /></button>
          <button className="ad-ib" title="Move down" disabled={last} onClick={() => move(r, 1)}><AIcon n="down" s={15} /></button>
          <span className="sp" />
          <button className="ad-ib" title={r.is_active ? 'Hide' : 'Show'} onClick={() => toggle(r)}><AIcon n={r.is_active ? 'eye' : 'eyeoff'} s={16} /></button>
          <button className="ad-ib dan" title="Delete" onClick={() => remove(r)}><AIcon n="trash" s={16} /></button>
          <button className="ad-btn pri" style={{ padding: '7px 14px' }} onClick={() => open(r)}><AIcon n="edit" s={15} />Edit</button>
        </div>
      </div>
    );
  };

  const keys = p.groupBy ? groups.filter((g) => shown.some((r) => r[p.groupBy!] === g)) : [''];

  return (
    <div>
      <div className="ad-bar">
        <div className="ad-search"><AIcon n="search" s={16} /><input placeholder={`Search ${p.noun}s…`} value={q} onChange={(e) => setQ(e.target.value)} /></div>
        {p.groupBy && groups.length > 1 && (
          <div className="ad-chips">
            {['All', ...groups].map((g) => <button key={g} className={`ad-chip${grp === g ? ' on' : ''}`} onClick={() => setGrp(g)}>{p.groupLabels?.[g] || g}</button>)}
          </div>
        )}
        <span className="ad-count">{shown.length} {p.noun}{shown.length === 1 ? '' : 's'}</span>
        <button className="ad-btn pri" onClick={() => open()}><AIcon n="plus" s={16} />Add {p.noun}</button>
      </div>

      {rows === null && <div className="ad-loading">Loading…</div>}
      {rows !== null && shown.length === 0 && <div className="ad-empty">Nothing here yet. Click “Add {p.noun}” to create the first one.</div>}

      {keys.map((k) => {
        const list = p.groupBy ? shown.filter((r) => r[p.groupBy!] === k) : shown;
        return (
          <div key={k || 'all'}>
            {p.groupBy && <div className="ad-gh">{p.groupLabels?.[k] || k}</div>}
            <div className="ad-grid">{list.map((r, i) => <Card key={r.id} r={r} first={i === 0} last={i === list.length - 1} />)}</div>
          </div>
        );
      })}

      {form && (
        <>
          <div className="ad-ov" onClick={() => setForm(null)} />
          <div className="ad-dr" role="dialog" aria-modal="true">
            <div className="ad-dh">
              <h2>{editId ? `Edit ${p.noun}` : `New ${p.noun}`}</h2>
              <button className="ad-ib" onClick={() => setForm(null)} aria-label="Close"><AIcon n="x" s={16} /></button>
            </div>
            <div className="ad-db">
              {sections.map((s) => (
                <div key={s.name}>
                  {sections.length > 1 && <div className="ad-sec">{s.name}</div>}
                  {s.fields.map((f) => (
                    <div className="ad-f" key={f.key}>
                      <label>{f.label}{f.required && <i> *</i>}</label>
                      <FieldInput f={f} v={form[f.key]} set={(v) => setForm({ ...form, [f.key]: v })} folder={p.folder} />
                      {f.hint && <span className="ad-h">{f.hint}</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="ad-df">
              <button className="ad-btn pri" disabled={busy} onClick={save}><AIcon n="check" s={16} />{busy ? 'Saving…' : 'Save'}</button>
              <button className="ad-btn gho" onClick={() => setForm(null)}>Cancel</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
