'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export type Field = {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'lines' | 'select' | 'image' | 'file';
  options?: string[] | { value: string; label: string }[];
  hint?: string;
  required?: boolean;
  placeholder?: string;
};

const BUCKET = 'site-media';

function Upload({ value, onChange, accept, folder }: { value: string; onChange: (v: string) => void; accept: string; folder: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setErr('');
    const supabase = createClient();
    const path = `${folder}/${Date.now()}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false, contentType: file.type });
    if (error) setErr(error.message);
    else onChange(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
    setBusy(false);
    e.target.value = '';
  }
  const isImg = accept.startsWith('image');
  return (
    <div className="adm-up">
      {value && isImg && /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="adm-thumb" />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Paste a link, or upload a file" />
        <div className="adm-up-row">
          <label className="adm-btn">
            {busy ? 'Uploading…' : 'Upload file'}
            <input type="file" accept={accept} onChange={pick} hidden disabled={busy} />
          </label>
          {value && <button type="button" className="adm-link" onClick={() => onChange('')}>Remove</button>}
          {err && <span className="form-error">{err}</span>}
        </div>
      </div>
    </div>
  );
}

function FieldInput({ f, v, set, folder }: { f: Field; v: any; set: (v: any) => void; folder: string }) {
  switch (f.type) {
    case 'textarea':
      return <textarea rows={4} value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder={f.placeholder} />;
    case 'lines':
      return <textarea rows={5} value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder="One item per line" />;
    case 'select':
      return (
        <select value={v ?? ''} onChange={(e) => set(e.target.value)}>
          <option value="">Select…</option>
          {(f.options || []).map((o) => {
            const val = typeof o === 'string' ? o : o.value;
            return <option key={val} value={val}>{typeof o === 'string' ? o : o.label}</option>;
          })}
        </select>
      );
    case 'image':
      return <Upload value={v ?? ''} onChange={set} accept="image/*" folder={folder} />;
    case 'file':
      return <Upload value={v ?? ''} onChange={set} accept="application/pdf" folder={folder} />;
    default:
      return <input value={v ?? ''} onChange={(e) => set(e.target.value)} placeholder={f.placeholder} />;
  }
}

const toForm = (fields: Field[], row?: any) => {
  const o: Record<string, any> = {};
  fields.forEach((f) => {
    const raw = row?.[f.key];
    o[f.key] = f.type === 'lines' ? (raw || []).join('\n') : raw ?? '';
  });
  return o;
};
const toRow = (fields: Field[], form: Record<string, any>) => {
  const o: Record<string, any> = {};
  fields.forEach((f) => {
    const v = form[f.key];
    o[f.key] = f.type === 'lines' ? String(v || '').split('\n').map((x) => x.trim()).filter(Boolean) : (typeof v === 'string' && v.trim() === '' ? null : v);
  });
  return o;
};

export default function CrudTab({
  table, noun, fields, columns, groupBy, folder,
}: { table: string; noun: string; fields: Field[]; columns: string[]; groupBy?: string; folder: string }) {
  const supabase = createClient();
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState<Record<string, any> | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from(table).select('*').order('sort_order');
    if (error) setMsg(`Could not load: ${error.message}. Did you run schema.sql in Supabase?`);
    setRows(data || []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);
  useEffect(() => { load(); }, [load]);

  const label = (k: string) => fields.find((f) => f.key === k)?.label || k;

  async function save() {
    if (!form) return;
    const miss = fields.find((f) => f.required && !String(form[f.key] ?? '').trim());
    if (miss) { setMsg(`${miss.label} is required.`); return; }
    setBusy(true); setMsg('');
    const payload = toRow(fields, form);
    const { error } = editId
      ? await supabase.from(table).update(payload).eq('id', editId)
      : await supabase.from(table).insert({ ...payload, sort_order: rows.length ? Math.max(...rows.map((r) => r.sort_order || 0)) + 1 : 1 });
    setBusy(false);
    if (error) { setMsg(error.message); return; }
    setForm(null); setEditId(null); setMsg('Saved. The website updates within a minute.');
    load();
  }
  async function toggle(r: any) { await supabase.from(table).update({ is_active: !r.is_active }).eq('id', r.id); load(); }
  async function remove(r: any) {
    if (!confirm(`Delete this ${noun}? This cannot be undone.`)) return;
    await supabase.from(table).delete().eq('id', r.id); load();
  }
  async function move(r: any, dir: -1 | 1) {
    const list = rows.filter((x) => !groupBy || x[groupBy] === r[groupBy]);
    const i = list.findIndex((x) => x.id === r.id);
    const o = list[i + dir];
    if (!o) return;
    await Promise.all([
      supabase.from(table).update({ sort_order: o.sort_order }).eq('id', r.id),
      supabase.from(table).update({ sort_order: r.sort_order }).eq('id', o.id),
    ]);
    // ensure a visible swap even when both orders were equal
    if (o.sort_order === r.sort_order) await supabase.from(table).update({ sort_order: r.sort_order + dir }).eq('id', r.id);
    load();
  }

  return (
    <div>
      <button className="admin-add-btn" onClick={() => { setForm(toForm(fields)); setEditId(null); setMsg(''); }}>+ Add {noun}</button>
      {msg && <div className={msg.startsWith('Saved') ? 'adm-ok' : 'form-error'} style={{ marginBottom: 12 }}>{msg}</div>}

      {form && (
        <div className="admin-card-form">
          <h3 style={{ marginTop: 0 }}>{editId ? `Edit ${noun}` : `New ${noun}`}</h3>
          {fields.map((f) => (
            <div className="form-field" key={f.key}>
              <label>{f.label}{f.required ? ' *' : ''}</label>
              <FieldInput f={f} v={form[f.key]} set={(v) => setForm({ ...form, [f.key]: v })} folder={folder} />
              {f.hint && <small className="adm-hint">{f.hint}</small>}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="admin-add-btn" style={{ marginBottom: 0 }} disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save'}</button>
            <button type="button" onClick={() => { setForm(null); setEditId(null); }} style={{ color: 'var(--slate)' }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>{columns.map((c) => <th key={c}>{label(c)}</th>)}<th>Status</th><th>Order</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                {columns.map((c) => <td key={c} style={{ maxWidth: 260 }}>{String(r[c] ?? '—').slice(0, 80)}</td>)}
                <td><span className={`badge ${r.is_active ? 'active' : 'inactive'}`}>{r.is_active ? 'Live' : 'Hidden'}</span></td>
                <td>
                  <div className="admin-row-actions">
                    <button onClick={() => move(r, -1)} aria-label="Move up">↑</button>
                    <button onClick={() => move(r, 1)} aria-label="Move down">↓</button>
                  </div>
                </td>
                <td>
                  <div className="admin-row-actions">
                    <button onClick={() => { setForm(toForm(fields, r)); setEditId(r.id); setMsg(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</button>
                    <button onClick={() => toggle(r)}>{r.is_active ? 'Hide' : 'Show'}</button>
                    <button className="danger" onClick={() => remove(r)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={columns.length + 3} style={{ textAlign: 'center', color: 'var(--slate)' }}>Nothing here yet. Add one, or run schema.sql to load the current website content.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
