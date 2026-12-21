'use client';

export default function QuoteLink({ service }: { service: string }) {
  return (
    <a
      href="#enquiry"
      onClick={() => window.dispatchEvent(new CustomEvent('ktech:service', { detail: service }))}
    >
      Get a quote →
    </a>
  );
}
