'use client';

import { useEffect, useRef, useState } from 'react';
import Rail from './Rail';
import { featured, coursework } from '@/data/content';

const palettes = [
  ['#0e7490', '#4c1d95'],
  ['#155e75', '#1e293b'],
  ['#5b21b6', '#0f172a'],
  ['#0f766e', '#1e1b4b'],
  ['#1d4ed8', '#312e81'],
];

const items = [
  {
    title: featured.name,
    tag: 'Featured · Thesis',
    meta: featured.type,
    sections: [
      ['Problem', featured.problem],
      ['Approach', featured.approach],
      ['My contribution', featured.contribution],
      ['Outcome', featured.outcome],
    ],
    tools: featured.tools,
  },
  ...coursework.map((c) => ({
    title: c.name,
    tag: 'Coursework',
    meta: c.summary,
    sections: [['What I did', c.details]],
    tools: c.tools,
  })),
];

export default function Projects() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const d = ref.current;
    if (open !== null && d && !d.open) d.showModal();
  }, [open]);

  const item = open !== null ? items[open] : null;

  return (
    <>
      <Rail id="projects" title="Originals" note="Projects. Click a poster for the full story.">
        {items.map((p, i) => {
          const [a, b] = palettes[i % palettes.length];
          return (
            <button
              key={p.title}
              type="button"
              onClick={() => setOpen(i)}
              style={{ backgroundImage: `linear-gradient(160deg, ${a}, ${b})` }}
              className={`relative flex shrink-0 flex-col justify-between overflow-hidden rounded-md p-5 text-left transition-transform duration-300 hover:scale-[1.04] ${i === 0 ? 'h-96 w-72 sm:w-80' : 'h-96 w-60 sm:w-64'}`}
            >
              <span className="text-xs tracking-widest text-white/80">{p.tag.toUpperCase()}</span>
              <span>
                <span className="block font-display text-4xl leading-none tracking-wide text-white">{p.title}</span>
                <span className="mt-3 block text-sm text-white/80">{p.meta}</span>
              </span>
            </button>
          );
        })}
      </Rail>

      <dialog
        ref={ref}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto w-[92vw] max-w-2xl rounded-xl border border-line bg-surface p-0 text-ink"
      >
        {item && (
          <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs tracking-widest text-accent">{item.tag.toUpperCase()}</p>
                <h3 className="mt-1 font-display text-4xl tracking-wide">{item.title}</h3>
              </div>
              <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="rounded-full border border-line px-3 py-1 text-xl leading-none hover:border-accent">×</button>
            </div>
            <dl className="mt-6 space-y-5">
              {item.sections.map(([label, body]) => (
                <div key={label}>
                  <dt className="text-sm font-medium text-muted">{label}</dt>
                  <dd className="mt-1 leading-relaxed">
                    {Array.isArray(body) ? (
                      <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">{body.map((b) => <li key={b}>{b}</li>)}</ul>
                    ) : body}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {item.tools.map((t) => <li key={t} className="rounded border border-line px-2 py-0.5 text-xs text-muted">{t}</li>)}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}
