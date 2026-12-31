import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Link from 'next/link';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import CollabEnquiry from '@/components/CollabEnquiry';
import { Head, Section, Icon, CollegeBand } from '@/components/Ui';
import PartnerCards from '@/components/PartnerCards';
import { getPartners } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Collaborations & College Partnerships',
  description:
    'K-Tech partners with colleges, institutes, foundations and businesses to bring practical AI and digital skills to more people in Pakistan.',
  alternates: { canonical: '/collaborations' },
};

const WAYS = [
  ['learn', 'Colleges & Schools', 'A free skills seminar, then student programs and internships on real projects.'],
  ['team', 'Foundations & NGOs', 'Skill-training programs for the people you serve, such as Digital Marketing with AI.'],
  ['bot', 'Businesses', 'Hire trained interns, or work with our software house team on AI and web projects.'],
  ['flow', 'Training Institutes', 'Run our practical courses at your campus, as we do with our partner institutes.'],
] as const;

const STEPS = [
  ['Talk', 'Tell us what you need. We listen first.'],
  ['Plan', 'We suggest a simple program that fits your people and budget.'],
  ['Launch', 'Our trainers and team run the seminar, course or project.'],
  ['Review', 'We review results together and grow the partnership.'],
] as const;

export default async function CollaborationsPage() {
  const partners = await getPartners();
  const SCHEMA = [webPage('WebPage', '/collaborations', 'Collaborations & College Partnerships', 'Partner organizations and the College Skill Partnership programme.'), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Collaborations', path: '/collaborations' }])];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="collab-hero" />
      <section className="hero3 co" role="img" aria-label="Two business partners shaking hands">
        <div className="w">
          <div className="hin">
            <div className="ey">COLLABORATIONS</div>
            <h1>Partnerships that <span>scale skills.</span></h1>
            <p>We work with colleges, institutes, foundations and businesses to bring practical digital skills and technology to more people.</p>
            <a className="btn b1" href="#partner">Partner With Us</a>
            <Link className="btn b2" href="/institutes">Our Institutes</Link>
          </div>
        </div>
      </section>

      <Section>
        <Head label="Ways to Work Together" title="Who We Collaborate With" lead="Different partners, one goal: skills that lead to real opportunity." />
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

      <Section alt>
        <Head label="Our Partners" title="Organizations We Work With" lead="Tap a partner to see its profile." />
        <PartnerCards partners={partners} />
      </Section>

      <Section>
        <Head label="For Colleges" title="College Skill Partnership" lead="A simple program for colleges that want their students job-ready." />
        <CollegeBand />
      </Section>

      <Section alt>
        <Head label="How It Works" title="From Conversation to Program" />
        <div className="tl" style={{ textAlign: 'center' }}>
          {STEPS.map(([t, p], i) => (
            <div className="st" key={t}><i>{i + 1}</i><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </Section>

      <section id="partner">
        <div className="w">
          <div className="c">
            <div className="k">Partner With Us</div>
            <h2>Start a Conversation</h2>
            <p className="lead">Tap your options below. We will contact you to talk about the next steps.</p>
          </div>
          <CollabEnquiry />
          <p style={{ marginTop: 22, textAlign: 'center' }}><Link className="lnk" href="/institutes">See our institutes →</Link></p>
        </div>
      </section>
      <Footer />
    </>
  );
}
