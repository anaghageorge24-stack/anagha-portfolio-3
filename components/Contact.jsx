import { profile } from '@/data/content';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 text-center sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-display text-5xl tracking-wide sm:text-7xl">READY FOR THE NEXT EPISODE?</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink/90">
          I am looking for a QC Analyst, Laboratory Analyst or Quality Assurance role. {profile.availability}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="rounded bg-ink px-6 py-3 font-medium text-paper transition-opacity hover:opacity-85">Email me</a>
          <a href={profile.linkedin} className="rounded bg-white/15 px-6 py-3 font-medium transition-colors hover:bg-white/25">LinkedIn</a>
          <a href={profile.cv} download className="rounded bg-white/15 px-6 py-3 font-medium transition-colors hover:bg-white/25">Download CV</a>
        </div>
        <p className="mt-8 text-sm text-muted">{profile.email} · {profile.phone} · {profile.location}</p>
        <p className="mt-10 text-xs text-muted">&copy; {new Date().getFullYear()} {profile.name}. Streaming-inspired design; not affiliated with any streaming service.</p>
      </div>
    </section>
  );
}
