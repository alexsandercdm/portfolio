import { useEffect, useMemo, useState } from "react";
import { CareerTimeline } from "./components/sections/CareerTimeline";
import { CaseStudiesSection } from "./components/sections/CaseStudiesSection";
import { ExpertiseSection } from "./components/sections/ExpertiseSection";
import { FinalCTA } from "./components/sections/FinalCTA";
import { Footer } from "./components/sections/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { HowIWorkSection } from "./components/sections/HowIWorkSection";
import { PositioningSection } from "./components/sections/PositioningSection";
import { TechStackSection } from "./components/sections/TechStackSection";
import { WritingSection } from "./components/sections/WritingSection";
import { LanguageSwitcher } from "./components/ui/LanguageSwitcher";
import { content, type Language } from "./data/content";

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const storedLanguage = window.localStorage.getItem("language");
    return storedLanguage === "en" ? "en" : "pt";
  });

  const copy = useMemo(() => content[language], [language]);

  useEffect(() => {
    window.localStorage.setItem("language", language);
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = copy.seo.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy.seo.description);
  }, [copy.seo.description, copy.seo.title, language]);

  return (
    <main>
      <LanguageSwitcher language={language} onChange={setLanguage} />
      <HeroSection content={copy} />
      <PositioningSection content={copy.positioning} />
      <ExpertiseSection content={copy.expertise} />
      <CaseStudiesSection content={copy.caseStudies} />
      <HowIWorkSection content={copy.howIWork} />
      <TechStackSection content={copy.techStack} />
      <WritingSection content={copy.writing} />
      <CareerTimeline content={copy.career} />
      <FinalCTA content={copy} />
      <Footer content={copy} />
    </main>
  );
}

export default App;
