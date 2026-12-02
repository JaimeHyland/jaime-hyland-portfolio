"use client";

import { useState, useId, ReactNode } from "react";
import { ChevronDown, ChevronUp, LucideIcon } from "lucide-react";

type Props = {
  title: string;
  backgroundClassName?: string;
  framed?: boolean;
  subtext?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  id?: string;
  // Optional leading icon shown to the left of the title, e.g. `Code2` from
  // lucide-react. Left undefined, no icon is rendered (existing behaviour).
  icon?: LucideIcon;
};

export function CollapsibleSection({
  title,
  backgroundClassName = "bg-transparent",
  framed = false,
  subtext,
  children,
  defaultOpen,
  id,
  icon: Icon
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen ?? true);
  const contentId = useId();

  return (
    <section className={framed ? "rounded-xl border border-gray-300 overflow-hidden" : undefined}>
      <div className={`${framed ? "" : "border-t border-black "}${backgroundClassName}`}>
        <h2 id={id} className="text-xl font-semibold">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={contentId}
            onClick={() => setIsOpen(!isOpen)}
            className="w-full text-left py-2 px-3 flex items-center justify-between"
          >
            <span className="flex items-center gap-3 sm:gap-4">
              {Icon && <Icon size={20} className="shrink-0" aria-hidden="true" />}
              {title}
            </span>
            {isOpen ? <ChevronUp size={20} className="shrink-0" /> : <ChevronDown size={20} className="shrink-0" />}
          </button>
        </h2>
        {subtext && <p className="px-3 pb-2 italic">{subtext}</p>}
      </div>

      <div id={contentId} hidden={!isOpen} className="px-2 pb-4 mt-2 mb-4">
        {isOpen && children}
      </div>
    </section>
  );
}
