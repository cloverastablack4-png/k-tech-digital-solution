import type { Metadata } from 'next';
import HeroPreload from '@/components/HeroPreload';
import Link from 'next/link';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/Faq';
import { HOME_FAQS } from '@/lib/faqs';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import { getInstitutes } from '@/lib/data';
import { Icon, Card, Head, Section, FinalCta, InstituteGrid, CollegeBand } from '@/components/Ui';

export const metadata: Metadata = {
  title: { absolute: 'K-Tech Digital Solution | AI, Software & Training in Lahore' },
  description:
    'K-Tech builds AI and software for businesses, trains digital professionals through its institutes, and partners with colleges and organizations in Lahore.',
  alternates: { canonical: '/' },
};

const DIVISIONS = [
  { href: '/services', icon: 'code', title: 'Software House', sub: 'AI agents, web, POS, ERP, CRM' },
  { href: '/institutes', icon: 'learn', title: 'Institutes', sub: 'Courses, internships, real projects' },
  { href: '/collaborations', icon: 'share', title: 'Collaborations', sub: 'Partner organizations & colleges' },
];

const SERVICES = [
  ['bot', 'Custom AI Agents', 'Lead qualification, order tracking, appointment booking and operations.'],
  ['chat', 'AI Chatbots', 'Website and WhatsApp chatbots for support, FAQs and leads.'],
  ['ph', 'AI Calling Agents', 'Voice AI for inbound and outbound calls in Urdu and English.'],
  ['flow', 'AI Automation', 'Workflows, CRM integrations and follow-up sequences.'],
  ['pos', 'POS Systems', 'Point of sale for shops and restaurants: billing, stock and daily reports.'],
  ['erp', 'ERP Systems', 'One system for inventory, accounts, HR and operations.'],
  ['crm', 'CRM Systems', 'Track leads, customers and follow-ups in one place.'],
];

export const revalidate = 60;

export default async function Home() {
  const institutes = await getInstitutes();
  const SCHEMA = [webPage('WebPage', '/', 'K-Tech Digital Solution | AI, Software & Training in Lahore', 'AI agents, software and practical skills training in Lahore, Pakistan.')];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />

      <HeroPreload name="hero" />

      <section className="hero2" role="img" aria-label="K-Tech team working together">
        <div className="w">
          <div className="hin">
            <div className="ey">LAHORE, PAKISTAN</div>
            <h1>Technology, talent and partnerships. <span>All under one roof.</span></h1>
            <p>K-Tech Digital Solution builds AI and software for businesses, trains digital professionals through its institutes, and works with organizations and colleges to scale both.</p>
            <Link className="btn b1" href="/services">See What We Build</Link>
            <Link className="btn b2" href="/institutes">Explore Institutes</Link>
          </div>
          <div className="hc">
            {DIVISIONS.map((d) => (
              <Link key={d.href} href={d.href}>
                <Icon name={d.icon} />
                <div><b>{d.title}</b><span className="s">{d.sub}</span></div>
                <em>→</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="after-hero">
        <div className="w sp">
          <div>
            <div className="k">Company Introduction</div>
            <h2>Your Digital Transformation Partner</h2>
            <p className="lead">K-Tech Digital Solution is a Lahore-based company helping businesses move from manual processes to intelligent digital systems, and training the people who build them.</p>
            <ul className="hl">
              <li><Icon name="spark" /><div><b>AI-Powered Innovation</b><span>Systems built around AI from the first conversation.</span></div></li>
              <li><Icon name="code" /><div><b>Custom Software Solutions</b><span>Websites and platforms tailored to how you operate.</span></div></li>
              <li><Icon name="grow" /><div><b>Business Growth &amp; Automation</b><span>Less manual work, more time for growth.</span></div></li>
            </ul>
          </div>
          <div className="pn">
            <h3>FROM MANUAL TO INTELLIGENT</h3>
            <div><svg><use href="#chat" /></svg>Customer enquiry answered by an AI agent</div>
            <div><svg><use href="#db" /></svg>Lead tagged and saved in your CRM</div>
            <div><svg><use href="#flow" /></svg>Order created, follow-up scheduled</div>
            <div><svg><use href="#grow" /></svg>Your team focuses on growth</div>
          </div>
        </div>
      </section>

      <Section alt>
        <Head label="Software House" title="Intelligent Solutions for Modern Businesses" lead="Every engagement starts with AI and connects into the infrastructure your business already runs on." />
        <div className="g g4" style={{ textAlign: 'left' }}>
          {SERVICES.map(([i, t, p]) => <Card key={t} icon={i} title={t} text={p} />)}
          <Link className="cd h" href="/services" style={{ justifyContent: 'center', background: 'linear-gradient(135deg,#082D70,#0869D8)', border: 0 }}>
            <h3 style={{ color: '#fff', marginTop: 0 }}>Explore every service</h3>
            <p style={{ color: '#cfe4ff' }}>See the full range on the Services page →</p>
          </Link>
        </div>
      </Section>

      <Section>
        <Head label="Institutes" title="Learn by Building Real Things" lead="Each institute has its own focus, and all of them teach through live projects." />
        <InstituteGrid institutes={institutes} />
        <p style={{ marginTop: 28 }}><Link className="lnk" href="/institutes">View all institutes →</Link></p>
      </Section>

      <Section alt>
        <Head label="Collaborations" title="Growing With Partners" lead="Organizations and colleges we work with to bring digital skills to more people." />
        <div className="cd" style={{ maxWidth: 720, margin: '40px auto 0', textAlign: 'center', alignItems: 'center' }}>
          <h3 style={{ fontSize: 22, marginTop: 0 }}>Want to collaborate?</h3>
          <p>Organizations and colleges can partner with us on training, projects and skill programs. See who we work with and how to join.</p>
          <Link className="btn b1" style={{ marginTop: 18 }} href="/collaborations">Collaboration Page</Link>
        </div>
        <CollegeBand />
      </Section>

      <section>
        <div className="w sp">
          <div>
            <div className="k">Trainings &amp; Learning</div>
            <h2>Learn the Skills of Tomorrow</h2>
            <p className="lead">Professional programs in Generative AI, Agentic AI, Automation and AI-assisted development, taught through real client-project work.</p>
            <p style={{ marginTop: 26 }}><Link className="btn b1" href="/trainings">Explore Trainings</Link></p>
          </div>
          <div className="pn">
            <h3>PRACTICAL DIGITAL SKILLS</h3>
            <div><svg><use href="#spark" /></svg>Generative AI</div>
            <div><svg><use href="#bot" /></svg>Agentic AI</div>
            <div><svg><use href="#flow" /></svg>Automation</div>
            <div><svg><use href="#code" /></svg>AI-assisted development</div>
          </div>
        </div>
      </section>

      <Section dark>
        <div className="k">CoworkApp Community</div>
        <h2>Connect. Collaborate. Grow.</h2>
        <p className="lead">A professional community for developers, marketers, designers and AI practitioners.</p>
        <p style={{ marginTop: 30 }}><Link className="btn b1" style={{ background: '#fff', color: '#0869D8' }} href="/community">Community Page</Link></p>
        <span className="nt">CoworkApp is a separate platform built by K-Tech, not a K-Tech service.</span>
      </Section>

      <Section alt>
        <div className="k">Results</div>
        <h2>Real Solutions. Meaningful Results.</h2>
        <div className="cs">
          <b>COMING SOON</b>
          <h3>Case studies are on the way</h3>
          <p>Each engagement will appear here with the problem, the system we built and the measurable result.</p>
        </div>
      </Section>

      <FaqSection faqs={HOME_FAQS} />

      <FinalCta title="Ready to Transform Your Business?" text="Whether you need AI for your business, a place to learn, or a partnership, start with a conversation." />
      <Footer />
    </>
  );
}
