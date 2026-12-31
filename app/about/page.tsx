import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Link from 'next/link';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import { Card, Head, Section, FinalCta, Icon } from '@/components/Ui';
import { getSettings, waLink, mapLink } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About K-Tech Digital Solution',
  description:
    'K-Tech is a Lahore company with a software house, training institutes and partnerships, helping Pakistani businesses adopt AI.',
  alternates: { canonical: '/about' },
};

const DIVISIONS = [
  ['code', 'Software House', 'AI agents, automation, web and software built for businesses, from strategy to launch and support.', '/services', 'Explore services'],
  ['learn', 'Institutes', 'Practical courses and internships at four institutes across Lahore, taught through real client work.', '/institutes', 'See institutes'],
  ['share', 'Collaborations', 'Partnerships with colleges, foundations and businesses to bring digital skills to more people.', '/collaborations', 'Partner with us'],
] as const;

const WAYS = [
  ['spark', 'AI-First', 'We think about AI from the very first conversation, not as an add-on at the end.'],
  ['pk', 'Built for Pakistan', 'Solutions shaped around how local businesses and customers actually work.'],
  ['code', 'End to End', 'Strategy, design, development, launch and support from one team.'],
  ['grow', 'Long-Term Growth', 'Systems and skills that keep growing with you, not one-off projects.'],
] as const;

export default async function AboutPage() {
  const s = await getSettings();
  const WHATSAPP = waLink(s);
  const ADDRESS = s.address;
  const MAP = mapLink(s);
  const SCHEMA = [webPage('AboutPage', '/about', 'About K-Tech Digital Solution', 'Vision, mission, divisions and roadmap of K-Tech Digital Solution.'), breadcrumb([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="about-hero" />
      <section className="hero3 ab" role="img" aria-label="Modern workspace with a laptop and books">
        <div className="w">
          <div className="hin">
            <h1>Building the future of <span>digital solutions.</span></h1>
            <p>K-Tech Digital Solution is a Lahore company helping Pakistani businesses adopt AI, and helping people build the skills to do it.</p>
            <a className="btn b1" href="#divisions">What We Do</a>
            <Link className="btn b2" href="/contact">Contact Us</Link>
          </div>
        </div>
      </section>

      <Section>
        <Head label="Who We Are" title="A Software House, Institutes and Partnerships in One Company" lead="K-Tech started as a software house. Today we are an AI-first company that builds technology for businesses and trains the people who will build the next wave of it." />
        <div className="g g3" style={{ textAlign: 'left' }}>
          <Card icon="pk" title="Based in Lahore" text="Our team and our four institutes are in Lahore, Pakistan, close to the businesses and students we serve." />
          <Card icon="bot" title="AI-First" text="AI agents, automation and AI search are part of everything we build and everything we teach." />
          <Card icon="team" title="Real Work, Real Skills" text="Students intern on real client projects, so what they learn is what businesses actually need." />
        </div>
      </Section>

      <Section alt>
        <Head label="Vision and Mission" title="Where We Are Headed" />
        <div className="g g2" style={{ textAlign: 'left' }}>
          <Card icon="eye" title="Our Vision" text="Make AI accessible to every business in Pakistan: affordable, easy to use, and built for how local businesses operate." />
          <Card icon="ok" title="Our Mission" text="Deliver practical AI and software solutions, and train a new generation of Pakistani talent to build and run them." />
        </div>
      </Section>

      <Section id="divisions">
        <Head label="What We Do" title="Three Divisions, One Company" />
        <div className="gc">
          {DIVISIONS.map(([icon, t, p, href, cta]) => (
            <Link href={href} className="sv" key={t}>
              <div className="svt"><span className="svi"><svg aria-hidden="true"><use href={`#${icon}`} /></svg></span></div>
              <h3>{t}</h3>
              <p>{p}</p>
              <div className="sf"><span /><span style={{ color: 'var(--blue)', fontWeight: 700 }}>{cta} →</span></div>
            </Link>
          ))}
        </div>
      </Section>

      <Section alt>
        <Head label="How We Work" title="What Guides Us" />
        <div className="g g4" style={{ textAlign: 'left' }}>
          {WAYS.map(([icon, t, p]) => (
            <div className="cd" key={t}>
              <Icon name={icon} />
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="Roadmap" title="Where We Are Going" />
        <div className="road" style={{ textAlign: 'left' }}>
          <Card icon="spark" title="12 months" text="Launch our core AI products, start recurring revenue and onboard our first customers." />
          <Card icon="grow" title="3 years" text="Build national recognition and expand into more modules and services." />
          <Card icon="pk" title="5 years" text="Become one of Pakistan's most connected digital ecosystems." />
        </div>
      </Section>

      <Section alt>
        <Head label="Visit Us" title="Come and Say Hello" />
        <div className="g g3" style={{ textAlign: 'left' }}>
          <Card icon="pk" title="Office" text={ADDRESS} />
          <Card icon="chat" title="WhatsApp / Phone" text={s.phone} />
          <Card icon="ok" title="Get Directions" text="Open our office location in Google Maps." />
        </div>
        <div style={{ marginTop: 26, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn b1" href={MAP} target="_blank" rel="noopener noreferrer">Open in Maps</a>
          <a className="btn mo2" style={{ border: '1.5px solid var(--blue)', color: 'var(--blue)' }} href={WHATSAPP} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
        </div>
      </Section>

      <FinalCta title="Work With Us" text="Talk to the team about your business, a course or a partnership." />
      <Footer />
    </>
  );
}
