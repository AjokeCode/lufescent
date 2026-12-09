export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-espresso/70">{text}</p>}
    </div>
  );
}