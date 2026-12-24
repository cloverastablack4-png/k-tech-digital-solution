import { SITE } from '@/lib/seo';
import { getSettings, getServices, getCourses, getInstitutes, getPartners } from '@/lib/data';

export const revalidate = 3600;

export async function GET() {
  const [s, services, courses, institutes, partners] = await Promise.all([getSettings(), getServices(), getCourses(), getInstitutes(), getPartners()]);
  const L: string[] = [];
  L.push('# K-Tech Digital Solution: full details', '');
  L.push('> AI automation, software development and practical skills training, based in Lahore, Pakistan.', '');
  L.push('## Contact', `- Phone: ${s.phone}`, `- WhatsApp: https://wa.me/${s.whatsapp}`, ...(s.email ? [`- Email: ${s.email}`] : []), `- Address: ${s.address.includes("Lahore") ? s.address + ", Punjab, Pakistan" : s.address + ", " + s.city_line}`, `- Contact page: ${SITE}/contact`, '');
  const cat = { ai: 'AI services', development: 'Development services', growth: 'Growth services (SEO, AI search, marketing)' } as const;
  L.push('## Services', `Page: ${SITE}/services`, '');
  (Object.keys(cat) as (keyof typeof cat)[]).forEach((k) => {
    L.push(`### ${cat[k]}`);
    (services[k] || []).forEach((it) => L.push(`- **${it.name}**: ${it.text}${it.fit ? ` Best for: ${it.fit}.` : ''}`));
    L.push('');
  });
  L.push('## Courses', `Page: ${SITE}/trainings`, `Format: ${s.format}. Schedule: ${s.schedule}. Internship: ${s.internship}. Where: ${s.where}.`, '');
  const by: Record<string, typeof courses> = {};
  courses.forEach((c) => { (by[c.group] ||= []).push(c); });
  Object.entries(by).forEach(([g, list]) => {
    L.push(`### ${g}`);
    list.forEach((c) => L.push(`- **${c.name}**${c.duration ? ` (${c.duration}${c.hours ? `, ${c.hours}` : ''})` : ''}: ${c.text}`));
    L.push('');
  });
  L.push('## Institutes in Lahore', `Page: ${SITE}/institutes`);
  institutes.forEach((i) => L.push(`- ${i.name} (${i.area})${i.address ? `, ${i.address}` : ''}`));
  L.push('', '## Collaboration partners', `Page: ${SITE}/collaborations`);
  partners.filter((p) => !p.demo).forEach((p) => L.push(`- ${p.name}`));
  L.push('');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' } });
}
