import type { LandingContent } from "../../data/content";
import { SectionHeader } from "../ui/SectionHeader";
import { Pill } from "../ui/Pill";

type WritingSectionProps = {
  content: LandingContent["writing"];
};

export function WritingSection({ content }: WritingSectionProps) {
  return (
    <section className="section-shell border-y border-line bg-graphite/45">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {content.articles.map((article) => (
          <article className="rounded-md border border-line bg-ink/45 p-6" key={article.title}>
            <div className="mb-5 flex flex-wrap gap-2">
              <Pill>{article.tag}</Pill>
              <Pill tone="accent">{article.status}</Pill>
            </div>
            <h3 className="text-lg font-semibold leading-7 text-mist">{article.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{article.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
