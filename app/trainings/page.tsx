import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Link from 'next/link';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/Faq';
import { TRAININGS_FAQS } from '@/lib/faqs';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import CoursesGrid from '@/components/CoursesGrid';
import TrainingEnquiry from '@/components/TrainingEnquiry';
import { Head, Section } from '@/components/Ui';
import { getInstitutes, getCourses, getGroups, getSettings, waLink } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'AI, Marketing & Web Courses in Lahore',
  description:
    'Practical courses in AI, digital marketing and search (SEO, GEO, AEO, AIO, SXO), e-commerce, web development and social media income, with a one-month internship, in Lahore.',
  alternates: { canonical: '/trainings' },
};

const STEPS = [
  ['01', 'Learn', 'Two lecture days every week, taught step by step.'],
  ['02', 'Practice', 'A lab day each week to build what you learned.'],
  ['03', 'Intern', 'The final month is an internship on real projects.'],
  ['04', 'Get hired', 'Join a team or start freelancing with proof of work.'],
];

export default async function TrainingsPage() {
  const [institutes, courses, groups, settings] = await Promise.all([getInstitutes(), getCourses(), getGroups(), getSettings()]);
  const facts = { schedule: settings.schedule, internship: settings.internship, format: settings.format, where: settings.where };
  const SCHEMA = [
    webPage('CollectionPage', '/trainings', 'AI, Marketing & Web Courses in Lahore', 'Practical courses with a one-month internship in Lahore.'),
    breadcrumb([{ name: 'Home', path: '/' }, { name: 'Trainings', path: '/trainings' }]),
    {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'K-Tech courses',
      itemListElement: courses.map((c, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: {
          '@type': 'Course', name: c.name, description: c.text, url: abs('/trainings'),
          provider: { '@type': 'Organization', name: 'K-Tech Digital Solution', sameAs: SITE },
          ...(c.duration ? { timeRequired: c.duration } : {}),
          hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: { '@type': 'Place', name: 'Lahore, Pakistan' } },
        },
      })),
    },
  ];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="trainings-hero" />
      <section className="hero3 tr" role="img" aria-label="Network of partner institutes and campuses in Lahore">
        <div className="w">
          <div className="hin">
            <div className="ey">TRAININGS</div>
            <h1>Learn the skills <span>businesses pay for.</span></h1>
            <p>Practical courses in AI, marketing, e-commerce, web development and social media. You learn, build real projects, then intern for a month.</p>
            <a className="btn b1" href="#courses">Explore Courses</a>
            <a className="btn b2" href="#apply">Apply Now</a>
          </div>
        </div>
      </section>

      <Section id="courses">
        <Head label="Courses" title="Choose Your Course" lead="Every course is hands-on, with weekly labs and a final project." />
        <CoursesGrid groups={groups} courses={courses} facts={facts} />
      </Section>

      <Section alt>
        <Head label="How It Works" title="Learn, Practice, Intern, Get Hired" />
        <div className="tl" style={{ textAlign: 'center' }}>
          {STEPS.map(([n, t, p]) => (
            <div className="st" key={n}><i>{n}</i><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="Where You Study" title="Taught at Our Institutes" lead="Pick the institute closest to you when you apply." />
        <div className="pr">
          {institutes.map((i) => (
            <div className="pt" key={i.name}>
              {i.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="plg" src={i.logo} alt={`${i.name} logo`} width={64} height={64} loading="lazy" />
              ) : null}
              <b>{i.name}</b>
              <span>{i.area}, Lahore</span>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 26 }}><Link className="lnk" href="/institutes">View all institutes →</Link></p>
      </Section>

      <section className="alt" id="apply">
        <div className="w">
          <div className="c">
            <div className="k">Apply</div>
            <h2>Reserve Your Seat</h2>
            <p className="lead">Tap your options below. We will contact you with the next batch details.</p>
          </div>
          <TrainingEnquiry groups={groups.map((g) => g.name)} courses={courses.map((c) => ({ name: c.name, group: c.group }))} wa={waLink(settings)} />
        </div>
      </section>
      <FaqSection faqs={TRAININGS_FAQS} />
      <Footer />
    </>
  );
}
