import Rail from './Rail';
import { experience, education } from '@/data/content';

const cards = [
  ...experience.map((e) => ({ kicker: e.group, period: e.period, title: e.role, org: e.org, points: e.bullets })),
  ...education.map((e) => ({ kicker: 'Education', period: e.period, title: e.award, org: e.school, points: [] })),
];

export default function Seasons() {
  return (
    <Rail id="experience" title="Seasons" note="Research, laboratory work and education.">
      {cards.map((c, i) => (
        <article key={c.title} className="flex h-[26rem] w-80 shrink-0 flex-col rounded-md border border-line bg-surface p-6 transition-transform duration-300 hover:scale-[1.03] sm:w-96">
          <p className="text-xs tracking-widest text-accent">SEASON {i + 1} · {c.kicker.toUpperCase()}</p>
          <h3 className="mt-3 font-display text-3xl leading-none tracking-wide">{c.title}</h3>
          <p className="mt-2 text-sm text-muted">{c.org}</p>
          <p className="mt-1 text-sm">{c.period}</p>
          {c.points.length > 0 && (
            <ul className="mt-4 list-disc space-y-2 overflow-y-auto pl-5 text-sm leading-relaxed text-ink/90 marker:text-accent">
              {c.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          )}
        </article>
      ))}
    </Rail>
  );
}
