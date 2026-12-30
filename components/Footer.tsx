import Link from 'next/link';
import { NAV } from '@/lib/content';
import { getSettings, telLink, DEFAULT_SETTINGS, type Settings } from '@/lib/data';

export function FooterView({ s }: { s: Settings }) {
  return (
    <div className="ft">
      <div className="w">
        <div className="fg">
          <div>
            <h4>K-Tech Digital Solution</h4>
            <p style={{ margin: 0, maxWidth: 300 }}>Software house, institutes and collaborations, based in Lahore, Pakistan.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <div className="ql">
              {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <Link href="/chatbot-development-pakistan">AI Chatbots</Link>
            <Link href="/ai-automation-services-lahore">AI Automation</Link>
            <Link href="/erp-pos-software-pakistan">POS, ERP &amp; CRM</Link>
            <Link href="/services">Web Development</Link>
            <Link href="/ai-automation-course-lahore">AI Automation Course</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={telLink(s)}>Phone: {s.phone}</a>
            {s.email ? <a href={`mailto:${s.email}`}>{s.email}</a> : null}
            <span>{s.city_line}</span>
            <a href="/portal" rel="nofollow">Staff Login</a>
          </div>
        </div>
        <div className="cp">© 2026 K-Tech Digital Solution. All rights reserved.</div>
      </div>
    </div>
  );
}

export default async function Footer() {
  return <FooterView s={await getSettings()} />;
}
