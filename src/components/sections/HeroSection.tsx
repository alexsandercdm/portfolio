import type { LandingContent } from "../../data/content";
import { ButtonLink } from "../ui/ButtonLink";
import { Pill } from "../ui/Pill";

type HeroSectionProps = {
  content: LandingContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const { hero, profile, socialLabels } = content;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 technical-grid opacity-40" />
      <div className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <Pill tone="accent">{hero.name}</Pill>
            <Pill>{hero.title}</Pill>
          </div>

          <p className="mb-5 text-sm font-semibold text-muted">
            {hero.positioning}
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] text-mist md:text-7xl">
            {hero.headline}
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-muted md:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#case-studies" variant="primary">
              {hero.ctas.caseStudies}
            </ButtonLink>
            <ButtonLink href={profile.links.resume}>{hero.ctas.resume}</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              {hero.ctas.contact}
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
            <a className="hover:text-signal" href={profile.links.linkedin}>
              {socialLabels.linkedin}
            </a>
            <a className="hover:text-signal" href={profile.links.github}>
              {socialLabels.github}
            </a>
            <a className="hover:text-signal" href={profile.links.email}>
              {socialLabels.email}
            </a>
          </div>
        </div>

        <aside className="relative">
          <div className="rounded-md border border-line bg-panel/85 p-5 shadow-panel backdrop-blur md:p-7">
            <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
                {hero.panelTitle}
              </p>
              <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_24px_rgba(155,216,176,0.7)]" />
            </div>

            <div className="grid gap-3">
              {hero.keywords.map((keyword) => (
                <div
                  className="flex items-center justify-between rounded-sm border border-line bg-ink/45 px-4 py-3 transition hover:border-signal/50"
                  key={keyword}
                >
                  <span className="text-sm font-semibold text-mist">
                    {keyword}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {hero.activeLabel}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
              {hero.proofPoints.slice(0, 4).map((point) => (
                <div className="rounded-sm bg-ink/35 p-4" key={point}>
                  <p className="text-sm leading-6 text-muted">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
