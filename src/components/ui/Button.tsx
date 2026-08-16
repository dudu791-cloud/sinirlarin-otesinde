import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200";

const variants = {
  primary: `${base} bg-moss text-stone hover:bg-moss-deep`,
  secondary: `${base} border border-ink/20 text-ink hover:border-ink/40`,
  onDark: `${base} bg-gold-soft text-ink hover:bg-gold`,
} as const;

export default function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  const className = variants[variant];

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
