import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Kicker } from "./kicker";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Tag = "h2",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  as?: "h2" | "h3";
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Kicker align={centered ? "center" : "left"}>{eyebrow}</Kicker>
      ) : null}

      <Tag
        className={cn(
          "font-display font-bold tracking-tight text-ink text-balance",
          Tag === "h2" ? "text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]" : "text-2xl sm:text-3xl",
          centered ? "max-w-3xl" : "max-w-2xl",
        )}
      >
        {title}
      </Tag>

      {subtitle ? (
        <p
          className={cn(
            "text-base leading-relaxed text-ink-muted sm:text-lg text-pretty",
            centered ? "max-w-2xl" : "max-w-xl",
          )}
        >
          {subtitle}
        </p>
      ) : null}

      {children}
    </div>
  );
}
