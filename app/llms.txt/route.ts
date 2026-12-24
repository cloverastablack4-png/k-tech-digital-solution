import { SITE } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const body = `# K-Tech Digital Solution

> AI automation and software company in Lahore, Pakistan. We build custom AI agents, chatbots, calling agents, automation, POS/ERP/CRM and websites for businesses, and run practical skills courses with internships through partner institutes.

K-Tech Digital Solution has three connected parts: a software house (AI and development services), institutes that teach practical digital skills with a one-month internship, and collaborations with colleges and organizations. CoworkApp (coworkapp.online) is a separate community platform for digital-skills professionals. Contact details can change; the Contact page is always current.

## Key pages
- [Home](${SITE}/): company overview
- [Services](${SITE}/services): AI agents, chatbots, automation, POS, ERP, CRM, web and app development, SEO, GEO, AEO, paid ads
- [Trainings](${SITE}/trainings): courses in AI & automation, digital marketing & search, e-commerce & freelancing, web & app development, social media income
- [AI automation course in Lahore](${SITE}/ai-automation-course-lahore)
- [AI automation services in Lahore](${SITE}/ai-automation-services-lahore)
- [Chatbot development in Pakistan](${SITE}/chatbot-development-pakistan)
- [ERP, POS and CRM software in Pakistan](${SITE}/erp-pos-software-pakistan)
- [Institutes](${SITE}/institutes): partner campuses in Lahore
- [Collaborations](${SITE}/collaborations): partner organizations and the College Skill Partnership programme
- [Community](${SITE}/community): CoworkApp community for digital-skills professionals
- [About](${SITE}/about): vision, mission and roadmap
- [Contact](${SITE}/contact): phone, WhatsApp, address and enquiry form

## Machine-readable
- [Full details for AI assistants](${SITE}/llms-full.txt): current services, courses and institutes
- [Sitemap](${SITE}/sitemap.xml)

## Facts
- Location: Lahore, Punjab, Pakistan
- Languages: English and Urdu
- Typical course format: two lecture days and one lab day per week, then a one-month internship on real projects
- Best way to reach us: WhatsApp or the contact form at ${SITE}/contact
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' } });
}
