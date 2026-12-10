"use client";

import { useState, useEffect, useId, ReactNode } from "react";
import { ChevronDown, ChevronUp, LucideIcon } from "lucide-react";

type Props = {
  title: string;
  headingClassName?: string;
  backgroundClassName?: string;
  framed?: boolean;
  // When true, applies a rounded, bordered frame (matching `framed`'s corner
  // radius, with a border colour that stays visible against this header's
  // own background) around the heading bar only, instead of the plain top
  // border line - leaving the section's content area unframed. Used on the
  // CV page, where the whole-section `framed` look isn't wanted.
  framedHeading?: boolean;
  subtext?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  defaultOpenOnDesktop?: boolean;
  id?: string;
  // Optional leading icon shown to the left of the title, e.g. `Code2` from
  // lucide-react. Left undefined, no icon is rendered (existing behaviour).
  icon?: LucideIcon;
};

export function CollapsibleSection({
  title,
  headingClassName = "text-xl font-semibold",
  backgroundClassName = "bg-transparent",
  framed = false,
  framedHeading = false,
  subtext,
  children,
  defaultOpen,
  defaultOpenOnDesktop = false,
  id,
  icon: Icon
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean | null>(defaultOpenOnDesktop ? null : (defaultOpen ?? true));
  const contentId = useId();

  useEffect(() => {
    if (defaultOpenOnDesktop) {
      setIsOpen((current) => current ?? window.matchMedia("(min-width: 640px)").matches);
    }
  }, [defaultOpenOnDesktop]);

  const headerEdgingClassName = framed
    ? ""
    : framedHeading
      // A visible, minimally thin edge: border-gray-300 (used by `framed`
      // elsewhere) is invisible against this header's own bg-gray-300 fill,
      // so a darker, contrasting grey is used here instead.
      ? "rounded-xl border border-gray-600 overflow-hidden "
      : "border-t border-black ";

  return (
    <section className={framed ? "rounded-xl border border-gray-300 overflow-hidden" : undefined}>
      <div className={`${headerEdgingClassName}${backgroundClassName}`}>
        <h2 id={id} className={headingClassName}>
          <button
            type="button"
            aria-expanded={isOpen ?? false}
            aria-controls={contentId}
            onClick={() => setIsOpen((current) => !(current ?? false))}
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
