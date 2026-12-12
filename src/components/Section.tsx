type Props = {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
};

/** Two-column section: a sticky heading on the left, content on the right. */
export function Section({ id, title, note, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-[1240px] px-5 sm:px-8">
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-rule py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2 id={`${id}-title`} className="type-heading text-[clamp(1.9rem,3.2vw,2.45rem)] font-semibold">
              {title}
            </h2>
            {note && <p className="mt-3 max-w-[30ch] text-stone">{note}</p>}
          </div>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}
