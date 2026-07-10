import Link from "next/link";
import { GraduationCap, Home } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 py-32 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <GraduationCap className="size-8" />
      </span>
      <p className="mt-6 font-serif text-6xl font-bold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">This page took a day off</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for has moved or never existed. Let&apos;s get you back to
        {" "}
        {siteConfig.name}.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">
          <Home className="size-4" />
          Back to home
        </Link>
      </Button>
    </div>
  );
}
