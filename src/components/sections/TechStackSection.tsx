import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";

type TechStackSectionProps = {
  content: LandingContent["techStack"];
};

export function TechStackSection({ content }: TechStackSectionProps) {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {content.groups.map((group) => (
          <article className="border-t border-line pt-5" key={group.group}>
            <h3 className="text-base font-semibold text-mist">{group.group}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">
              {group.items.join(" / ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
