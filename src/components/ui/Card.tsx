export default function Card({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="group rounded-2xl border border-line bg-stone/60 p-6 transition-colors duration-200 hover:border-moss/40 hover:bg-white/50">
      <h3 className="font-display text-lg text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}
