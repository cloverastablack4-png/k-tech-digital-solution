import { createPublicClient } from '@/lib/supabase/server';
import { INSTITUTES, PARTNERS, type Institute, type Partner } from '@/lib/content';
import { COURSES, COURSE_GROUPS, GROUP_INFO, COMMON_FACTS, slugify, type Course } from '@/lib/trainings-content';
import { AI_SERVICES, DEV_SERVICES, GROWTH_SERVICES, type ServiceItem } from '@/lib/services-content';

// Every fetcher reads from Supabase and falls back to the static content in /lib when the
// table is empty or unreachable, so the site never goes blank.

export type Settings = {
  phone: string; whatsapp: string; whatsapp_text: string; email: string;
  address: string; city_line: string; map_query: string; reply_note: string;
  schedule: string; internship: string; format: string; where: string;
};
export const DEFAULT_SETTINGS: Settings = {
  phone: '+92 311 7434547',
  whatsapp: '923117434547',
  whatsapp_text: "Hi, I'm interested in a free AI audit call.",
  email: '',
  address: '164K, K Block, Johar Town, Lahore',
  city_line: 'Lahore, Punjab, Pakistan',
  map_query: '164K, K Block, Johar Town, Lahore Pakistan',
  reply_note: 'We usually reply the same working day.',
  ...COMMON_FACTS,
};

export type Group = { name: string; icon: string; text: string };
export type Service = ServiceItem & { category: 'ai' | 'development' | 'growth' };

const unq = (v: unknown): string => {
  if (typeof v !== 'string') return '';
  if (v.startsWith('"')) { try { const j = JSON.parse(v); return typeof j === 'string' ? j : v; } catch { /* keep raw */ } }
  return v;
};
const nn = (v: string | null | undefined) => (v ? v : undefined);

async function rows(table: string, order = 'sort_order'): Promise<Record<string, any>[] | null> { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const { data, error } = await createPublicClient().from(table).select('*').eq('is_active', true).order(order);
    if (error || !data || !data.length) return null;
    return data;
  } catch { return null; }
}

export async function getSettings(): Promise<Settings> {
  try {
    const { data } = await createPublicClient().from('site_settings').select('key,value');
    const out: Settings = { ...DEFAULT_SETTINGS };
    (data || []).forEach((r: { key: string; value: string }) => {
      const v = unq(r.value);
      if (r.key in out && v) (out as Record<string, string>)[r.key] = v;
    });
    return out;
  } catch { return DEFAULT_SETTINGS; }
}

export const waLink = (s: Settings) => `https://wa.me/${s.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(s.whatsapp_text)}`;
export const telLink = (s: Settings) => `tel:${s.phone.replace(/[^\d+]/g, '')}`;
export const mapLink = (s: Settings) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.map_query)}`;

export async function getInstitutes(): Promise<Institute[]> {
  const r = await rows('institutes');
  if (!r) return INSTITUTES;
  return r.map((x) => ({
    name: x.name, area: x.area || '', logo: nn(x.logo_url), photo: nn(x.photo_url),
    address: nn(x.address), coordinator: nn(x.coordinator), coordinatorPhone: nn(x.coordinator_phone), mapQuery: nn(x.map_query),
  }));
}

export async function getPartners(): Promise<Partner[]> {
  const r = await rows('partners');
  if (!r) return PARTNERS;
  return r.map((x) => ({
    name: x.name, kind: x.kind || 'Partner', short: x.short || '', about: x.about || '',
    logo: nn(x.logo_url), cover: nn(x.cover_url), website: nn(x.website),
  }));
}

export async function getGroups(): Promise<Group[]> {
  const r = await rows('course_groups');
  if (!r) return COURSE_GROUPS.map((n) => ({ name: n, ...GROUP_INFO[n] }));
  return r.map((x) => ({ name: x.name, icon: x.icon || 'learn', text: x.text || '' }));
}

export async function getCourses(): Promise<Course[]> {
  const r = await rows('courses');
  if (!r) return COURSES.map((c) => ({ ...c, outline: `/outlines/${slugify(c.name)}.pdf` }));
  return r.map((x) => ({
    icon: x.icon || 'learn', name: x.name, group: x.group_name, text: x.text || '',
    learn: x.learn || [], tags: x.tags || [], duration: nn(x.duration), hours: nn(x.hours), outline: nn(x.outline_url),
  }));
}

export async function getServices(): Promise<Record<'ai' | 'development' | 'growth', ServiceItem[]>> {
  const r = await rows('service_items');
  if (!r) return { ai: AI_SERVICES, development: DEV_SERVICES, growth: GROWTH_SERVICES };
  const out: Record<'ai' | 'development' | 'growth', ServiceItem[]> = { ai: [], development: [], growth: [] };
  r.forEach((x) => {
    const k = (x.category as 'ai' | 'development' | 'growth') in out ? x.category : 'ai';
    out[k as 'ai'].push({ icon: x.icon || 'bot', name: x.name, text: x.text || '', features: x.features || [], tags: x.tags || [], fit: x.fit || '' });
  });
  return out;
}
