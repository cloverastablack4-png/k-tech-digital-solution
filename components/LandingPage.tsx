import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/Faq';
import { Card, Head, Section, FinalCta } from '@/components/Ui';
import { ORG_ID, SITE, abs, breadcrumb, webPage } from '@/lib/seo';
import { stepNo, type Landing } from '@/lib/landing';
import type { Course } from '@/lib/trainings-content';
import { getSettings, waLink } from '@/lib/data';

export default async function LandingPage({ l, courses = [] }: { l: Landing; courses?: Course[] }) {
  const wa = waLink(await getSettings());
  const path = `/${l.slug}`;
  const parent = l.kind === 'course' ? { name: 'Trainings', path: '/trainings' } : { name: 'Services', path: '/services' };
  const schema: object[] = [
    webPage('WebPage', path, l.metaTitle, l.metaDescription),
    breadcrumb([{ name: 'Home', path: '/' }, parent, { name: l.eyebrow.replace(/\b(\w)(\w*)/g, (_, a, b) => a + b.toLowerCase()), path }]),
  ];
  if (l.kind === 'service') {
    schema.push({
      '@context': 'https://schema.org', '@type': 'Service', name: l.metaTitle, description: l.metaDescription,
      provider: { '@id': ORG_ID }, areaServed: [{ '@type': 'City', name: 'Lahore' }, { '@type': 'Country', name: 'Pakistan' }], url: abs(path),
    });
  } else {
    courses.forEach((c) => schema.push({
      '@context': 'https://schema.org', '@type': 'Course', name: c.name, description: c.text, url: abs(path),
      provider: { '@type': 'Organization', name: 'K-Tech Digital Solution', sameAs: SITE },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: { '@type': 'Place', name: 'Lahore, Pakistan' } },
    }));
  }
  const heroCls = l.hero === 'tr' ? 'hero3 tr' : 'hero3';
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main id="main">
      <section className={heroCls}>
        <div className="w">
          <div className="hin">
            <div className="ey">{l.eyebrow}</div>
            <h1>{l.h1[0]}<span>{l.h1[1]}</span></h1>
            <p>{l.lead}</p>
            {l.kind === 'course'
              ? <Link className="btn b1" href="/trainings#apply">{l.ctaLabel}</Link>
              : <a className="btn b1" href={wa} target="_blank" rel="noopener noreferrer">{l.ctaLabel}</a>}
            <Link className="btn b2" href={parent.path}>{l.kind === 'course' ? 'All Courses' : 'All Services'}</Link>
          </div>
        </div>
      </section>

      <Section>
        <Head label={l.gainsLabel} title={l.gainsTitle} lead={l.gainsLead} />
        <div className="g g3">
          {l.gains.map(([icon, title, text]) => <Card key={title} icon={icon} title={title} text={text} />)}
        </div>
      </Section>

      {courses.length > 0 && (
        <Section alt>
          <Head label="Courses" title="Courses in This Track" lead="Open the Trainings page for outlines and the full course list." />
          <div className="g g3">
            {courses.map((c) => (
              <div className="cd h" key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                {c.duration ? <p><b>{c.duration}{c.hours ? ` · ${c.hours}` : ''}</b></p> : null}
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section alt={courses.length === 0}>
        <Head label="Process" title={l.stepsTitle} />
        <div className="tl" style={{ textAlign: 'center' }}>
          {l.steps.map(([t, p], i) => (
            <div className="st" key={t}><i>{stepNo(i)}</i><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="Explore More" title="Related Pages" />
        <div className="g g3">
          {l.links.map((x) => (
            <Link key={x.href} href={x.href} className="cd h" style={{ textDecoration: 'none' }}>
              <h3>{x.label}</h3>
              <p>{x.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <FaqSection faqs={l.faqs} />
      <FinalCta title={l.finalTitle} text={l.finalText} />
      </main>
      <Footer />
    </>
  );
}
