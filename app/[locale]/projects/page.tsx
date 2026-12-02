"use client";

import { ProjLink } from "../../../components/ProjLink";
import { BadgeDisplay } from "../../../components/BadgeDisplay";
import { CollapsibleSection } from "../../../components/CollapsibleSection";
import { useTranslations } from "next-intl";
import { CollapsibleItem } from "@/components/CollapsibleItem";
import { ProjectIcon } from "@/components/ProjectIcon";

export default function ProjectsPage() {
  const t = useTranslations();
  const title = t("title");

  const items = t.raw("section2.projects.shopify-prototype.items") as string[];
  const features = t.raw("section2.projects.portfolio.features") as string[];
  const nextSteps = t.raw("section2.projects.portfolio.nextSteps") as string[];
  const problems = t.raw("section4.projects.microbus-l10n.problems") as string[];
  const solutions = t.raw("section4.projects.microbus-l10n.solutions") as string[];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>
      <p className="mb-6">{t("projIntro")}</p>

      <CollapsibleSection id={t("portfolioAnchors.independent")} title={t("section2.title")} backgroundClassName="bg-gray-300">
        <p className="mb-4 italic">{t("section2.description")}</p>
        <ul className="space-y-2">
          <CollapsibleItem title={t("section2.projects.shoppingListApp.name")} icon="/images/family-shopper.svg">
            <strong>
              <ProjLink href={t("section2.projects.shoppingListApp.siteURL")}>
                {t("section2.projects.shoppingListApp.liveText")}
              </ProjLink>
            </strong>
            <p>
              {t.rich("section2.projects.shoppingListApp.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.shoppingListApp.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>{t("section2.projects.shoppingListApp.desc3")}</p>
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
            <p>
              {t.rich("section2.projects.shoppingListApp.desc4", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.shoppingListApp.desc5", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.shoppingListApp.desc6", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <br />
            <p>
              <strong>
                {t("section2.projects.shoppingListApp.stateOfProgressHeading")}
              </strong>
            </p>
            <p>
              {t.rich("section2.projects.shoppingListApp.stateOfProgress1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.shoppingListApp.stateOfProgress2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <strong> 
            <ProjLink href={t("section2.projects.shoppingListApp.codebaseURL")}>
              {t("section2.projects.shoppingListApp.codebaseText")}
            </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.projectodo.name")} icon="/images/projectodo.svg">
            <strong> 
              <ProjLink href={t("section2.projects.projectodo.siteURL")}>
                {t("section2.projects.projectodo.liveText")}
              </ProjLink>
            </strong>
            <p>
              {t.rich("section2.projects.projectodo.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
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
            <p>
              {t.rich("section2.projects.projectodo.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.projectodo.desc4", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <strong>
              <ProjLink href={t("section2.projects.projectodo.codebaseURL")}>
                {t("section2.projects.projectodo.codebaseText")}
              </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.portfolio.name")} icon="/images/bee-favicon.svg">
            <strong>
              <ProjLink href={t("section2.projects.portfolio.siteURL")}>
                {t("section2.projects.portfolio.liveText")}
              </ProjLink>
            </strong>
            <p>
              {t.rich("section2.projects.portfolio.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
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
            <p>
              {t.rich("section2.projects.portfolio.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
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
            <strong>
            <ProjLink href={t("section2.projects.portfolio.codebaseURL")}>
              {t("section2.projects.portfolio.codebaseText")}
            </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.wearableDeviceTest.name")}>
            <p>
              {t.rich("section2.projects.wearableDeviceTest.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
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
            <p>
              {t.rich("section2.projects.wearableDeviceTest.desc3", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <strong>
              <ProjLink href={t("section2.projects.wearableDeviceTest.codebaseURL")}>
                {t("section2.projects.wearableDeviceTest.codebaseText")}
              </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.djangoFlutterI18n.name")}>
            <p>
              {t.rich("section2.projects.djangoFlutterI18n.desc1", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <p>
              {t.rich("section2.projects.djangoFlutterI18n.desc2", {
                bold: (chunks) => <strong>{chunks}</strong>
              })}
            </p>
            <strong>
              <ProjLink href={t("section2.projects.djangoFlutterI18n.codebaseURL")}>
                {t("section2.projects.djangoFlutterI18n.codebaseText")}
              </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.language.name")} icon="/images/language-landscapes.svg">
            <strong>
              <ProjLink href={t("section2.projects.language.siteURL")}>
                {t("section2.projects.language.liveText")}
              </ProjLink>
            </strong>
            <p className="mb-4">{t("section2.projects.language.desc1")}</p>
            <p>{t("section2.projects.language.desc2")}</p>
            <strong>
              <ProjLink href={t("section2.projects.language.codebaseURL")}>
                {t("section2.projects.language.codebaseText")}
              </ProjLink>
            </strong>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.pdf-merger.name")}>
            <strong>
              <ProjLink href={t("section2.projects.pdf-merger.siteURL")}>
                {t("section2.projects.pdf-merger.name")}
              </ProjLink>
            </strong>
            <p className="mb-4">{t("section2.projects.pdf-merger.desc1")}</p>
            <p>{t("section2.projects.pdf-merger.desc2")}</p>
            <ProjLink href={t("section2.projects.pdf-merger.codebaseURL")}>
              {t("section2.projects.pdf-merger.codebaseText")}
            </ProjLink>
          </CollapsibleItem>
          <CollapsibleItem title={t("section2.projects.shopify-prototype.name")}>
            <p className="mb-4">{t("section2.projects.shopify-prototype.desc1")}</p>

            {Array.isArray(items) && (
              <ul className="list-disc list-inside mb-4">
                {items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            <p>{t("section2.projects.shopify-prototype.desc2")}</p>
            <ProjLink href={t("section2.projects.shopify-prototype.codebaseURL")}>
              {t("section2.projects.shopify-prototype.codebaseText")}
            </ProjLink>
          </CollapsibleItem>
        </ul>
      </CollapsibleSection>

      <CollapsibleSection id={t("portfolioAnchors.ciProjects")} title={t("section1.title")} backgroundClassName="bg-gray-300">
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
            <br />
            <ProjLink href={t("section1.projects.farming.codebaseURL")}>
              {t("section1.projects.farming.codebaseText")}
            </ProjLink>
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
            <br />
            <ProjLink href={t("section1.projects.acento.codebaseURL")}>
              {t("section1.projects.acento.codebaseText")}
            </ProjLink>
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
            <br />
            <ProjLink href={t("section1.projects.witch.codebaseURL")}>
              {t("section1.projects.witch.codebaseText")}
            </ProjLink>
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
            <br />
            <ProjLink href={t("section1.projects.family.codebaseURL")}>
              {t("section1.projects.family.codebaseText")}
            </ProjLink>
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
            <ProjLink href={t("section1.projects.mellifera.codebaseURL")}>
              {t("section1.projects.mellifera.codebaseText")}
            </ProjLink>
          </li>
        </ul>
      </CollapsibleSection>

      <CollapsibleSection id={t("portfolioAnchors.hackathons")} title={t("section3.title")} backgroundClassName="bg-gray-300">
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
              <br />
              <ProjLink href={t("section3.projects.techbuddy.codebaseURL")}>
                {t("section3.projects.techbuddy.codebaseText")}
              </ProjLink>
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
              <br />
              <ProjLink href={t("section3.projects.shegitsit.codebaseURL")}>
                {t("section3.projects.shegitsit.codebaseText")}
              </ProjLink>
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
              <br />
              <ProjLink href={t("section3.projects.sparksync.codebaseURL")}>
                {t("section3.projects.sparksync.codebaseText")}
              </ProjLink>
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
              <br />
              <ProjLink href={t("section3.projects.co2nscious.codebaseURL")}>
                {t("section3.projects.co2nscious.codebaseText")}
              </ProjLink>
            </div>
          </li>
        </ul>
      </CollapsibleSection>
      <CollapsibleSection id={t("portfolioAnchors.workProjects")} title={t("section4.title")} backgroundClassName="bg-gray-300">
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
  );
}
