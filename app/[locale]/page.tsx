import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import messagesEn from "../../messages/en.json";
import messagesEs from "../../messages/es.json";
import messagesDe from "../../messages/de.json";

import TechsSection from "@/components/TechsSection";
import EducationSection from "@/components/EducationSection";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import CollapsibleText from "@/components/CollapsibleText";
import { getAnchor } from "@/lib/paths";

import { generateMetadata as headMetadata } from "./head";

const messagesMap = {
  en: messagesEn,
  es: messagesEs,
  de: messagesDe
};

export async function generateMetadata() {
  const locale = await getLocale();
  return await headMetadata({ params: { locale } });
}

export default async function HomePage() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);
  const language = locale === "es" || locale === "de" ? locale : "en";
  const { pageInline, homeContent, techsSection, educationSection } = messagesMap[language];
  const { title, tagline, buttonLabel, buttonText } = pageInline;
  const sentences = new Intl.Segmenter(language, { granularity: "sentence" });
  const firstSentence = (text: string) => sentences.segment(text).containing(0)?.segment.trimEnd() ?? text;
  const featuredProjects = [
    {
      id: "family-shopper",
      name: t("section2.projects.shoppingListApp.name"),
      href: getAnchor({ t, locale: language, key: "independent", project: "family-shopper" }),
      description: homeContent.projects.familyShopper,
      icon: "/images/shopping-basket.svg"
    },
    {
      id: "projectodo",
      name: t("section2.projects.projectodo.name"),
      href: getAnchor({ t, locale: language, key: "independent", project: "projectodo" }),
      description: homeContent.projects.projectodo,
      icon: "/images/projectodo.svg"
    },
    {
      id: "portfolio",
      name: "jaime-hyland.com",
      href: getAnchor({ t, locale: language, key: "independent", project: "portfolio" }),
      description: homeContent.projects.portfolio,
      icon: "/images/bee-favicon.svg"
    }
  ];

  return (
    <main className="px-6 py-10 max-w-6xl mx-auto">
      <section className="mb-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <img src="/images/small_photo.jpg" alt="Jaime Hyland" className="w-48 h-48 shrink-0 rounded-full lg:size-36" />
        <div className="flex-1 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-xl font-bold text-gray-700 mb-2">{tagline}</p>
          <CollapsibleText
            textId="home-introduction-text"
            text={homeContent.introduction}
            teaser={firstSentence(homeContent.introduction)}
            className="text-lg text-gray-600"
            {...homeContent.introductionControls}
          />
        </div>
      </section>

      <div className="mb-16 grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-10 lg:col-start-1 lg:row-start-1">
          <CollapsibleSection id="home-projects-heading" title={homeContent.projects.heading} subtext={homeContent.projects.subtitle} headingClassName="text-2xl font-semibold" defaultOpenOnDesktop>
            <ul className="space-y-3">
              {featuredProjects.map((project) => (
                <li key={project.id} className="rounded-xl border border-gray-300 p-4">
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    {project.icon && <Image src={project.icon} alt="" width={24} height={24} />}
                    <a href={project.href} className="underline hover:text-blue-700">{project.name}</a>
                  </h3>
                  <CollapsibleText
                    textId={`home-project-${project.id}-text`}
                    text={project.description}
                    teaser={firstSentence(project.description)}
                    className="mt-1 text-gray-700"
                    {...homeContent.introductionControls}
                  />
                </li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title={homeContent.aboutMe} subtext={homeContent.aboutMeSubtitle} headingClassName="text-2xl font-semibold" defaultOpenOnDesktop>
            <section>
            <h3 className="text-xl font-semibold mb-4">{homeContent.aiApproach.heading}</h3>
            <CollapsibleText
              textId="home-ai-approach-text"
              teaserEllipsis
              text={homeContent.aiApproach.description}
              teaser={firstSentence(homeContent.aiApproach.description)}
              className="text-lg text-gray-700"
              {...homeContent.introductionControls}
            />
            </section>

            <section>
            <h3 className="text-xl font-semibold mb-4 mt-10">{homeContent.careerPath.heading}</h3>
            <CollapsibleText
              textId="home-career-path-text"
              teaserEllipsis
              text={homeContent.careerPath.description}
              teaser={firstSentence(homeContent.careerPath.description)}
              className="text-lg text-gray-700"
              {...homeContent.introductionControls}
            />
            </section>
            <section>
              <h3 className="text-xl font-semibold mb-4 mt-10">{homeContent.futureDirection.heading}</h3>
              <CollapsibleText
                textId="home-future-direction-text"
                teaserEllipsis
                text={homeContent.futureDirection.description}
                teaser={firstSentence(homeContent.futureDirection.description)}
                className="text-lg text-gray-700"
                {...homeContent.introductionControls}
              />
            </section>
          </CollapsibleSection>
        </div>

        <aside className="mt-10 space-y-4 lg:col-start-2 lg:row-start-1 lg:mt-0">
          <CollapsibleSection title={homeContent.techStack} subtext={techsSection.heading} defaultOpen={false} framed>
            <TechsSection locale={language} />
          </CollapsibleSection>
          <CollapsibleSection title={homeContent.training} subtext={educationSection.heading} defaultOpen={false} framed>
            <EducationSection />
          </CollapsibleSection>
        </aside>
      </div>

      {/* CTA */}
      <section className="text-center">
        <p className="text-lg text-gray-700 mb-4">{buttonLabel}</p>
        <a
          href={`/${locale}/contact`}
          className="inline-block px-6 py-3 bg-slate-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          {buttonText}
        </a>
      </section>
    </main>
  );
}
