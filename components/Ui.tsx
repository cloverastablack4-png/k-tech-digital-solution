import Link from 'next/link';
import type { ReactNode } from 'react';
import { WHATSAPP, type Institute } from '@/lib/content';
import { getSettings, waLink } from '@/lib/data';
import type { ServiceItem } from '@/lib/services-content';
import QuoteLink from './QuoteLink';

export function Icon({ name }: { name: string }) {
  return (
    <span className="ic">
      <svg aria-hidden="true">
        <use href={`#${name}`} />
      </svg>
    </span>
  );
}

export function Card({ icon, title, text }: { icon: string; title: string; text?: string }) {
  return (
    <div className="cd h">
      <Icon name={icon} />
      <h3>{title}</h3>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function Head({ label, title, lead }: { label: string; title: string; lead?: string }) {
  return (
    <>
      <div className="k">{label}</div>
      <h2>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </>
  );
}

export function Banner({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="pb">
      <div className="w">
        <div className="k">{label}</div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

export function Section({ alt, dark, center = true, id, children }: { alt?: boolean; dark?: boolean; center?: boolean; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={dark ? 'dk' : alt ? 'alt' : undefined}>
      <div className={center ? 'w c' : 'w'}>{children}</div>
    </section>
  );
}

export async function FinalCta({ title, text, label = 'Contact Us', href = '/contact' }: { title: string; text: string; label?: string; href?: string }) {
  const wa = waLink(await getSettings());
  return (
    <section className="ct">
      <div className="w">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn b1" href={href}>{label}</Link>
        <a className="btn b2" href={wa} target="_blank" rel="noopener noreferrer">Book a Free AI Audit</a>
      </div>
    </section>
  );
}

export function InstituteCard({ name, area, blurb, logo, big }: { name: string; area: string; blurb?: string; logo?: string; big?: boolean }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className="cd">
      <div className="ib ibl">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt={`${name} logo`} width={122} height={122} loading="lazy" />
        ) : (
          <span className="mono" aria-hidden="true">{initials}</span>
        )}
      </div>
      <span className="tag">{area}, Lahore</span>
      <h3 style={{ marginTop: 0, fontSize: big ? 22 : undefined }}>{name}</h3>
      <p>{blurb || `Training institute in ${area}, Lahore. Courses and admissions are shared on enquiry.`}</p>
      <Link className="lnk" href="/contact">Enquire now →</Link>
    </div>
  );
}

export function InstituteGrid({ big, institutes }: { big?: boolean; institutes: Institute[] }) {
  return (
    <div className={big ? 'g g2' : 'g g4'} style={{ textAlign: 'left', marginTop: big ? 0 : undefined }}>
      {institutes.map((i) => <InstituteCard key={i.name} {...i} big={big} />)}
    </div>
  );
}

export function CollegeBand() {
  return (
    <div className="band">
      <div>
        <h3>College Skill Partnership</h3>
        <p>A free seminar and student programs we run with colleges, so students leave with skills employers actually ask for.</p>
        <p style={{ marginTop: 16 }}>
          <Link className="lnk" style={{ color: '#7fe3ff' }} href="/collaborations#partner">Partner with us →</Link>
        </p>
      </div>
      <div className="stp">
        <div><b>1</b>Free introductory seminar</div>
        <div><b>2</b>Student skill programs</div>
        <div><b>3</b>Internships on real projects</div>
      </div>
    </div>
  );
}

export function ServiceCard({ s, n }: { s: ServiceItem; n: number }) {
  return (
    <div className="sv">
      <div className="svt">
        <span className="svi"><svg aria-hidden="true"><use href={`#${s.icon}`} /></svg></span>
        <span className="svn">{String(n).padStart(2, '0')}</span>
      </div>
      <h3>{s.name}</h3>
      <p>{s.text}</p>
      <ul className="fl">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <div className="svc">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="sf">
        <span><b>Best for</b>{s.fit}</span>
        <QuoteLink service={s.name} />
      </div>
    </div>
  );
}
