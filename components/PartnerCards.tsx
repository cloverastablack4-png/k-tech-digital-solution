'use client';

import { useEffect, useState } from 'react';
import type { Partner } from '@/lib/content';

function Logo({ p, big }: { p: Partner; big?: boolean }) {
  const cls = big ? 'pgl pgb' : 'pgl';
  // eslint-disable-next-line @next/next/no-img-element
  return p.logo ? <img className={cls} src={p.logo} alt={`${p.name} logo`} loading="lazy" /> : <div className={`${cls} pgi`}>{p.name[0]}</div>;
}

export default function PartnerCards({ partners: PARTNERS }: { partners: Partner[] }) {
  const [open, setOpen] = useState<Partner | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="gc c4 pgrid">
        {PARTNERS.map((p) => (
          <div className="sv pcard" key={p.name} role="button" tabIndex={0} onClick={() => setOpen(p)} onKeyDown={(e) => e.key === 'Enter' && setOpen(p)}>
            <Logo p={p} />
            <span className="tag" style={{ alignSelf: 'center' }}>{p.kind}</span>
            <h3>{p.name}</h3>
            <p>{p.short}</p>
            <div className="sf pcf">
              {p.website ? (
                <a className="pweb" href={p.website} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Visit website ↗</a>
              ) : (
                <span className="mlink">View profile →</span>
              )}
            </div>
          </div>
        ))}
        <a className="sv pcard pnew2" href="#partner">
          <div className="pgl pgi">+</div>
          <h3>Your organization</h3>
          <p>Want to be listed here? Start a partnership with us.</p>
          <div className="sf pcf"><span className="mlink">Become a partner →</span></div>
        </a>
      </div>

      {open && (
        <div className="mo" onClick={() => setOpen(null)}>
          <div className="mb mbp" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <button className="mx" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <div className="pcov" style={open.cover ? { backgroundImage: `url(${open.cover})` } : undefined} />
            <div className="phd">
              <Logo p={open} big />
              <div>
                <span className="tag">{open.kind}</span>
                <h3 className="mit">{open.name}</h3>
              </div>
            </div>
            <p className="md">{open.about}</p>
            <div className="ma">
              {open.website && <a className="btn b1 mp" href={open.website} target="_blank" rel="noopener noreferrer">Visit Website</a>}
              <a className="btn mo2" href="#partner" onClick={() => setOpen(null)}>Partner With Us</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
