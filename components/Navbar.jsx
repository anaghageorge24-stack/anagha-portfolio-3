import { profile } from '@/data/content';

const links = [['Projects', '#projects'], ['Experience', '#experience'], ['Skills', '#skills'], ['Contact', '#contact']];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-black/90 to-transparent">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-4 sm:px-10">
        <div className="flex items-center gap-10">
          <a href="#top" className="font-display text-3xl tracking-widest text-accent">ANAGHA</a>
          <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
            {links.map(([l, h]) => (
              <a key={h} href={h} className="text-ink/80 transition-colors hover:text-ink">{l}</a>
            ))}
          </nav>
        </div>
        <a href={profile.cv} download className="rounded bg-ink px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85">
          Download CV
        </a>
      </div>
    </header>
  );
}
