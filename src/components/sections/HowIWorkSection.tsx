import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";

type HowIWorkSectionProps = {
  content: LandingContent["howIWork"];
};

export function HowIWorkSection({ content }: HowIWorkSectionProps) {
  return (
    <section className="section-shell border-y border-line bg-panel/35">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-5">
        {content.steps.map((step, index) => (
          <article className="rounded-md border border-line bg-ink/45 p-5" key={step.title}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              0{index + 1}
            </span>
            <h3 className="mt-5 text-lg font-semibold leading-6 text-mist">
              {step.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
