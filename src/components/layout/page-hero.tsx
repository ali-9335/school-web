import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  /** Background image URL. */
  image: string;
  /** Current page label, shown in the breadcrumb. */
  crumb: string;
  align?: "center" | "left";
  /** Optional small stat chips rendered under the subtitle. */
  stats?: { value: string; label: string }[];
}

/**
 * Inner-page banner. Consistent device across pages, but each page passes
 * its own imagery, copy, alignment and optional stats so every banner
 * feels distinct while staying on-brand.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumb,
  align = "center",
  stats,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden pb-12 pt-32 sm:min-h-[64vh] sm:pb-16">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-foreground/70 to-foreground/55" aria-hidden />
      <div className="bg-grain absolute inset-0 opacity-20 mix-blend-overlay" aria-hidden />

      <Container>
        <Reveal
          className={cn(
            "relative flex max-w-3xl flex-col gap-4",
            align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
          )}
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <ChevronRight className="size-3.5" />
              <li className="text-accent" aria-current="page">
                {crumb}
              </li>
            </ol>
          </nav>

          {eyebrow ? (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" aria-hidden />
              {eyebrow}
            </span>
          ) : null}

          <h1 className="font-serif text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {subtitle ? (
            <p
              className={cn(
                "max-w-xl text-base leading-relaxed text-white/85 sm:text-lg",
                align === "center" && "mx-auto",
              )}
            >
              {subtitle}
            </p>
          ) : null}

          {stats?.length ? (
            <dl
              className={cn(
                "mt-4 flex flex-wrap gap-x-10 gap-y-4",
                align === "center" && "justify-center",
              )}
            >
              {stats.map((s) => (
                <div key={s.label} className="text-left">
                  <dt className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="text-xs text-white/70">{s.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
