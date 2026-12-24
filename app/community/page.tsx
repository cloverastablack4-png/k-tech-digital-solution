import type { Metadata } from 'next';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import { Card, Head, Section } from '@/components/Ui';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'CoworkApp Community for Digital Skills',
  description:
    'CoworkApp is a chat-first community for developers, designers, marketers and AI practitioners, built by K-Tech.',
  alternates: { canonical: '/community' },
};

const COWORK_URL = 'https://coworkapp.online';

const COMMUNITIES = [
  ['code', 'Developers', 'Web, app and backend builders sharing code help and tools.'],
  ['pen', 'Designers', 'UI, graphics and brand designers sharing feedback and work.'],
  ['grow', 'Marketers', 'SEO, ads and social media people trading what works.'],
  ['team', 'Freelancers & Agencies', 'Find collaborators, advice and project leads.'],
  ['bot', 'AI & Automation', 'Agents, workflows and AI tools in real business use.'],
] as const;

const STEPS = [
  ['Sign up', 'Create a free account with email or Google.'],
  ['Build your profile', 'Add your role, skills, city, bio and portfolio link.'],
  ['Join and chat', 'Join your community, ask questions and share files as links.'],
  ['Grow together', 'Learn from peers, share what you know and build your network.'],
] as const;

const CHAT = [
  ['Ayesha · Designer', 'Anyone tried AI for logo concepts? Looking for a good workflow.'],
  ['Hamza · Developer', 'Yes. I use it for moodboards first, then refine by hand.'],
  ['Sana · Marketer', 'Same for ad creatives. Sharing my prompt list in the files tab.'],
] as const;

export default function CommunityPage() {
  const SCHEMA = [webPage('WebPage', '/community', 'CoworkApp Community for Digital Skills', 'CoworkApp is a community platform for digital-skills professionals.'), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Community', path: '/community' }])];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <section className="hero3 cm" role="img" aria-label="CoworkApp community chat preview">
        <div className="w">
          <div className="cmg">
            <div className="hin">
              <div className="ey">COWORKAPP COMMUNITY</div>
              <h1>Connect. Collaborate. <span>Grow together.</span></h1>
              <p>CoworkApp is a chat-first community for people with digital skills. Ask questions, share knowledge and meet people in your field.</p>
              <a className="btn b1" href={COWORK_URL} target="_blank" rel="noopener noreferrer">Join CoworkApp</a>
              <a className="btn b2" href="#communities">See Communities</a>
            </div>
            <div className="cmc" aria-hidden="true">
              <div className="cmh"><span /><b>AI &amp; Automation</b><em>Live chat</em></div>
              {CHAT.map(([n, t]) => (
                <div className="cmm" key={n}><small>{n}</small><p>{t}</p></div>
              ))}
              <div className="cmi">Write a message…</div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <Head label="What It Is" title="Built for Conversation, Not a Feed" lead="A place for professionals to improve their skills and get guidance from each other, organized by profession." />
        <div className="g g4" style={{ textAlign: 'left' }}>
          <Card icon="team" title="Professional Communities" text="Separate spaces for developers, designers, marketers and more." />
          <Card icon="msg" title="Real-Time Chat" text="Ask a question and get answers from people who do the work." />
          <Card icon="share" title="Share Files as Links" text="Pass along resources, examples and documents inside the chat." />
          <Card icon="learn" title="Learn From Peers" text="Skills grow faster when you can ask someone a step ahead." />
        </div>
      </Section>

      <Section alt id="communities">
        <Head label="Communities" title="Find Your Community" lead="Join the space that matches your work." />
        <div className="gc c4">
          {COMMUNITIES.map(([icon, t, p]) => (
            <div className="sv" key={t}>
              <div className="svt"><span className="svi"><svg aria-hidden="true"><use href={`#${icon}`} /></svg></span></div>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="How It Works" title="Join in Four Steps" />
        <div className="tl" style={{ textAlign: 'center' }}>
          {STEPS.map(([t, p], i) => (
            <div className="st" key={t}><i>{i + 1}</i><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="k">Join Today</div>
        <h2>Ready to Meet Your Community?</h2>
        <p className="lead">Free to join. Build your profile and start the conversation.</p>
        <p style={{ marginTop: 28 }}>
          <a className="btn b1" style={{ background: '#fff', color: '#0869D8' }} href={COWORK_URL} target="_blank" rel="noopener noreferrer">Go to CoworkApp</a>
        </p>
        <span className="nt">CoworkApp is a separate platform built by K-Tech, not a K-Tech service.</span>
      </Section>
      <Footer />
    </>
  );
}
