"use client";

import { useState } from "react";

type Props = {
  textId: string;
  text: string;
  teaser: string;
  className: string;
  more: string;
  less: string;
  teaserEllipsis?: boolean;
};

export default function CollapsibleText({ textId, text, teaser, className, more, less, teaserEllipsis = false }: Props) {
  const [expanded, setExpanded] = useState(false);

  const canExpand = teaser !== text.trimEnd();
  const visibleText = expanded || !canExpand ? text : `${teaser}${teaserEllipsis ? "\u00a0…" : ""}`;
  const toggle = canExpand && (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={textId}
      onClick={() => setExpanded((open) => !open)}
      className="ml-auto block w-fit cursor-pointer rounded font-semibold text-gray-600 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {expanded ? less : more}
    </button>
  );

  if (text.includes("\n\n")) {
    return (
      <div className={className}>
        <div id={textId} className="space-y-4">
          {visibleText.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {toggle}
      </div>
    );
  }

  return (
    <p className={className}>
      {canExpand ? <span id={textId}>{visibleText}</span> : text}
      {toggle}
    </p>
  );
}
