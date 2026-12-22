/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import CrudTab, { type CrudProps, type Field } from '@/components/admin/CrudTab';
import SettingsTab from '@/components/admin/SettingsTab';
import LeadsTab, { LeadRow, useLeads } from '@/components/admin/LeadsTab';
import AIcon from '@/components/admin/AIcon';
import { AdminProvider } from '@/components/admin/ctx';
import './admin.css';

type TabKey = 'overview' | 'leads' | 'institutes' | 'partners' | 'courses' | 'domains' | 'services' | 'settings';
const NAV: { group: string; items: { k: TabKey; label: string; icon: string; sub: string }[] }[] = [
  { group: 'Overview', items: [
    { k: 'overview', label: 'Dashboard', icon: 'dash', sub: 'A quick look at your website and enquiries' },
    { k: 'leads', label: 'Leads', icon: 'inbox', sub: 'Every enquiry from your website forms' },
  ] },
  { group: 'Website content', items: [
    { k: 'institutes', label: 'Institutes', icon: 'building', sub: 'Campuses shown on Home and Institutes pages' },
    { k: 'partners', label: 'Partners', icon: 'users', sub: 'Organizations shown on the Collaborations page' },
    { k: 'courses', label: 'Courses', icon: 'book', sub: 'Courses on the Trainings page, with outline PDFs' },
    { k: 'domains', label: 'Course domains', icon: 'layers', sub: 'The groups your courses are sorted into' },
    { k: 'services', label: 'Services', icon: 'cpu', sub: 'Cards on the Services page' },
  ] },
  { group: 'Settings', items: [{ k: 'settings', label: 'Contact & settings', icon: 'sliders', sub: 'Phone, WhatsApp, address and shared details' }] },
];

const ICONS = ['bot', 'chat', 'ph', 'flow', 'db', 'web', 'seo', 'ok', 'lang', 'eye', 'team', 'spark', 'code', 'grow', 'learn', 'msg', 'share', 'pen', 'pk', 'pos', 'erp', 'crm', 'play'];
const ICON_HINT = 'Pick the small icon shown on the card.';

const INSTITUTE_FIELDS: Field[] = [
  { key: 'name', label: 'Institute name', required: true, section: 'Basics' },
  { key: 'area', label: 'Area (e.g. Iqbal Town)', required: true },
  { key: 'logo_url', label: 'Logo', type: 'image', section: 'Pictures' },
  { key: 'photo_url', label: 'Campus photo', type: 'image', hint: 'Shown at the top of the popup. Logo is used if empty.' },
  { key: 'address', label: 'Full address', section: 'Location & coordinator' },
  { key: 'map_query', label: 'Google Maps search text', hint: 'Used for the map and Get Directions, e.g. "Star Institute Iqbal Town Lahore".' },
  { key: 'coordinator', label: 'Coordinator name' },
  { key: 'coordinator_phone', label: 'Coordinator phone' },
];
const PARTNER_FIELDS: Field[] = [
  { key: 'name', label: 'Partner name', required: true, section: 'Basics' },
  { key: 'kind', label: 'Type', type: 'select', options: ['College', 'School', 'Foundation', 'Organization', 'Business', 'Institute'] },
  { key: 'short', label: 'Short description (card)', type: 'textarea', hint: 'One or two lines.' },
  { key: 'about', label: 'Full description (popup)', type: 'textarea' },
  { key: 'logo_url', label: 'Logo', type: 'image', section: 'Pictures' },
  { key: 'cover_url', label: 'Cover photo (wide)', type: 'image' },
  { key: 'website', label: 'Website link', placeholder: 'https://', section: 'Link' },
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


const GROUP_LABELS = { ai: 'AI Services', development: 'Development', growth: 'Growth (SEO & marketing)' };

function CoursesTab() {
  const supabase = createClient();
  const [groups, setGroups] = useState<string[]>([]);
  useEffect(() => { supabase.from('course_groups').select('name').order('sort_order').then(({ data }) => setGroups((data || []).map((g: any) => g.name))); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fields: Field[] = [
    { key: 'name', label: 'Course name', required: true, section: 'Basics' },
    { key: 'group_name', label: 'Domain', type: 'select', options: groups, required: true },
    { key: 'icon', label: 'Icon', type: 'select', options: ICONS, hint: ICON_HINT },
    { key: 'text', label: 'Description', type: 'textarea', section: 'Content' },
    { key: 'learn', label: 'What students learn', type: 'lines', hint: 'One per line. Four works best.' },
    { key: 'tags', label: 'Tags / tools', type: 'lines', hint: 'One per line.' },
    { key: 'duration', label: 'Duration', placeholder: 'e.g. 24 days', section: 'Facts', hint: 'Leave empty to show "Confirmed with each batch".' },
    { key: 'hours', label: 'Class hours', placeholder: 'e.g. 36 hours' },
    { key: 'outline_url', label: 'Course outline PDF', type: 'file', hint: 'Shown as the Download Outline button. The button is hidden if empty.' },
  ];
  return <CrudTab table="courses" noun="course" fields={fields} folder="courses" titleKey="name" subKey="duration" descKey="text" tagKeys={['hours']} groupBy="group_name" />;
}

const CRUD: Partial<Record<TabKey, CrudProps>> = {
  institutes: { table: 'institutes', noun: 'institute', fields: INSTITUTE_FIELDS, folder: 'institutes', titleKey: 'name', subKey: 'area', imageKey: 'logo_url', descKey: 'address', tagKeys: ['coordinator'] },
  partners: { table: 'partners', noun: 'partner', fields: PARTNER_FIELDS, folder: 'partners', titleKey: 'name', subKey: 'kind', imageKey: 'logo_url', coverKey: 'cover_url', descKey: 'short' },
  domains: { table: 'course_groups', noun: 'domain', fields: GROUP_FIELDS, folder: 'domains', titleKey: 'name', descKey: 'text' },
  services: { table: 'service_items', noun: 'service', fields: SERVICE_FIELDS, folder: 'services', titleKey: 'name', subKey: 'fit', descKey: 'text', tagKeys: ['tags'], groupBy: 'category', groupLabels: GROUP_LABELS },
};

function Overview({ leads, go }: { leads: ReturnType<typeof useLeads>; go: (k: TabKey) => void }) {
  const supabase = createClient();
  const [n, setN] = useState<Record<string, number>>({});
  useEffect(() => {
    ['institutes', 'partners', 'courses', 'service_items'].forEach((t) =>
      supabase.from(t).select('*', { count: 'exact', head: true }).then(({ count }) => setN((o) => ({ ...o, [t]: count ?? 0 }))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rows = leads.rows || [];
  const week = rows.filter((r) => Date.now() - new Date(r.created_at).getTime() < 7 * 864e5).length;
  const stats: [string, number | string, string, TabKey][] = [
    ['New leads (7 days)', week, 'inbox', 'leads'], ['All leads', rows.length, 'users', 'leads'],
    ['Institutes', n.institutes ?? '–', 'building', 'institutes'], ['Partners', n.partners ?? '–', 'users', 'partners'],
    ['Courses', n.courses ?? '–', 'book', 'courses'], ['Services', n.service_items ?? '–', 'cpu', 'services'],
  ];
  return (
    <div>
      <div className="ad-stats">
        {stats.map(([l, v, i, k]) => (
          <button className="ad-stat" key={l} onClick={() => go(k)}><i><AIcon n={i} s={22} /></i><div><b>{v}</b><span>{l}</span></div></button>
        ))}
      </div>
      <div className="ad-two">
        <div className="ad-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <h3 style={{ margin: 0 }}>Latest enquiries</h3>
            <button className="ad-btn gho" style={{ padding: '6px 12px' }} onClick={() => go('leads')}>View all</button>
          </div>
          {leads.rows === null && <div className="ad-loading">Loading…</div>}
          {leads.rows && rows.length === 0 && <div className="ad-h" style={{ padding: '20px 0' }}>No enquiries yet.</div>}
          {rows.slice(0, 6).map((r) => <LeadRow key={r.id} r={r} compact />)}
        </div>
        <div className="ad-panel">
          <h3>Quick actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="ad-btn gho" onClick={() => go('courses')}><AIcon n="book" s={16} />Edit courses &amp; outlines</button>
            <button className="ad-btn gho" onClick={() => go('institutes')}><AIcon n="building" s={16} />Update institute details</button>
            <button className="ad-btn gho" onClick={() => go('partners')}><AIcon n="users" s={16} />Add a partner</button>
            <button className="ad-btn gho" onClick={() => go('settings')}><AIcon n="sliders" s={16} />Change phone / WhatsApp</button>
            <a className="ad-btn pri" style={{ textDecoration: 'none', justifyContent: 'center' }} href="/" target="_blank" rel="noreferrer"><AIcon n="out" s={16} />Open website</a>
          </div>
          <p className="ad-h" style={{ marginTop: 14 }}>Changes made here appear on the website within about a minute.</p>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState('');
  const [tab, setTab] = useState<TabKey>('overview');
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const leads = useLeads();

  useEffect(() => {
    async function check() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push('/login'); return; }
      const { data: isAdmin } = await supabase.rpc('is_admin');
      if (!isAdmin) { router.push('/'); return; }
      setEmail(session.user.email || '');
      setAuthorized(true);
      setChecking(false);
    }
    check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (k: TabKey) => { setTab(k); setMenu(false); window.scrollTo({ top: 0 }); };
  async function signOut() { await supabase.auth.signOut(); router.push('/login'); }

  if (checking) return <div className="ad"><div className="ad-loading" style={{ margin: 'auto' }}>Checking access…</div></div>;
  if (!authorized) return null;

  const cur = NAV.flatMap((g) => g.items).find((i) => i.k === tab)!;
  const crud = CRUD[tab];

  return (
    <AdminProvider>
      <div className="ad">
        <aside className={`ad-side${menu ? ' open' : ''}`}>
          <div className="ad-brand"><i>K</i><div>K-Tech<small>ADMIN PANEL</small></div></div>
          <div className="ad-nav">
            {NAV.map((g) => (
              <div key={g.group}>
                <h6>{g.group}</h6>
                {g.items.map((i) => (
                  <button key={i.k} className={tab === i.k ? 'on' : ''} onClick={() => go(i.k)}>
                    <AIcon n={i.icon} />{i.label}
                    {i.k === 'leads' && leads.rows ? <em>{leads.rows.length}</em> : null}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="ad-side-ft">
            <div className="ad-who">{email}</div>
            <a href="/" target="_blank" rel="noreferrer"><AIcon n="out" />View website</a>
            <button onClick={signOut}><AIcon n="logout" />Sign out</button>
          </div>
        </aside>
        {menu && <div className="ad-ov" style={{ zIndex: 35 }} onClick={() => setMenu(false)} />}
        <div className="ad-main">
          <div className="ad-top">
            <button className="ad-burger" onClick={() => setMenu(true)} aria-label="Menu"><AIcon n="menu" /></button>
            <div><h1>{cur.label}</h1><p>{cur.sub}</p></div>
          </div>
          <div className="ad-body">
            {tab === 'overview' && <Overview leads={leads} go={go} />}
            {tab === 'leads' && <LeadsTab data={leads} />}
            {crud && <CrudTab key={tab} {...crud} />}
            {tab === 'courses' && <CoursesTab />}
            {tab === 'settings' && <SettingsTab />}
          </div>
        </div>
      </div>
    </AdminProvider>
  );
}
