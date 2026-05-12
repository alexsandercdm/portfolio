import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
  tone?: "default" | "accent";
};

export function Pill({ children, tone = "default" }: PillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
        tone === "accent"
          ? "border-signal/40 bg-signal/10 text-signal"
          : "border-line bg-graphite text-muted"
      }`}
    >
      {children}
    </span>
  );
}
