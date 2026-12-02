"use client";

import { useEffect, useState } from "react";
import { Award, Code2, GraduationCap, Trophy } from "lucide-react";
import { ProjLink } from "../../../components/ProjLink";
import { BadgeDisplay } from "../../../components/BadgeDisplay";
import { CollapsibleSection } from "../../../components/CollapsibleSection";
import { useTranslations } from "next-intl";
import { CollapsibleItem } from "@/components/CollapsibleItem";
import { ProjectIcon } from "@/components/ProjectIcon";

// Maps the "project" query param (shared with the homepage's featured-project
// links) to the matching CollapsibleItem in the "independent projects" section.
const INDEPENDENT_PROJECT_ITEM_KEYS: Record<string, string> = {
  "family-shopper": "shoppingListApp",
  "projectodo": "projectodo",
  "portfolio": "portfolio"
};

// Toggle for the top-level section edging style. true = the subtle framed
// border used for CollapsibleSections on the homepage (no grey bar, no top
// border line). false = the previous plain top border-line treatment.
// Flip this to compare the two appearances or revert.
const USE_FRAMED_SECTIONS = true;

// Toggle for the pale grey section-header background, independent of the
// edging above, so the two can be compared/disabled separately.
// true = subtle bg-gray-100 tint. false = no background tint.
const USE_PALE_HEADER_BACKGROUND = true;

const sectionEdgingProps = {
  framed: USE_FRAMED_SECTIONS,
  backgroundClassName: USE_PALE_HEADER_BACKGROUND ? "bg-gray-100" : "bg-transparent"
};

// Extra breathing room below each section while it's expanded, collapsing
// to nothing once it's closed again. Driven purely by CSS (:has()) against
// the section's own toggle button, so no state needs to be lifted out of
// CollapsibleSection.
const sectionSpacingWrapperClassName = "[&:has(button[aria-expanded=true])]:mb-6";

export default function ProjectsPage() {
  const t = useTranslations();
  const title = t("title");

  const items = t.raw("section2.projects.shopify-prototype.items") as string[];
  const features = t.raw("section2.projects.portfolio.features") as string[];
  const nextSteps = t.raw("section2.projects.portfolio.nextSteps") as string[];
  const problems = t.raw("section4.projects.microbus-l10n.problems") as string[];
  const solutions = t.raw("section4.projects.microbus-l10n.solutions") as string[];

  // Resolved from the "project" query param on mount, so a deep link from the
  // homepage (or a direct/refreshed URL) can open the right section + item and
  // collapse everything else. Stays null for normal visits to the page.
  const [deepLinkItemKey, setDeepLinkItemKey] = useState<string | null>(null);
  const [deepLinkResolved, setDeepLinkResolved] = useState(false);

  useEffect(() => {
    const project = new URLSearchParams(window.location.search).get("project");
    setDeepLinkItemKey(project ? INDEPENDENT_PROJECT_ITEM_KEYS[project] ?? null : null);
    setDeepLinkResolved(true);
  }, []);

  useEffect(() => {
    if (!deepLinkResolved || !deepLinkItemKey) {
      return;
    }
    const anchorId = t("portfolioAnchors.independent");
    const raf = requestAnimationFrame(() => {
      document.getElementById(anchorId)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(raf);
  }, [deepLinkResolved, deepLinkItemKey, t]);

  // When a deep link targets a specific independent project, every other
  // section collapses; otherwise sections keep their normal default (open).
  const otherSectionsOpen = !(deepLinkResolved && deepLinkItemKey);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>
      <p className="mb-6">{t("projIntro")}</p>

      <div className={sectionSpacingWrapperClassName}>
      <CollapsibleSection
        id={t("portfolioAnchors.independent")}
        title={t("section2.title")}
        icon={Code2}
        {...sectionEdgingProps}
      >
        <p className="mb-4 italic">{t("section2.description")}</p>
        <ul className="space-y-2">
          <CollapsibleItem
            key={`shoppingListApp-${deepLinkItemKey === "shoppingListApp"}`}
            title={t("section2.projects.shoppingListApp.name")}
            icon="/images/family-shopper.svg"
            defaultOpen={deepLinkItemKey === "shoppingListApp"}
          >
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.shoppingListApp.siteURL")}>
                {t("section2.projects.shoppingListApp.liveText")}
              </ProjLink>
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">{t("section2.projects.shoppingListApp.desc3")}</p>
            {Array.isArray(features) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {features.map((feature, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section2.projects.shoppingListApp.features.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.desc4", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.desc5", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.desc6", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              <strong>
                {t("section2.projects.shoppingListApp.stateOfProgressHeading")}
              </strong>
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.stateOfProgress1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.shoppingListApp.stateOfProgress2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.shoppingListApp.codebaseURL")}>
                {t("section2.projects.shoppingListApp.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem
            key={`projectodo-${deepLinkItemKey === "projectodo"}`}
            title={t("section2.projects.projectodo.name")}
            icon="/images/projectodo.svg"
            defaultOpen={deepLinkItemKey === "projectodo"}
          >
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.projectodo.siteURL")}>
                {t("section2.projects.projectodo.liveText")}
              </ProjLink>
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.projectodo.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.projectodo.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>

            {Array.isArray(features) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {features.map((feature, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section2.projects.projectodo.features.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-2">
              {t.rich("section2.projects.projectodo.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.projectodo.desc4", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.projectodo.codebaseURL")}>
                {t("section2.projects.projectodo.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem
            key={`portfolio-${deepLinkItemKey === "portfolio"}`}
            title={t("section2.projects.portfolio.name")}
            icon="/images/bee-favicon.svg"
            defaultOpen={deepLinkItemKey === "portfolio"}
          >
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.portfolio.siteURL")}>
                {t("section2.projects.portfolio.liveText")}
              </ProjLink>
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.portfolio.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.portfolio.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            {Array.isArray(features) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {features.map((feature, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section2.projects.portfolio.features.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-2">
              {t.rich("section2.projects.portfolio.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.portfolio.desc4", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            {Array.isArray(nextSteps) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {nextSteps.map((nextStep, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section2.projects.portfolio.nextSteps.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 mb-2 text-base font-semibold">
            <ProjLink href={t("section2.projects.portfolio.codebaseURL")}>
              {t("section2.projects.portfolio.codebaseText")}
            </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.wearableDeviceTest.name")}>
            <p className="mt-1.5 mb-2">
              {t.rich("section2.projects.wearableDeviceTest.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.wearableDeviceTest.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            {Array.isArray(features) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {features.map((feature, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section2.projects.wearableDeviceTest.features.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-2">
              {t.rich("section2.projects.wearableDeviceTest.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.wearableDeviceTest.codebaseURL")}>
                {t("section2.projects.wearableDeviceTest.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.djangoFlutterI18n.name")}>
            <p className="mt-1.5 mb-2">
              {t.rich("section2.projects.djangoFlutterI18n.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-2">
              {t.rich("section2.projects.djangoFlutterI18n.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.djangoFlutterI18n.codebaseURL")}>
                {t("section2.projects.djangoFlutterI18n.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.language.name")} icon="/images/language-landscapes.svg">
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.language.siteURL")}>
                {t("section2.projects.language.liveText")}
              </ProjLink>
            </p>
            <p className="mb-4">{t("section2.projects.language.desc1")}</p>
            <p>{t("section2.projects.language.desc2")}</p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.language.codebaseURL")}>
                {t("section2.projects.language.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.pdf-merger.name")}>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.pdf-merger.siteURL")}>
                {t("section2.projects.pdf-merger.liveText")}
              </ProjLink>
            </p>
            <p className="mb-4">{t("section2.projects.pdf-merger.desc1")}</p>
            <p>{t("section2.projects.pdf-merger.desc2")}</p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.pdf-merger.codebaseURL")}>
                {t("section2.projects.pdf-merger.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.shopify-prototype.name")}>
            <p className="mt-1.5 mb-4">{t("section2.projects.shopify-prototype.desc1")}</p>

            {Array.isArray(items) && (
              <ul className="list-disc list-inside mb-4">
                {items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            <p>{t("section2.projects.shopify-prototype.desc2")}</p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section2.projects.shopify-prototype.codebaseURL")}>
                {t("section2.projects.shopify-prototype.codebaseText")}
              </ProjLink>
            </p>
          </CollapsibleItem>
        </ul>
      </CollapsibleSection>
      </div>

      <div className={sectionSpacingWrapperClassName}>
      <CollapsibleSection
        key={`ciProjects-${otherSectionsOpen}`}
        id={t("portfolioAnchors.ciProjects")}
        title={t("section1.title")}
        icon={GraduationCap}
        {...sectionEdgingProps}
        defaultOpen={otherSectionsOpen}
      >
        <p className="mb-4">{t("section1.description")}</p>
        <ul className="space-y-4">
          <li>
            <span className="inline-flex items-center gap-2 align-middle">
              <ProjectIcon icon="/images/farming-futures.svg" />
              <strong>
                <ProjLink href={t("section1.projects.farming.siteURL")}>
                  {t("section1.projects.farming.name")}
                </ProjLink>
              </strong>
            </span>{" "}
            – {t("section1.projects.farming.desc")}
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section1.projects.farming.codebaseURL")}>
                {t("section1.projects.farming.codebaseText")}
              </ProjLink>
            </p>
          </li>
          <li>
            <span className="inline-flex items-center gap-2 align-middle">
              <ProjectIcon icon="/images/elacentoespanyol.svg" />
              <strong>
                <ProjLink href={t("section1.projects.acento.siteURL")}>
                  {t("section1.projects.acento.name")}
                </ProjLink>
              </strong>
            </span>{" "}
            – {t("section1.projects.acento.desc")}
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section1.projects.acento.codebaseURL")}>
                {t("section1.projects.acento.codebaseText")}
              </ProjLink>
            </p>
          </li>
          <li>
            <span className="inline-flex items-center gap-2 align-middle">
              <ProjectIcon icon="/images/witch-hazel.svg" />
              <strong>
                <ProjLink href={t("section1.projects.witch.siteURL")}>
                  {t("section1.projects.witch.name")}
                </ProjLink>
              </strong>
            </span>{" "}
            – {t("section1.projects.witch.desc")}
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section1.projects.witch.codebaseURL")}>
                {t("section1.projects.witch.codebaseText")}
              </ProjLink>
            </p>
          </li>
          <li>
            <span className="inline-flex items-center gap-2 align-middle">
              <ProjectIcon icon="/images/family-shopper.svg" />
              <strong>
                <ProjLink href={t("section1.projects.family.siteURL")}>
                  {t("section1.projects.family.name")}
                </ProjLink>
              </strong>
            </span>{" "}
            – {t("section1.projects.family.desc")}
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section1.projects.family.codebaseURL")}>
                {t("section1.projects.family.codebaseText")}
              </ProjLink>
            </p>
          </li>
          <li>
            <span className="inline-flex items-center gap-2 align-middle">
              <ProjectIcon icon="/images/mellifera.svg"  />
              <strong>
                <ProjLink href={t("section1.projects.mellifera.siteURL")}>
                  {t("section1.projects.mellifera.name")}
                </ProjLink>
              </strong>
            </span>
            <p>{t("section1.projects.mellifera.desc")}</p>
            <p className="mt-2 mb-2 text-base font-semibold">
              <ProjLink href={t("section1.projects.mellifera.codebaseURL")}>
                {t("section1.projects.mellifera.codebaseText")}
              </ProjLink>
            </p>
          </li>
        </ul>
      </CollapsibleSection>
      </div>

      <div className={sectionSpacingWrapperClassName}>
      <CollapsibleSection
        key={`hackathons-${otherSectionsOpen}`}
        id={t("portfolioAnchors.hackathons")}
        title={t("section3.title")}
        icon={Trophy}
        {...sectionEdgingProps}
        defaultOpen={otherSectionsOpen}
      >
        <p className="mb-4">{t("section3.description1")}</p>
        <p className="mb-4">{t("section3.description2")}</p>
        <ul className="space-y-6">
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div>
              <span className="inline-flex items-center gap-2 align-middle">
                <ProjectIcon icon="/images/tech_buddy.svg" />
                <strong>
                  <ProjLink href={t("section3.projects.techbuddy.siteURL")}>
                    {t("section3.projects.techbuddy.name")}
                  </ProjLink>
                </strong>
              </span>
              <br />
              <em>{t("section3.projects.techbuddy.desc")}</em>
              <br />
              <span className="mb-4">{t("section3.projects.techbuddy.role")}</span>
              <p className="mt-2 mb-2 text-base font-semibold">
                <ProjLink href={t("section3.projects.techbuddy.codebaseURL")}>
                  {t("section3.projects.techbuddy.codebaseText")}
                </ProjLink>
              </p>
            </div>
            <div className="flex space-x-2 ml-4">
              <BadgeDisplay
                badgePaths={["/images/May-2025-Hackathon-2nd.png"]}
                altTexts={[t("badges.may2025_2nd")]}
              />
            </div>
          </li>
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div className="flex-grow">
              <span className="inline-flex items-center gap-2 align-middle">
                <ProjectIcon icon="/images/she-gits-it.svg" />
                <strong>
                  <ProjLink href={t("section3.projects.shegitsit.siteURL")}>
                    {t("section3.projects.shegitsit.name")}
                  </ProjLink>
                </strong>
              </span>
              <br />
              <em>{t("section3.projects.shegitsit.desc")}</em>
              <br />
              <span className="mb-4">{t("section3.projects.shegitsit.role")}</span>
              <p className="mt-2 mb-2 text-base font-semibold">
                <ProjLink href={t("section3.projects.shegitsit.codebaseURL")}>
                  {t("section3.projects.shegitsit.codebaseText")}
                </ProjLink>
              </p>
            </div>
            <BadgeDisplay
              badgePaths={[
                "/images/March-2025-Hackathon-3rd.png",
                "/images/March-hackathon-peoples-choice.png"
              ]}
              altTexts={[t("badges.march2025_3rd"), t("badges.march2025_people")]}
            />
          </li>
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div>
              <span className="inline-flex items-center gap-2 align-middle">
                <ProjectIcon icon="/images/sparksync.svg" />
                <strong>
                  <ProjLink href={t("section3.projects.sparksync.siteURL")}>
                    {t("section3.projects.sparksync.name")}
                  </ProjLink>
                </strong>
              </span>
              <br />
              <em>{t("section3.projects.sparksync.desc")}</em>
              <br />
              <span className="mb-4">{t("section3.projects.sparksync.role")}</span>
              <p className="mt-2 mb-2 text-base font-semibold">
                <ProjLink href={t("section3.projects.sparksync.codebaseURL")}>
                  {t("section3.projects.sparksync.codebaseText")}
                </ProjLink>
              </p>
            </div>
            <div className="flex space-x-2 ml-4">
              <BadgeDisplay
                badgePaths={["/images/February_2025_Hackathon_2nd.png"]}
                altTexts={[t("badges.feb2025_2nd")]}
              />
            </div>
          </li>
          <li className="flex justify-between items-center">
            <div>
              <span className="inline-flex items-center gap-2 align-middle">
                <ProjectIcon />
                <strong>{t("section3.projects.co2nscious.name")}</strong>
              </span>
              <br />
              <em>{t("section3.projects.co2nscious.desc")}</em>
              <br />
              <span className="mb-4">{t("section3.projects.co2nscious.role")}</span>
              <p className="mt-2 mb-2 text-base font-semibold">
                <ProjLink href={t("section3.projects.co2nscious.codebaseURL")}>
                  {t("section3.projects.co2nscious.codebaseText")}
                </ProjLink>
              </p>
            </div>
          </li>
        </ul>
      </CollapsibleSection>
      </div>

      <div className={sectionSpacingWrapperClassName}>
      <CollapsibleSection
        key={`workProjects-${otherSectionsOpen}`}
        id={t("portfolioAnchors.workProjects")}
        title={t("section4.title")}
        icon={Award}
        {...sectionEdgingProps}
        defaultOpen={otherSectionsOpen}
      >
        <ul>
          <li>
            <strong>{t("section4.projects.microbus-l10n.name")}</strong>
            <p className="mb-4">
              {t.rich("section4.projects.microbus-l10n.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p className="mb-4">
              {t.rich("section4.projects.microbus-l10n.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            {Array.isArray(problems) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {problems.map((problem, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section4.projects.microbus-l10n.problems.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-4">{t("section4.projects.microbus-l10n.desc3")}</p>
            {Array.isArray(solutions) && (
              <ul className="list-disc list-outside pl-5 mb-4">
                {solutions.map((solution, index) => (
                  <li key={index} className="pl-2 -text-indent text-indent-hang">
                    {t.rich(`section4.projects.microbus-l10n.solutions.${index}`, {
                      bold: (chunks) => <strong>{chunks}</strong>
                    })}
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </CollapsibleSection>
      </div>

    </div>
  );
}
