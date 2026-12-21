'use client';

import { useEffect, useState } from 'react';
import Chips from './Chips';
import type { Course } from '@/lib/trainings-content';
import type { Group } from '@/lib/data';

type Facts = { schedule: string; internship: string; format: string; where: string };

export default function CoursesGrid({ groups: allGroups, courses: COURSES, facts: COMMON_FACTS }: { groups: Group[]; courses: Course[]; facts: Facts }) {
  const COURSE_GROUPS = allGroups.map((g) => g.name);
  const GROUP_INFO = Object.fromEntries(allGroups.map((g) => [g.name, g])) as Record<string, Group>;
  const [group, setGroup] = useState<string>('All');
  const [open, setOpen] = useState<Course | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);

  const apply = (name: string) => {
    window.dispatchEvent(new CustomEvent('ktech:course', { detail: name }));
    setOpen(null);
    setTimeout(() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const groups = group === 'All' ? COURSE_GROUPS : COURSE_GROUPS.filter((g) => g === group);

  return (
    <>
      <div className="cfil">
        <Chips single options={['All', ...COURSE_GROUPS]} value={[group]} onToggle={setGroup} />
      </div>
      {groups.map((g) => (
        <div className="cgs" key={g} data-g={g} data-n={COURSES.filter((c) => c.group === g).length}>
          <div className="cgh">
            <span className="svi"><svg aria-hidden="true"><use href={`#${GROUP_INFO[g].icon}`} /></svg></span>
            <div>
              <h3>{g}</h3>
              <p>{GROUP_INFO[g].text}</p>
            </div>
          </div>
          <div className="gc cgrid">
            {COURSES.filter((c) => c.group === g).map((c) => (
              <div className="sv" key={c.name} role="button" tabIndex={0} onClick={() => setOpen(c)} onKeyDown={(e) => e.key === 'Enter' && setOpen(c)}>
                <div className="svt">
                  <span className="svi"><svg aria-hidden="true"><use href={`#${c.icon}`} /></svg></span>
                </div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <ul className="fl">{c.learn.map((l) => <li key={l}>{l}</li>)}</ul>
                <div className="svc">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="sf">
                  <span><b>Format</b>Classes, labs and internship</span>
                  <a
                    href="#apply"
                    onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent('ktech:course', { detail: c.name })); }}
                  >
                    Apply now →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {open && (
        <div className="mo" onClick={() => setOpen(null)}>
          <div className="mb" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <button className="mx" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <div className="mh">
              <span className="svi"><svg aria-hidden="true"><use href={`#${open.icon}`} /></svg></span>
              <div>
                <span className="cgp">{open.group}</span>
                <h3>{open.name}</h3>
              </div>
            </div>
            <p className="md">{open.text}</p>
            <div className="mf">
              <div><b>Duration</b>{open.duration ?? 'Confirmed with each batch'}</div>
              <div><b>Class hours</b>{open.hours ?? 'Confirmed with each batch'}</div>
              <div><b>Schedule</b>{COMMON_FACTS.schedule}</div>
              <div><b>Internship</b>{COMMON_FACTS.internship}</div>
              <div><b>Format</b>{COMMON_FACTS.format}</div>
              <div><b>Where</b>{COMMON_FACTS.where}</div>
            </div>
            <h4>What you will learn</h4>
            <ul className="fl mfl">{open.learn.map((l) => <li key={l}>{l}</li>)}</ul>
            <div className="svc">{open.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="ma">
              <button type="button" className="btn b1 mp" onClick={() => apply(open.name)}>Apply Now</button>
              {open.outline && <a className="btn mo2" href={open.outline} download target="_blank" rel="noopener noreferrer">Download Outline</a>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
