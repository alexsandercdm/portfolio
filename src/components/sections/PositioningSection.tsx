import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";

type PositioningSectionProps = {
  content: LandingContent["positioning"];
};

export function PositioningSection({ content }: PositioningSectionProps) {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {content.cards.map((card) => (
          <article className="rounded-md border border-line bg-panel p-6" key={card.title}>
            <h3 className="text-xl font-semibold text-mist">{card.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
