import Image from "next/image";

type Props = {
  icon?: string;
};

/**
 * Fixed 24x24px slot shown to the left of a project/hackathon title.
 * Renders the given icon when supplied, or an empty bordered box otherwise,
 * so that titles line up consistently whether or not an icon is available.
 */
export function ProjectIcon({ icon }: Props) {
  return (
    <span className="inline-flex w-6 h-6 shrink-0 grow-0 align-middle">
      {icon ? (
        <Image src={icon} alt="" width={24} height={24} />
      ) : (
        <span className="w-6 h-6 border border-gray-300 rounded-sm" aria-hidden="true" />
      )}
    </span>
  );
}
