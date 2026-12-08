"use client";

import Link from "next/link";
import { useSiteStore } from "@/lib/site-store";

export default function AboutPage() {
  const { config } = useSiteStore();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
          Our Heritage &bull; Est. {config.establishedYear}
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#1F1A1C]">{config.businessName}</h1>
        <p className="text-lg text-[#4A4245] leading-relaxed">{config.tagline}</p>
      </div>

      <div className="rounded-3xl border border-[#E8DEC8] bg-white p-8 space-y-5 text-[#4A4245] leading-relaxed whitespace-pre-line">
        <p>{config.aboutStory}</p>
        <p>
          Every pleats-fold, gota-patti border, and lining stitch is still checked by hand so
          your costume holds its grace from the first invocation to the final spin.
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/costumes"
          className="rounded-full bg-[#6B1D2F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4D1321]"
        >
          Browse Costumes
        </Link>
        <Link
          href="/custom-orders"
          className="rounded-full border border-[#6B1D2F] px-6 py-3 text-sm font-semibold text-[#6B1D2F] hover:bg-white"
        >
          Request Custom Tailoring
        </Link>
      </div>
    </div>
  );
}
