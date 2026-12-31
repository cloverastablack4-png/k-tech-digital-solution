import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/Faq';
import { SERVICES_FAQS } from '@/lib/faqs';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import ServiceEnquiry from '@/components/ServiceEnquiry';
import { ServiceCard, Head, Section, FinalCta } from '@/components/Ui';
import { getServices, getSettings, waLink } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'AI, POS, ERP & Web Development Services',
  description:
    'Custom AI agents, chatbots, automation, POS, ERP, CRM, web development, SEO, GEO, AEO and paid ads, built in Lahore.',
  alternates: { canonical: '/services' },
};

const CATS = {
  ai: { label: 'AI Services', heading: 'AI Agents, Chatbots & Automation', cols: 'g g3' },
  development: { label: 'Development', heading: 'Web, App & Software Development', cols: 'g g4' },
  growth: { label: 'Growth', heading: 'SEO, AI Search & Digital Marketing', cols: 'g g4' },
} as const;

export default async function ServicesPage() {
  const LISTS = await getServices();
  const wa = waLink(await getSettings());

  const SCHEMA = [
    webPage('CollectionPage', '/services', 'AI, POS, ERP & Web Development Services', 'Custom AI agents, chatbots, automation, POS, ERP, CRM, web development, SEO and ads.'),
    breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
    {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'K-Tech services',
      itemListElement: (['ai', 'development', 'growth'] as const).flatMap((k) => LISTS[k]).map((it, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Service', name: it.name, description: it.text, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Pakistan' }, url: abs('/services') },
      })),
    },
  ];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="services-hero" />
      <section className="hero3" role="img" aria-label="Developer reviewing AI, POS, ERP and CRM dashboards">
        <div className="w">
          <div className="hin">
            <div className="ey">SERVICES</div>
            <h1>From manual work to <span>automated systems.</span></h1>
            <p>AI agents, chatbots, POS, ERP, CRM and web development, built by one team so nothing falls through the gap between vendors.</p>
            <a className="btn b1" href="#ai">Explore Services</a>
            <a className="btn b2" href={wa} target="_blank" rel="noopener noreferrer">Book a Free AI Audit</a>
          </div>
        </div>
      </section>
      <div className="sub">
        <div className="w">
          <a href="#ai">AI Services</a>
          <a href="#development">Development</a>
          <a href="#growth">SEO &amp; Marketing</a>
          <a href="#enquiry">Enquiry</a>
        </div>
      </div>

      {(['ai', 'development', 'growth'] as const).map((cat, i) => (
        <Section key={cat} id={cat} alt={i === 1}>
          <Head label={CATS[cat].label} title={CATS[cat].heading} />
          <div className={cat === 'growth' ? 'gc c4' : 'gc'}>
            {LISTS[cat].map((s, i) => <ServiceCard key={s.name} s={s} n={i + 1} />)}
          </div>
        </Section>
      ))}

      <section className="alt" id="enquiry">
        <div className="w">
          <div className="c">
            <div className="k">Enquiry</div>
            <h2>Tell Us What You Need</h2>
            <p className="lead">Just tap the options below. No typing needed except your contact details. We will come back with the right plan.</p>
          </div>
          <ServiceEnquiry />
        </div>
      </section>

      <FaqSection faqs={SERVICES_FAQS} />

      <FinalCta title="Not Sure Which Service Fits?" text="Book a free AI audit call and we will map your business and recommend a starting point." />
      <Footer />
    </>
  );
}
