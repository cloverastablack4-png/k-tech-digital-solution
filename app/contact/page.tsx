import Header from '@/components/Header';
import HeroPreload from '@/components/HeroPreload';
import JsonLd from '@/components/JsonLd';
import { SITE, ORG_ID, abs, breadcrumb, webPage } from '@/lib/seo';
import Footer from '@/components/Footer';
import ContactEnquiry from '@/components/ContactEnquiry';
import { getSettings, waLink, telLink, mapLink } from '@/lib/data';

export const revalidate = 60;

export default async function ContactPage() {
  const s = await getSettings();
  const WHATSAPP = waLink(s);
  const ADDRESS = s.address;
  const MAP = mapLink(s);
  const SCHEMA = [webPage('ContactPage', '/contact', 'Contact K-Tech Digital Solution', 'Phone, WhatsApp, address and enquiry form.'), breadcrumb([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])];
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Header />
      <HeroPreload name="contact-hero" />
      <section className="hero3 ab cx" role="img" aria-label="Phone, headset and laptop showing a map pin">
        <div className="w">
          <div className="hin">
            <h1>Tell us what you <span>need.</span></h1>
            <p>Share a few details and our team will get back to you. No obligation, just a clear next step for your business, your course or your partnership.</p>
            <a className="btn b1" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <a className="btn b2" href="#message">Send a Message</a>
          </div>
        </div>
      </section>

      <section id="message">
        <div className="w">
          <div className="cpg">
            <div className="cpi">
              <h2>Talk to Us Directly</h2>
              <a className="cpc" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <span className="ic"><svg aria-hidden="true"><use href="#chat" /></svg></span>
                <div><b>WhatsApp</b><span>{s.phone}</span></div>
              </a>
              <a className="cpc" href={telLink(s)}>
                <span className="ic"><svg aria-hidden="true"><use href="#ph" /></svg></span>
                <div><b>Phone</b><span>{s.phone}</span></div>
              </a>
              <a className="cpc" href={MAP} target="_blank" rel="noopener noreferrer">
                <span className="ic"><svg aria-hidden="true"><use href="#pk" /></svg></span>
                <div><b>Office</b><span>{ADDRESS}</span></div>
              </a>
              <p className="cpn">{s.reply_note}</p>
            </div>
            <div>
              <ContactEnquiry wa={WHATSAPP} />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
