import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

/**
 * Section — a full-width, vertically-padded landmark wrapper used by
 * every page section. Pass an `id` so the navbar anchors can scroll to it.
 */
export function Section({
  id,
  className,
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div";
}) {
  return (
    <Tag
      id={id}
      className={cn("scroll-mt-24 py-20 sm:py-24 lg:py-28", className)}
    >
      {children}
    </Tag>
  );
}

/**
 * Container — centers content with a max width and responsive padding.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container mx-auto", className)}>{children}</div>;
}

/**
 * SectionHeader — the eyebrow + title + subtitle block shared across sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="eyebrow">
          <span className="h-px w-6 bg-primary" aria-hidden />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "measure text-base text-muted-foreground sm:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
