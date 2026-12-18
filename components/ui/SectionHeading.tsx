import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  primary: string;
  secondary?: string;
  description?: string;
  align?: "left" | "center";
  level?: 2 | 3;
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  primary,
  secondary,
  description,
  align = "left",
  level = 2,
  headingId,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const HeadingTag = level === 3 ? "h3" : "h2";

  return (
    <div
      className={cn(
        "flex flex-col",
        isCentered ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      {eyebrow && <p className="section-eyebrow mb-4">{eyebrow}</p>}
      <HeadingTag id={headingId} className="section-heading">
        <span className="block">{primary}</span>
        {secondary && (
          <span className="block display-italic mt-0.5">{secondary}</span>
        )}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "mt-5 text-[var(--color-body)] max-w-[38rem]",
            isCentered && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
