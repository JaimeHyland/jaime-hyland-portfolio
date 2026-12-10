"use client";

import { useEffect, useState } from "react";
import TechsIcon from "./TechsIcon";
import { CollapsibleItem } from "./CollapsibleItem";
import  TechsModal  from "./TechsModal";
import { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiTypescript, SiDart, SiCplusplus, SiDotnet,
  SiHtml5, SiCss3, SiDjango, SiFlask, SiReact, SiNextdotjs,
  SiFlutter, SiBootstrap, SiTailwindcss, SiPostgresql, SiMysql, SiOracle,
  SiHeroku, SiVercel, SiGodaddy, SiAmazonaws, SiStripe, SiSwagger,
  SiVisualstudiocode, SiAndroidstudio, SiEclipseide, SiGithub,
  SiGit, SiJira, SiJupyter, SiNodedotjs, SiApacheant, SiApachemaven, SiOpenai
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { LuBraces, LuTerminalSquare, LuBot, LuLanguages, LuBookOpen, LuArrowLeftRight, LuLibrary } from "react-icons/lu";

import messagesEn from "../messages/en.json";
import messagesEs from "../messages/es.json";
import messagesDe from "../messages/de.json";

const messagesMap = {
  en: messagesEn,
  es: messagesEs,
  de: messagesDe
};

interface TechsItem {
  Icon?: IconType;
  imgSrc?: string;
  title: string;
  description: string;
}

interface TechsSectionProps {
  locale: string;
}

interface ModalState {
  open: boolean;
  title: string;
  description: string;
}

const CloudinaryIcon: IconType = ({ className }) => (
  <img
    src="/images/cloudinary_cloud.png"
    alt=""
    className={`${className || ""} object-contain`}
  />
);

// No single simple-icons glyph covers both Apache Ant and Maven, so this
// combines their two logos side by side within the same slot, following the
// same "custom IconType" approach used above for Cloudinary.
const AntMavenIcon: IconType = ({ className }) => (
  <span className={`${className || ""} flex items-center justify-center`}>
    <SiApacheant className="w-1/2 h-full" aria-hidden="true" />
    <SiApachemaven className="w-1/2 h-full" aria-hidden="true" />
  </span>
);

const iconMap: Record<string, IconType> = {
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  dart: SiDart,
  java: FaJava,
  cpp: SiCplusplus,
  dotnet: SiDotnet,
  html5: SiHtml5,
  css3: SiCss3,
  django: SiDjango,
  flask: SiFlask,
  react: SiReact,
  nextjs: SiNextdotjs,
  flutter: SiFlutter,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  oracle: SiOracle,
  heroku: SiHeroku,
  vercel: SiVercel,
  godaddy: SiGodaddy,
  aws: SiAmazonaws,
  cloudinary: CloudinaryIcon,
  stripe: SiStripe,
  swagger: SiSwagger,
  vscode: SiVisualstudiocode,
  androidStudio: SiAndroidstudio,
  eclipse: SiEclipseide,
  github: SiGithub,
  git: SiGit,
  jira: SiJira,
  jupyter: SiJupyter,
  nodejs: SiNodedotjs,
  openaiApi: LuBraces,
  codexVscode: LuTerminalSquare,
  githubCopilot: LuBot,
  chatgpt: SiOpenai,
  passolo: LuLanguages,
  tradosStudio: LuLibrary,
  transitTermstar: LuBookOpen,
  freelanceTranslation: LuArrowLeftRight,
  ant_maven: AntMavenIcon
};

// Group membership and display order are defined once, here, using the
// existing technology keys from techsSection.items. Group headings
// themselves are translated per locale under techsSection.groups.<id>.
type TechGroupId = keyof typeof messagesEn.techsSection.groups;

const TECH_GROUPS: { id: TechGroupId; keys: string[] }[] = [
  {
    id: "frontend",
    keys: [
      "html5", "css3", "bootstrap", "tailwind", "javascript", "typescript",
      "react", "nextjs", "flutter", "dart"
    ]
  },
  {
    id: "backend",
    keys: ["python", "django", "flask", "nodejs", "postgresql", "mysql", "swagger", "stripe"]
  },
  {
    id: "deployment",
    keys: ["heroku", "vercel", "aws", "cloudinary", "godaddy", "git", "github", "vscode", "androidStudio"]
  },
  {
    id: "aiDevelopment",
    keys: ["openaiApi", "codexVscode", "githubCopilot", "chatgpt"]
  },
  {
    id: "softwareLocalization",
    keys: ["passolo", "tradosStudio", "transitTermstar", "freelanceTranslation"]
  },
  {
    id: "legacy",
    keys: ["oracle", "jira", "jupyter", "eclipse", "java", "cpp", "dotnet", "ant_maven"]
  }
];

export default function TechsSection({ locale }: TechsSectionProps) {
  const messages = messagesMap[locale as "en" | "es" | "de"] || messagesEn;
  const techsSection = messages.techsSection;
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  const [modal, setModal] = useState<ModalState>({
    open: false,
    title: "",
    description: ""
  });

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 639px)").matches);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ title: string; description: string }>;
      setModal({ open: true, ...customEvent.detail });
    };
    window.addEventListener("techModal-open", handler);
    return () => window.removeEventListener("techModal-open", handler);
  }, []);

  const buildItem = (key: string): TechsItem => {
    const entry = techsSection.items[key as keyof typeof techsSection.items];
    return {
      Icon: iconMap[key],
      title: entry.title,
      description: entry.description
    };
  };

  return (
    <div className="space-y-6">
      {isMobile !== null && <ul>
        {TECH_GROUPS.map((group) => (
          <CollapsibleItem
            key={group.id}
            title={techsSection.groups[group.id]}
            defaultOpen={!isMobile && group.id !== "legacy"}
            showIcon={false}
          >
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-4 gap-x-4 gap-y-6 justify-items-center text-gray-800">
              {group.keys.map((key) => (
                <TechsIcon key={key} {...buildItem(key)} />
              ))}
            </div>
          </CollapsibleItem>
        ))}
      </ul>}

      <TechsModal
        open={modal.open}
        title={modal.title}
        description={modal.description}
        onClose={() => setModal({ open: false, title: "", description: "" })}
      />
    </div>
  );
}
