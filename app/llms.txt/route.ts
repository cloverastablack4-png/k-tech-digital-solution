export async function GET() {
  const content = `# K-Tech Digital Solution

> AI automation and software development company based in Lahore, Pakistan. Builds custom AI agents, chatbots, calling agents, automation, RAG/knowledge systems, and web/app development for Pakistani businesses.

## Company
- Location: Lahore, Punjab, Pakistan
- Industry: IT Services and IT Consulting
- Founded stage: Early startup
- Contact: +92 311 7434547

## Services
- Custom AI Agents: task-specific AI that completes end-to-end business workflows
- AI Chatbots: website and WhatsApp chatbots for lead qualification and support
- AI Calling Agents: voice AI for inbound/outbound calls in Urdu or English
- AI Automation: CRM automation and workflow automation (n8n/Zapier)
- RAG & Knowledge Systems: AI trained on a business's own data
- Web Development: WordPress, Shopify, custom Next.js platforms
- App Development: iOS, Android, cross-platform
- Custom Software: internal tools, SaaS products, systems integration
- POS, ERP and CRM Systems: billing, inventory, accounts and customer tracking
- SEO, GEO, AEO & AIO (AI search optimization), Google Ads, Meta Ads, ChatGPT Ads and organic growth: technical SEO, local SEO, social media, paid ads

## Institutes (Lahore)
- Future Gen Skills (Chuburji), Star Institute (Iqbal Town), The Cave Academy (Township), Hajvery Skills Institute (Riwaz Garden)

## Collaborations
- Partner organizations (e.g. YUSRA Foundation) and a College Skill Partnership programme

## Pages
- Home: https://ktechdigitalsolution.com/
- Services: https://ktechdigitalsolution.com/services
- Trainings: https://ktechdigitalsolution.com/trainings
- Institutes: https://ktechdigitalsolution.com/institutes
- Collaborations: https://ktechdigitalsolution.com/collaborations
- Community: https://ktechdigitalsolution.com/community
- About: https://ktechdigitalsolution.com/about
- Contact: https://ktechdigitalsolution.com/contact

## Differentiators
- Production-ready AI delivery, not prompt-engineering demos
- Bilingual support (Urdu and English)
- One team handles both web development and AI automation
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
