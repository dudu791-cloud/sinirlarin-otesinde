const paths: Record<"seed" | "branch" | "canopy", string> = {
  seed: "M100 4 C 96 40, 104 70, 92 100 C 84 122, 60 130, 44 150",
  branch:
    "M100 4 C 96 40, 104 70, 92 100 C 84 122, 60 130, 44 150 M92 100 C 104 112, 128 118, 148 138 M96 60 C 76 66, 60 60, 48 44",
  canopy:
    "M100 150 C 96 114, 104 84, 92 54 C 84 32, 60 24, 44 4 M92 54 C 104 42, 128 36, 148 16 M96 94 C 76 88, 60 94, 48 110 M100 150 L100 176",
};

export default function RootLine({
  variant,
  tone = "moss",
  className = "",
}: {
  variant: "seed" | "branch" | "canopy";
  tone?: "moss" | "gold";
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 180"
      className={`animate-rise ${tone === "gold" ? "text-gold-soft" : "text-moss"} ${className}`}
      fill="none"
    >
      <path
        d={paths[variant]}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity={0.55}
      />
    </svg>
  );
}
