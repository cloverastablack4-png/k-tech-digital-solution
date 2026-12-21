/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import CrudTab, { type Field } from '@/components/admin/CrudTab';
import SettingsTab from '@/components/admin/SettingsTab';

const TABS = ['Leads', 'Institutes', 'Partners', 'Courses', 'Course domains', 'Services', 'Contact & settings'] as const;
type Tab = (typeof TABS)[number];

const ICONS = ['bot', 'chat', 'ph', 'flow', 'db', 'web', 'seo', 'ok', 'lang', 'eye', 'team', 'spark', 'code', 'grow', 'learn', 'msg', 'share', 'pen', 'pk', 'pos', 'erp', 'crm', 'play'];
const ICON_HINT = 'Pick the small icon shown on the card.';

const INSTITUTE_FIELDS: Field[] = [
  { key: 'name', label: 'Institute name', required: true },
  { key: 'area', label: 'Area (e.g. Iqbal Town)', required: true },
  { key: 'logo_url', label: 'Logo', type: 'image' },
  { key: 'photo_url', label: 'Campus photo', type: 'image', hint: 'Shown at the top of the popup. Logo is used if empty.' },
  { key: 'address', label: 'Full address' },
  { key: 'map_query', label: 'Google Maps search text', hint: 'Used for the map and Get Directions, e.g. "Star Institute Iqbal Town Lahore".' },
  { key: 'coordinator', label: 'Coordinator name' },
  { key: 'coordinator_phone', label: 'Coordinator phone' },
];
const PARTNER_FIELDS: Field[] = [
  { key: 'name', label: 'Partner name', required: true },
  { key: 'kind', label: 'Type', type: 'select', options: ['College', 'School', 'Foundation', 'Organization', 'Business', 'Institute'] },
  { key: 'short', label: 'Short description (card)', type: 'textarea', hint: 'One or two lines.' },
  { key: 'about', label: 'Full description (popup)', type: 'textarea' },
  { key: 'logo_url', label: 'Logo', type: 'image' },
  { key: 'cover_url', label: 'Cover photo (wide)', type: 'image' },
  { key: 'website', label: 'Website link', placeholder: 'https://' },
];
const GROUP_FIELDS: Field[] = [
  { key: 'name', label: 'Domain name', required: true, hint: 'Courses are linked to a domain by this name. Rename it only if you also update its courses.' },
  { key: 'icon', label: 'Icon', type: 'select', options: ICONS, hint: ICON_HINT },
  { key: 'text', label: 'Short description', type: 'textarea' },
];
const SERVICE_FIELDS: Field[] = [
  { key: 'category', label: 'Section', type: 'select', required: true, options: [{ value: 'ai', label: 'AI Services' }, { value: 'development', label: 'Development' }, { value: 'growth', label: 'Growth (SEO & marketing)' }] },
  { key: 'name', label: 'Service name', required: true },
  { key: 'icon', label: 'Icon', type: 'select', options: ICONS, hint: ICON_HINT },
  { key: 'text', label: 'Short description', type: 'textarea' },
  { key: 'features', label: 'Key points', type: 'lines', hint: 'One per line. Three works best.' },
  { key: 'tags', label: 'Tags', type: 'lines', hint: 'One per line, e.g. WhatsApp' },
  { key: 'fit', label: 'Best for' },
];

function CoursesTab() {
  const supabase = createClient();
  const [groups, setGroups] = useState<string[]>([]);
  useEffect(() => { supabase.from('course_groups').select('name').order('sort_order').then(({ data }) => setGroups((data || []).map((g: any) => g.name))); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fields: Field[] = [
    { key: 'name', label: 'Course name', required: true },
    { key: 'group_name', label: 'Domain', type: 'select', options: groups, required: true },
    { key: 'icon', label: 'Icon', type: 'select', options: ICONS, hint: ICON_HINT },
    { key: 'text', label: 'Description', type: 'textarea' },
    { key: 'learn', label: 'What students learn', type: 'lines', hint: 'One per line. Four works best.' },
    { key: 'tags', label: 'Tags / tools', type: 'lines', hint: 'One per line.' },
    { key: 'duration', label: 'Duration', placeholder: 'e.g. 24 days. Leave empty to show "Confirmed with each batch".' },
    { key: 'hours', label: 'Class hours', placeholder: 'e.g. 36 hours' },
    { key: 'outline_url', label: 'Course outline PDF', type: 'file', hint: 'Shown as the Download Outline button. The button is hidden if empty.' },
  ];
  return <CrudTab table="courses" noun="course" fields={fields} columns={['name', 'group_name', 'duration']} groupBy="group_name" folder="courses" />;
}

export default function AdminDashboard() {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [tab, setTab] = useState<Tab>('Leads');
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function check() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push('/login'); return; }
      const { data: isAdmin } = await supabase.rpc('is_admin');
      if (!isAdmin) { router.push('/'); return; }
      setAuthorized(true);
      setChecking(false);
    }
    check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/login');
  }

  if (checking) return <div className="admin-shell"><div className="admin-wrap">Checking access…</div></div>;
  if (!authorized) return null;

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <span style={{ fontWeight: 700 }}>K-Tech Admin</span>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href="/" target="_blank" rel="noreferrer">View Site</a>
          <button onClick={handleSignOut}>Sign Out</button>
        </div>
      </div>
      <div className="admin-wrap">
        <div className="admin-tabs">
          {TABS.map((t) => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === 'Leads' && <LeadsTab />}
        {tab === 'Institutes' && <CrudTab key="i" table="institutes" noun="institute" fields={INSTITUTE_FIELDS} columns={['name', 'area', 'coordinator']} folder="institutes" />}
        {tab === 'Partners' && <CrudTab key="p" table="partners" noun="partner" fields={PARTNER_FIELDS} columns={['name', 'kind', 'website']} folder="partners" />}
        {tab === 'Courses' && <CoursesTab />}
        {tab === 'Course domains' && <CrudTab key="g" table="course_groups" noun="domain" fields={GROUP_FIELDS} columns={['name', 'icon']} folder="domains" />}
        {tab === 'Services' && <CrudTab key="s" table="service_items" noun="service" fields={SERVICE_FIELDS} columns={['name', 'category', 'fit']} groupBy="category" folder="services" />}
        {tab === 'Contact & settings' && <SettingsTab />}
      </div>
    </div>
  );
}

/* ---------------- LEADS TAB ---------------- */
function LeadsTab() {
  const supabase = createClient();
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    supabase.from('leads').select('*').order('created_at', { ascending: false }).then(({ data }) => setRows(data || []));
  }, []);
  return (
    <table className="admin-table">
      <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Business</th><th>Interested In</th><th>Source</th><th>Message</th><th>Date</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{r.name}</td><td>{r.email}</td><td>{r.phone || '—'}</td><td>{r.business_name || '—'}</td>
            <td>{r.interested_package || '—'}</td><td>{r.source_page || '—'}</td>
            <td style={{ maxWidth: 320, whiteSpace: 'pre-wrap' }}>{r.message || '—'}</td>
            <td>{new Date(r.created_at).toLocaleDateString()}</td>
          </tr>
        ))}
        {rows.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: 'var(--slate)' }}>No leads yet.</td></tr>}
      </tbody>
    </table>
  );
}

