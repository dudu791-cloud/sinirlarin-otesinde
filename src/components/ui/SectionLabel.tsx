export default function SectionLabel({
  children,
  tone = "moss",
}: {
  children: string;
  tone?: "moss" | "gold";
}) {
  const color = tone === "gold" ? "text-gold-soft" : "text-moss";
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${color}`}
    >
      <span
        aria-hidden
        className={`h-px w-6 ${tone === "gold" ? "bg-gold-soft" : "bg-moss"}`}
      />
      {children}
    </span>
  );
}
