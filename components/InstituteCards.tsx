'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Institute } from '@/lib/content';

const q = (i: Institute) => encodeURIComponent(i.mapQuery || `${i.address || `${i.name} ${i.area}`} Lahore`);
const mapLink = (i: Institute) => `https://www.google.com/maps/search/?api=1&query=${q(i)}`;
const mapEmbed = (i: Institute) => `https://www.google.com/maps?q=${q(i)}&output=embed`;

export default function InstituteCards({ institutes: INSTITUTES, groupCount }: { institutes: Institute[]; groupCount: number }) {
  const COURSE_GROUPS = { length: groupCount };
  const [open, setOpen] = useState<Institute | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="gc c2">
        {INSTITUTES.map((i) => (
          <div className="sv" key={i.name} role="button" tabIndex={0} onClick={() => setOpen(i)} onKeyDown={(e) => e.key === 'Enter' && setOpen(i)}>
            <div className="ib ibl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.logo} alt={`${i.name} logo`} width={122} height={122} loading="lazy" />
            </div>
            <span className="tag" style={{ alignSelf: 'flex-start' }}>{i.area}, Lahore</span>
            <h3 style={{ marginTop: 10 }}>{i.name}</h3>
            <p>Skills training in {i.area}, Lahore, taught through real projects.</p>
            <ul className="fl">
              <li>All {COURSE_GROUPS.length} course domains</li>
              <li>Classes, labs and a 1-month internship</li>
              <li>Admission and next batch shared on enquiry</li>
            </ul>
            <div className="sf">
              <a href={mapLink(i)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>View on map ↗</a>
              <span className="mlink">View details →</span>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="mo" onClick={() => setOpen(null)}>
          <div className="mb mbi" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <button className="mx" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <div className="mpic">
              {open.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="ph1" src={open.photo} alt={`${open.name} campus`} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="lg1" src={open.logo} alt={`${open.name} logo`} />
              )}
            </div>
            <span className="tag" style={{ alignSelf: 'flex-start' }}>{open.area}, Lahore</span>
            <h3 className="mit">{open.name}</h3>
            <div className="mf">
              <div><b>Location</b>{open.address ? `${open.address}, Lahore` : `${open.area}, Lahore`}</div>
              <div><b>Coordinator</b>{open.coordinator || 'Shared on enquiry'}{open.coordinatorPhone && <><br /><a href={`tel:${open.coordinatorPhone.replace(/\s/g, '')}`}>{open.coordinatorPhone}</a></>}</div>
              <div><b>Courses</b>All {COURSE_GROUPS.length} domains</div>
              <div><b>Internship</b>1 month on real projects</div>
            </div>
            <div className="mmap">
              <iframe title={`Map of ${open.name}`} src={mapEmbed(open)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="ma">
              <Link className="btn b1 mp" href="/trainings#apply" onClick={() => setOpen(null)}>Apply Here</Link>
              <a className="btn mo2" href={mapLink(open)} target="_blank" rel="noopener noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
