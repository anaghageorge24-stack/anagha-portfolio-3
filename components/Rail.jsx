export default function Rail({ id, title, note, children }) {
  return (
    <section id={id} className="py-10 sm:py-14">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10">
        <h2 className="font-display text-3xl tracking-wide sm:text-4xl">{title}</h2>
        {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      </div>
      <div className="rail mt-5 flex gap-4 overflow-x-auto px-5 pb-6 sm:px-10">{children}</div>
    </section>
  );
}
