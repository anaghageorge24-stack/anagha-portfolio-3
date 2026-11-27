import Rail from './Rail';
import { skills } from '@/data/content';

export default function Skills() {
  return (
    <Rail id="skills" title="Genres" note="Skills, grouped by lab area.">
      {skills.map((s) => (
        <article key={s.group} className="h-72 w-72 shrink-0 rounded-md border border-line bg-surface p-5 transition-transform duration-300 hover:scale-[1.03]">
          <h3 className="font-display text-2xl tracking-wide text-accent">{s.group}</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-ink/90">
            {s.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </article>
      ))}
    </Rail>
  );
}
