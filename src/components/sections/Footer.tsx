import type { LandingContent } from "../../data/content";

type FooterProps = {
  content: LandingContent;
};

export function Footer({ content }: FooterProps) {
  const { footer, profile, socialLabels } = content;

  return (
    <footer className="border-t border-line px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{footer.text}</p>
        <div className="flex gap-5">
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
    </footer>
  );
}
