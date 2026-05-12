import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";

type CareerTimelineProps = {
  content: LandingContent["career"];
};

export function CareerTimeline({ content }: CareerTimelineProps) {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="mt-12 grid gap-4">
        {content.timeline.map((item, index) => (
          <article
            className="grid gap-5 rounded-md border border-line bg-panel/70 p-6 md:grid-cols-[220px_1fr]"
            key={item.period}
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                0{index + 1}
              </span>
              <p className="mt-3 text-sm font-semibold text-signal">{item.period}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-mist">{item.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.items.map((detail) => (
                  <span className="rounded-sm border border-line px-3 py-1.5 text-sm text-muted" key={detail}>
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
