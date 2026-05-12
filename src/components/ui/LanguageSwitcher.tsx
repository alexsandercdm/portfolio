import { languageLabels, type Language } from "../../data/content";

type LanguageSwitcherProps = {
  language: Language;
  onChange: (language: Language) => void;
};

const languages: Language[] = ["en", "pt"];

export function LanguageSwitcher({
  language,
  onChange,
}: LanguageSwitcherProps) {
  return (
    <div className="fixed right-4 top-4 z-50 rounded-sm border border-line bg-ink/80 p-1 shadow-panel backdrop-blur md:right-8 md:top-8">
      <div className="flex gap-1" aria-label="Language selector">
        {languages.map((item) => (
          <button
            aria-pressed={language === item}
            className={`min-h-9 rounded-sm px-3 font-mono text-xs font-semibold transition ${
              language === item
                ? "bg-signal text-ink"
                : "text-muted hover:bg-panel hover:text-mist"
            }`}
            key={item}
            onClick={() => onChange(item)}
            type="button"
          >
            {languageLabels[item]}
          </button>
        ))}
      </div>
    </div>
  );
}
