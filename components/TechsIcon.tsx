import { useEffect, useState } from "react";
import { IconType } from "react-icons";
import DetailIconButton from "./DetailIconButton";

type TechsIconProps = {
  Icon?: IconType;
  imgSrc?: string;
  title: string;
  description: string;
};


export default function TechsIcon({ Icon, imgSrc, title, description}: TechsIconProps ) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const hoverClass = isDesktop ? "hover:scale-105 transition-transform" : "";
  const hasIcon = Boolean(Icon || imgSrc);

  const handleClick = () =>
    window.dispatchEvent(
      new CustomEvent("techModal-open", { detail: { title, description } })
    );

  return (
    <DetailIconButton
      label={title}
      className={`w-16 ${hoverClass} flex flex-col items-center justify-start gap-1`}
      onClick={handleClick}
    >
      <span className="w-10 h-10 flex items-center justify-center">
        {Icon && <Icon className="w-full h-full" aria-hidden="true" />}
        {imgSrc && <img src={imgSrc} alt="" className="w-full h-full object-contain" />}
        {/* Fallback so a tech entry without a configured icon still renders as a
            visible, labelled button rather than a blank clickable square. */}
        {!hasIcon && (
          <span className="w-full h-full flex items-center justify-center text-center text-[10px] leading-tight break-words">
            {title}
          </span>
        )}
      </span>
      {/* Always-visible name under the icon. Skipped when the fallback above
          already renders the title as text, so it isn't shown twice. */}
      {hasIcon && (
        <span className="w-full text-[11px] leading-tight text-center break-words whitespace-normal">
          {title}
        </span>
      )}
    </DetailIconButton>
  );
}
