
"use client";

import { useState, useId, ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ProjectIcon } from "@/components/ProjectIcon";

type Props = {
  title: string;
  icon?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  showIcon?: boolean;
};

export function CollapsibleItem({
  title,
  icon,
  children,
  defaultOpen = false,
  showIcon = true,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <li className="border-b border-gray-200 py-2">
      <h3>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={contentId}
          className="w-full text-left flex items-center justify-between gap-3 py-2 px-2 text-lg font-semibold hover:bg-gray-50"
        >
          <span className="flex items-center gap-2">
            {showIcon && <ProjectIcon icon={icon} />}
            {title}
          </span>
          {isOpen ? (
            <ChevronUp size={18} className="shrink-0" />
          ) : (
            <ChevronDown size={18} className="shrink-0" />
          )}
        </button>
      </h3>

      <div id={contentId} hidden={!isOpen} className="px-2 pb-3">
        {children}
      </div>
    </li>
  );
}
