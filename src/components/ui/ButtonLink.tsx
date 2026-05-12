import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "border-signal bg-signal text-ink hover:bg-mist hover:border-mist",
  secondary:
    "border-line bg-panel/80 text-mist hover:border-signal hover:text-signal",
  ghost: "border-transparent text-muted hover:text-mist hover:border-line",
};

export function ButtonLink({
  href,
  children,
  variant = "secondary",
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-sm border px-5 py-3 text-sm font-semibold transition duration-200 ${variants[variant]}`}
      href={href}
    >
      {children}
    </a>
  );
}
