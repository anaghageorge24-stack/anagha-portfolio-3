import { about } from '@/data/content';

export default function Details() {
  return (
    <section className="border-t border-line py-14">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="font-display text-3xl tracking-wide sm:text-4xl">Synopsis</h2>
          <div className="mt-4 max-w-prose space-y-4 text-lg leading-relaxed text-ink/90">
            {about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>
        <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/anagha.jpg" alt="Anagha George" className="mb-6 h-72 w-56 rounded-md object-cover object-top" />
        <dl className="h-fit divide-y divide-line text-sm">
          {about.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
              <dt className="text-muted">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        </div>
      </div>
    </section>
  );
}
