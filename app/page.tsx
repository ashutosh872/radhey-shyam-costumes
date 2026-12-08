"use client";

import Link from "next/link";
import { ArrowRight, Award, Scissors, Sparkles, Users } from "lucide-react";
import { classicalForms, folkStates } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";
import { CostumeCard } from "@/components/CostumeCard";

export default function HomePage() {
  const { config: siteConfig, costumes } = useSiteStore();
  const featured = costumes.filter((c) => c.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E8DEC8] bg-gradient-to-br from-[#FAF7F2] via-[#F4ECE0] to-[#EADBC2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C] bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#6B1D2F]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" />
              Family Heritage Since {siteConfig.establishedYear}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1F1A1C] leading-[1.12]">
              Authentic Indian Classical, Folk &amp; Contemporary Dance Costumes
            </h1>

            <p className="text-base sm:text-lg text-[#4A4245] max-w-2xl leading-relaxed">
              {siteConfig.introText}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/costumes"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B1D2F] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#4D1321] transition-colors"
              >
                Explore Costume Catalog <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/custom-orders"
                className="inline-flex items-center gap-2 rounded-full border border-[#6B1D2F] bg-white px-6 py-3.5 text-sm font-semibold text-[#6B1D2F] hover:bg-[#FAF7F2] transition-colors"
              >
                Custom &amp; Academy Orders
              </Link>
            </div>
          </div>

          {/* Right Heritage Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#D8CBB3] bg-white p-6 sm:p-8 shadow-lg space-y-5">
              <div className="flex items-center justify-between border-b border-[#F2ECE0] pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#8C6D2E] font-bold">
                    75+ Years of Craft
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#6B1D2F]">
                    {siteConfig.businessName}
                  </p>
                </div>
                <span className="rounded-2xl bg-[#6B1D2F] px-3.5 py-2 text-center text-white">
                  <span className="block text-[10px] uppercase tracking-wider opacity-80">Est.</span>
                  <span className="font-serif text-lg font-bold">1950</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  "Kathak",
                  "Bharatanatyam",
                  "Kuchipudi",
                  "Mohiniyattam",
                  "Odissi",
                  "Folk (All States)",
                  "Contemporary",
                  "Academy Bulk Orders",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[#FAF7F2] px-3.5 py-2.5 font-medium text-[#1F1A1C] border border-[#EFE7D8]"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#6B6266]">
                Every costume can be customized with your preferred colours (<strong>+ Add a colour</strong>) and exact measurements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Classical Dance Forms */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
              Indian Classical Collection
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">
              Tailored for Every Classical Tradition
            </h2>
          </div>
          <Link
            href="/costumes?category=classical"
            className="text-sm font-semibold text-[#6B1D2F] hover:underline inline-flex items-center gap-1"
          >
            View All Classical <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {classicalForms.map((form) => (
            <Link
              key={form.slug}
              href={`/costumes?category=classical&form=${encodeURIComponent(form.name)}`}
              className="group rounded-2xl border border-[#E8DEC8] bg-white p-5 hover:border-[#6B1D2F] hover:shadow-md transition-all"
            >
              <div className="h-2 w-10 rounded-full bg-[#C89B3C] mb-4 group-hover:w-16 transition-all" />
              <h3 className="font-serif text-xl font-bold text-[#6B1D2F]">{form.name}</h3>
              <p className="mt-1.5 text-xs text-[#574F52] leading-relaxed">{form.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Costumes */}
      <section className="bg-white border-y border-[#E8DEC8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
                Stage-Ready Designs
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">
                Featured Costumes
              </h2>
            </div>
            <Link
              href="/costumes"
              className="text-sm font-semibold text-[#6B1D2F] hover:underline inline-flex items-center gap-1"
            >
              Browse Full Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((costume) => (
              <CostumeCard key={costume.slug} costume={costume} />
            ))}
          </div>
        </div>
      </section>

      {/* Folk by State + Contemporary */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-[#E8DEC8] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
                Regional Heritage
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#1F1A1C]">
                Indian Folk Dance by State
              </h2>
            </div>
            <Link
              href="/costumes?category=folk"
              className="text-xs font-bold text-[#6B1D2F] hover:underline"
            >
              View All Folk &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {folkStates.map((item) => (
              <Link
                key={item.state}
                href={`/costumes?category=folk&state=${encodeURIComponent(item.state)}`}
                className="rounded-xl border border-[#EFE7D8] bg-[#FAF7F2] p-4 hover:border-[#C89B3C] transition-colors"
              >
                <div className="font-serif font-bold text-[#6B1D2F]">{item.state}</div>
                <div className="text-xs text-[#574F52] mt-0.5">{item.dances.join(" • ")}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Contemporary + Why Us */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-3xl bg-[#6B1D2F] text-white p-6 sm:p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E6C36E]">
              Modern &amp; Fusion
            </span>
            <h2 className="font-serif text-2xl font-bold">
              Contemporary Dance Costumes
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Breathable, stretch-friendly asymmetric drapes and Indo-contemporary fusion
              ensembles tailored for modern choreography.
            </p>
            <Link
              href="/costumes?category=contemporary"
              className="inline-flex items-center gap-2 rounded-full bg-[#C89B3C] px-5 py-2.5 text-xs font-bold text-[#1F1A1C] hover:bg-[#E6C36E] transition-colors"
            >
              Explore Contemporary <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#E8DEC8] bg-white p-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#1F1A1C]">
              Why Dancers Trust Us Since 1950
            </h3>
            <div className="space-y-3 text-sm text-[#4A4245]">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>75+ years of multi-generational family tailoring expertise.</span>
              </div>
              <div className="flex items-start gap-3">
                <Scissors className="h-5 w-5 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>Custom measurements, stage-tested pleats, and custom colour options.</span>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>Bulk &amp; uniform stitching for dance academies, schools &amp; festivals.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
