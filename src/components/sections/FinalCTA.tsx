import type { LandingContent } from "../../data/content";
import { ButtonLink } from "../ui/ButtonLink";

type FinalCTAProps = {
  content: LandingContent;
};

export function FinalCTA({ content }: FinalCTAProps) {
  const { finalCta, profile } = content;

  return (
    <section className="section-shell" id="contact">
      <div className="rounded-md border border-signal/30 bg-[linear-gradient(135deg,rgba(155,216,176,0.14),rgba(21,25,22,0.9)_38%,rgba(6,8,7,1))] p-7 md:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-brass">
          {finalCta.eyebrow}
        </p>
        <h2 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight text-mist md:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted md:text-lg">
          {finalCta.description}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={profile.links.email} variant="primary">
            {finalCta.ctas.contact}
          </ButtonLink>
          <ButtonLink href={profile.links.resume}>{finalCta.ctas.resume}</ButtonLink>
          <ButtonLink href={profile.links.linkedin}>{finalCta.ctas.linkedin}</ButtonLink>
          <ButtonLink href={profile.links.github}>{finalCta.ctas.github}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
