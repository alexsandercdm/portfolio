import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";

type ExpertiseSectionProps = {
  content: LandingContent["expertise"];
};

export function ExpertiseSection({ content }: ExpertiseSectionProps) {
  return (
    <section className="section-shell border-y border-line bg-graphite/45">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {content.areas.map((area) => (
          <article
            className="rounded-md border border-line bg-ink/40 p-6 transition hover:border-signal/40"
            key={area.title}
          >
            <h3 className="text-lg font-semibold text-mist">{area.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {area.items.map((item) => (
                <span
                  className="rounded-sm border border-line px-3 py-1.5 text-sm text-muted"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
