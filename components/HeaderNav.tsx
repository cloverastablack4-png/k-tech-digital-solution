'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NAV, WHATSAPP } from '@/lib/content';

export default function HeaderNav({ wa = WHATSAPP }: { wa?: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <nav aria-label="Main">
      <div className="w nb">
        <Link href="/" className="lg" onClick={() => setOpen(false)}>
          <Image src="/logo-96.png" alt="K-Tech Digital Solution logo" width={34} height={34} priority style={{ borderRadius: '50%' }} />
          K-Tech
        </Link>
        <button id="mt" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? '✕' : '☰'}
        </button>
        <div className={open ? 'nl o' : 'nl'}>
          {NAV.map((n) => {
            const on = n.href === '/' ? path === '/' : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={on ? 'on' : undefined} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            );
          })}
          <a className="btn b1" href={wa} target="_blank" rel="noopener noreferrer">Book Free Audit</a>
        </div>
      </div>
    </nav>
  );
}
