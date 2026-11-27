import Chromatogram from './Chromatogram';
import TalkingAvatar from './TalkingAvatar';
import { profile, glance } from '@/data/content';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pb-20">
      <div className="absolute inset-x-0 bottom-0 h-40 opacity-30"><Chromatogram /></div>

      <div className="relative mx-auto grid w-full max-w-[90rem] items-end gap-10 px-5 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="rise order-2 max-w-2xl lg:order-1">
          <p className="text-xs tracking-[0.35em] text-accent">A PHARMACEUTICAL SCIENCE SERIES</p>
          <h1 className="mt-3 font-display text-[5.5rem] leading-[0.9] tracking-wide sm:text-[9rem]">ANAGHA</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/90">
            <span className="font-medium text-accent">Open to roles</span>
            <span>2025</span>
            <span className="rounded border border-ink/40 px-1.5 text-xs">MPharmSci</span>
            <span>HPLC</span>
            <span>ICH validation</span>
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/90">{profile.headline} {profile.positioning}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="rounded bg-ink px-6 py-3 font-medium text-paper transition-opacity hover:opacity-85">▶ Watch the thesis</a>
            <a href="#contact" className="rounded bg-white/20 px-6 py-3 font-medium backdrop-blur transition-colors hover:bg-white/30">Hire me</a>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:pl-56">
          <TalkingAvatar />
        </div>
      </div>

      <div className="relative mx-auto mt-12 max-w-[90rem] px-5 sm:px-10">
        <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6 lg:grid-cols-4" aria-label={glance.label}>
          {glance.items.map((g) => (
            <div key={g.label}>
              <dt className="font-display text-3xl tracking-wide sm:text-4xl">{g.value}</dt>
              <dd className="mt-1 text-xs text-muted sm:text-sm">{g.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
