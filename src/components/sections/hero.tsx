"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, GraduationCap, MapPin, Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=70"
        alt="Students on the campus of Nalanda International School"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0b1733]/70 via-[#0b1733]/45 to-[#0b1733]/70"
        aria-hidden
      />

      {/* Content */}
      <div className="container relative mx-auto pt-28 pb-24 lg:pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
              <Star className="size-3.5 fill-accent text-accent" />
              {siteConfig.meta.board} · Nursery to Grade 12 · Est. {siteConfig.meta.foundedYear}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Where young minds{" "}
            <span className="text-gradient-gold">flourish</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            A premium {siteConfig.meta.board} co-educational school in{" "}
            {siteConfig.address.city} — where academic excellence meets sports,
            arts and values-based learning on a green, future-ready campus.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <WhatsAppButton topic="admission" size="lg" showIcon={false}>
              <GraduationCap className="size-5" />
              Enquire About Admissions
            </WhatsAppButton>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <Link href="/academics">Explore Academics</Link>
            </Button>
          </motion.div>

          {/* Quick facts */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-sm text-white/80"
          >
            <span className="flex items-center gap-2">
              <CalendarCheck className="size-4 text-accent" />
              Admissions open for the new session
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" />
              {siteConfig.address.line1}, {siteConfig.address.city}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-white/80"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
