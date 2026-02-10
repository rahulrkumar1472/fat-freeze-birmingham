type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-8 text-slate-700">{intro}</p> : null}
    </div>
  );
}
