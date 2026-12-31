import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Link from 'next/link';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/Faq';
import { INSTITUTES_FAQS } from '@/lib/faqs';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import { Head, Section, FinalCta, Icon } from '@/components/Ui';
import InstituteCards from '@/components/InstituteCards';
import { getInstitutes, getGroups } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Our Institutes in Lahore',
  description:
    'Future Gen Skills, Star Institute, The Cave Academy and Hajvery Skills Institute: AI, marketing, e-commerce and web courses in Lahore with a one-month internship.',
  alternates: { canonical: '/institutes' },
};

const GAINS = [
  ['grow', 'Start Earning Online', 'Use your skills to freelance for local and international clients from home, with no need to wait for a job.'],
  ['team', 'Get Hired Faster', 'Employers look for practical skills. A real internship and portfolio put you ahead of other applicants.'],
  ['pos', 'Build Your Own Business', 'Launch your own agency, online store or channel using what you learn in AI, marketing and e-commerce.'],
  ['spark', 'Skills for the AI Era', 'Learn AI tools and automation that make you faster and more valuable in almost any field.'],
  ['learn', 'Short, Focused Courses', 'Practical courses of weeks, not years, so you can start using your skills sooner.'],
  ['share', 'Keep Growing', 'Stay connected with our community and the K-Tech team as you move to your next level.'],
] as const;

const OFFER = [
  ['learn', 'Practical courses', 'AI, marketing, e-commerce, web and social media income, taught step by step.'],
  ['flow', 'Weekly labs', 'Two lecture days and one lab day every week to practise what you learned.'],
  ['team', 'One-month internship', 'The final month is spent on real projects with our software house team.'],
  ['ok', 'Proof of work', 'Leave with a portfolio you can show to employers and freelance clients.'],
] as const;

export default async function InstitutesPage() {
  const [institutes, groups] = await Promise.all([getInstitutes(), getGroups()]);
  const SCHEMA = [
    webPage('CollectionPage', '/institutes', 'Our Institutes in Lahore', 'Partner institutes in Lahore offering AI, marketing, e-commerce and web courses.'),
    breadcrumb([{ name: 'Home', path: '/' }, { name: 'Institutes', path: '/institutes' }]),
    {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'K-Tech partner institutes in Lahore',
      itemListElement: institutes.map((x, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: {
          '@type': 'EducationalOrganization', name: x.name, url: abs('/institutes'),
          address: { '@type': 'PostalAddress', ...(x.address ? { streetAddress: x.address } : {}), addressLocality: 'Lahore', addressCountry: 'PK' },
          ...(x.logo ? { logo: x.logo.startsWith('http') ? x.logo : abs(x.logo) } : {}),
        },
      })),
    },
  ];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="institutes-hero" />
      <section className="hero3 in" role="img" aria-label="Network of partner institutes and campuses in Lahore">
        <div className="w">
          <div className="hin">
            <div className="ey">INSTITUTES</div>
            <h1>Four campuses. <span>One way of learning.</span></h1>
            <p>Training institutes across Lahore, each teaching through real client work and internships.</p>
            <a className="btn b1" href="#institutes">Find Your Campus</a>
            <Link className="btn b2" href="/trainings#apply">Apply Now</Link>
          </div>
        </div>
      </section>

      <Section id="institutes">
        <Head label="Find Your Campus" title="Choose an Institute Near You" lead="Every institute teaches the same courses. Pick the one closest to home." />
        <InstituteCards institutes={institutes} groupCount={groups.length} />
      </Section>

      <Section alt>
        <Head label="What You Get" title="At Every Institute" />
        <div className="g g4" style={{ textAlign: 'left' }}>
          {OFFER.map(([icon, t, p]) => (
            <div className="cd" key={t}>
              <Icon name={icon} />
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="Why Join" title="What You Gain by Joining" lead="Skills that businesses need, and a clear path from learning to earning." />
        <div className="g g3" style={{ textAlign: 'left' }}>
          {GAINS.map(([icon, t, p]) => (
            <div className="cd" key={t}>
              <Icon name={icon} />
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 22, fontSize: 14, color: 'var(--mute)' }}>Results depend on your effort and consistency. We give you the skills, the practice and the real projects.</p>
        <div style={{ marginTop: 18 }}>
          <Link className="btn b1" href="/trainings#courses">Explore Courses</Link>
        </div>
      </Section>

      <FaqSection faqs={INSTITUTES_FAQS} />

      <FinalCta title="Want to Join an Institute?" text="Tell us your domain and location and we will walk you through admission." label="Apply Now" href="/trainings#apply" />
      <Footer />
    </>
  );
}
