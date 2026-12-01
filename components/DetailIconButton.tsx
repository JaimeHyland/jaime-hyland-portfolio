"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

type Props = {
  label: string;
  className: string;
  onClick: () => void;
  children: ReactNode;
};

export default function DetailIconButton({ label, className, onClick, children }: Props) {
  const t = useTranslations("homeContent");

  return (
    <button
      type="button"
      aria-label={label}
      className={`group relative cursor-pointer hover:z-10 focus-visible:z-10 ${className}`}
      onClick={onClick}
    >
      {children}
      <span
        aria-hidden="true"
        className="invisible pointer-events-none absolute bottom-full left-1/2 mb-1 w-max max-w-40 -translate-x-1/2 rounded-md border border-gray-300 bg-white px-2 py-1 text-center text-sm text-gray-700 shadow-sm group-hover:visible group-focus-visible:visible"
      >
        {label}
        <em className="block">{t("clickForMore")}</em>
      </span>
    </button>
  );
}
