'use client';

export default function Chips({ options, value, onToggle, single }: { options: readonly string[]; value: string[]; onToggle: (v: string) => void; single?: boolean }) {
  return (
    <div className="chips" role={single ? 'radiogroup' : 'group'}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button type="button" key={o} className={on ? 'chip on' : 'chip'} aria-pressed={on} onClick={() => onToggle(o)}>
            {o}
          </button>
        );
      })}
    </div>
  );
}
