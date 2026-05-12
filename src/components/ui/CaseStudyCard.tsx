import type { LandingContent } from "../../data/content";
import { Pill } from "./Pill";

type CaseStudyCardProps = {
  caseStudy: LandingContent["caseStudies"]["items"][number];
  index: number;
  labels: LandingContent["caseStudies"]["labels"];
};

export function CaseStudyCard({ caseStudy, index, labels }: CaseStudyCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-md border border-line bg-panel/80 p-6 shadow-panel transition duration-300 hover:-translate-y-1 hover:border-signal/50 md:p-8">
      <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-line/70 bg-[linear-gradient(135deg,rgba(155,216,176,0.12),transparent_60%)]" />
      <div className="relative">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-brass">
            {labels.case} {String(index + 1).padStart(2, "0")}
          </span>
          <a
            href="#contact"
            className="text-sm font-semibold text-muted transition hover:text-signal"
          >
            {labels.read}
          </a>
        </div>

        <h3 className="max-w-3xl text-2xl font-semibold leading-tight text-mist md:text-3xl">
          {caseStudy.title}
        </h3>
        <p className="mt-3 max-w-2xl text-base leading-7 text-signal">
          {caseStudy.subtitle}
        </p>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {labels.context}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted md:text-base">
              {caseStudy.context}
            </p>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {labels.demonstrates}
            </p>
            <p className="mt-3 text-sm leading-7 text-mist/90 md:text-base">
              {caseStudy.demonstrates}
            </p>
          </div>

          <div className="rounded-sm border border-line bg-ink/35 p-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {labels.highlights}
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-muted">
              {caseStudy.highlights.map((highlight) => (
                <li className="flex gap-3" key={highlight}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {caseStudy.tags.map((tag) => (
            <Pill key={tag}>{tag}</Pill>
          ))}
        </div>
      </div>
    </article>
  );
}
