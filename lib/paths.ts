import { LanguageKey, AnchorKey, PageKey } from "./keys";


// For getPagePath
export interface GetPagePathProps {
  t: (key: string, values?: Record<string, any>) => string;
  key: PageKey;
}

export function getPagePath(t: (key: string, values?: Record<string, any>) => string, key: PageKey) {
  return t(`pages.${key}`);
}

export interface GetAnchorProps {
  t: ReturnType<typeof import("next-intl").useTranslations>;
  locale: LanguageKey;
  key: AnchorKey;
  // Optional id of a specific project to deep-link to within the anchored section.
  project?: string;
}

export function getAnchor({ t, locale, key, project }: GetAnchorProps) {
  const query = project ? `?project=${encodeURIComponent(project)}` : "";
  return `/${locale}/${getPagePath(t, "projects")}${query}#${t(`portfolioAnchors.${key}`)}`;
}
