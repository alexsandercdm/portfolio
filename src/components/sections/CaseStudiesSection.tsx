import type { LandingContent } from "../../data/content";
import { CaseStudyCard } from "../ui/CaseStudyCard";
import { SectionHeader } from "../ui/SectionHeader";

type CaseStudiesSectionProps = {
  content: LandingContent["caseStudies"];
};

export function CaseStudiesSection({ content }: CaseStudiesSectionProps) {
  return (
    <section className="section-shell" id="case-studies">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
        />
        <p className="text-base leading-8 text-muted">
          {content.description}
        </p>
      </div>

      <div className="mt-12 grid gap-6">
        {content.items.map((caseStudy, index) => (
          <CaseStudyCard
            caseStudy={caseStudy}
            index={index}
            key={caseStudy.title}
            labels={content.labels}
          />
        ))}
      </div>
    </section>
  );
}
