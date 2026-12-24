import JsonLd from '@/components/JsonLd';
import { Head, Section } from '@/components/Ui';
import type { Faq } from '@/lib/faqs';

// Renders a visible FAQ and the matching FAQPage schema from the same data,
// so the markup always mirrors what visitors can read (Google's requirement).
export default function FaqSection({ faqs, title = 'Frequently Asked Questions', lead }: { faqs: Faq[]; title?: string; lead?: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <Section id="faq">
      <JsonLd data={schema} />
      <Head label="FAQ" title={title} lead={lead} />
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
