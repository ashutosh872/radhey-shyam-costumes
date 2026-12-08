"use client";

import Link from "next/link";
import { ArrowRight, Award, Quote, Scissors, Sparkles, Users } from "lucide-react";
import { classicalForms, folkStates } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";
import { assetPath } from "@/lib/site-config";
import { CostumeCard } from "@/components/CostumeCard";

export default function HomePage() {
  const { config: siteConfig, costumes } = useSiteStore();
  const mostPopular = costumes.slice(0, 4);
  const newestProducts = costumes.slice(4, 8);

  return (
    <div>
      {/* 1. Full-Scale Editorial Hero Banner (vastravinyas.com inspired) */}
      <section className="relative overflow-hidden bg-[#2B0A12] text-white border-b-4 border-[#C89B3C] min-h-[540px] flex items-center">
        {/* Large Full-Bleed Background Showcase */}
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 opacity-45">
          <img
            src={assetPath("/images/real/costume-1.jpeg")}
            alt="Kathak Classical Dance Costume"
            className="h-full w-full object-cover object-top"
          />
          <img
            src={assetPath("/images/real/costume-4.jpeg")}
            alt="Bharatanatyam Classical Dance Costume"
            className="hidden md:block h-full w-full object-cover object-top"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B0A12]/95 via-[#4D1321]/80 to-[#2B0A12]/55" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C36E]/70 bg-black/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E6C36E]">
              <Sparkles className="h-3.5 w-3.5" />
              Family Heritage Since {siteConfig.establishedYear} &bull; {siteConfig.businessName}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-white drop-shadow">
              Crafting Timeless Dance Attire for Over{" "}
              <span className="text-[#E6C36E]">Seven Decades.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F7EFE2] max-w-xl leading-relaxed">
              {siteConfig.introText}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/costumes"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E6C36E] px-7 py-3.5 text-sm font-bold text-[#1F1A1C] shadow-xl hover:brightness-105 transition-all"
              >
                Explore Costumes <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/custom-orders"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#E6C36E]/80 bg-black/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                Send Custom Inquiry
              </Link>
            </div>
          </div>

          {/* Large Featured Portrait Showcase Card */}
          <div className="lg:col-span-5 hidden sm:block">
            <Link
              href="/costumes/royal-kathak-anarkali-set"
              className="group block relative overflow-hidden rounded-t-full rounded-b-3xl border-[4px] border-[#E6C36E] bg-[#1F070D] p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.6)] max-w-sm mx-auto aspect-[3/4]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-2xl">
                <img
                  src={assetPath("/images/real/costume-8.jpeg")}
                  alt="Signature Classical Dance Costume"
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 text-center">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-[#E6C36E]">
                    Bespoke Tailoring &bull; Est. 1950
                  </span>
                  <span className="font-serif text-lg font-bold text-white">
                    View Signature Collection &rarr;
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Classical Dance Categories Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
              Indian Classical &amp; Contemporary
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">
              Shop by Dance Tradition
            </h2>
          </div>
          <Link
            href="/costumes"
            className="text-sm font-semibold text-[#6B1D2F] hover:underline inline-flex items-center gap-1"
          >
            View Full Catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {classicalForms.map((form) => (
            <Link
              key={form.slug}
              href={`/costumes?category=classical&form=${encodeURIComponent(form.name)}`}
              className="group rounded-2xl border border-[#E8DEC8] bg-white p-4 hover:border-[#C89B3C] hover:shadow-md transition-all"
            >
              <div className="h-1.5 w-8 rounded-full bg-[#C89B3C] mb-3 group-hover:w-14 transition-all" />
              <h3 className="font-serif text-lg font-bold text-[#6B1D2F]">{form.name}</h3>
              <p className="mt-1 text-[11px] text-[#574F52] leading-snug">{form.subtitle}</p>
            </Link>
          ))}
          <Link
            href="/costumes?category=contemporary"
            className="group rounded-2xl border border-[#C89B3C]/60 bg-[#6B1D2F] p-4 text-white hover:bg-[#4D1321] transition-all"
          >
            <div className="h-1.5 w-8 rounded-full bg-[#E6C36E] mb-3 group-hover:w-14 transition-all" />
            <h3 className="font-serif text-lg font-bold text-[#E6C36E]">Contemporary</h3>
            <p className="mt-1 text-[11px] text-white/85 leading-snug">
              Modern Stage &amp; Fusion Wear
            </p>
          </Link>
        </div>
      </section>

      {/* 3. Most Popular (4-column portrait showcase like vastravinyas.com) */}
      <section className="bg-white border-y border-[#E8DEC8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
                Dancer Favorites
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">Most Popular</h2>
            </div>
            <Link
              href="/costumes"
              className="text-sm font-semibold text-[#6B1D2F] hover:underline inline-flex items-center gap-1"
            >
              See All Costumes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mostPopular.map((costume) => (
              <CostumeCard key={costume.slug} costume={costume} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Heritage Split Banner ("Elegance in Every Stitch") */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl overflow-hidden border border-[#D8CBB3] bg-white shadow-md grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[320px]">
            <img
              src={assetPath("/images/real/costume-6.jpeg")}
              alt="Heritage Craftsmanship Since 1950"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5 bg-gradient-to-br from-white to-[#FAF7F2]">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
              Celebrating Heritage &amp; Craftsmanship Since {siteConfig.establishedYear}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1D2F]">
              Elegance in Every Stitch.
            </h2>
            <p className="text-sm sm:text-base text-[#4A4245] leading-relaxed">
              {siteConfig.aboutStory}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/about"
                className="rounded-full bg-[#6B1D2F] px-6 py-3 text-xs font-bold text-white hover:bg-[#4D1321] transition-colors"
              >
                Our Story Since 1950
              </Link>
              <Link
                href="/custom-orders"
                className="rounded-full border border-[#6B1D2F] px-6 py-3 text-xs font-bold text-[#6B1D2F] hover:bg-[#FAF7F2] transition-colors"
              >
                Academy &amp; Group Orders
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Newest Products (4-column grid) */}
      <section className="bg-white border-y border-[#E8DEC8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
                Fresh from Our Workshop
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">Newest Costumes</h2>
            </div>
            <Link
              href="/costumes?category=folk"
              className="text-sm font-semibold text-[#6B1D2F] hover:underline inline-flex items-center gap-1"
            >
              Explore Folk &amp; More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newestProducts.map((costume) => (
              <CostumeCard key={costume.slug} costume={costume} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. 4-Step Custom Tailoring Flow (matching vastravinyas.com) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
            Tradition Tailored to Perfection
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#1F1A1C]">
            How Custom Inquiries Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: "01",
              title: "Curate Your Selection",
              desc: "Browse Classical, State-wise Folk, or Contemporary costume designs.",
              icon: Sparkles,
            },
            {
              step: "02",
              title: "Personalize Your Choices",
              desc: "Pick from studio colours or click + Add a colour for custom shades.",
              icon: Award,
            },
            {
              step: "03",
              title: "Get Customized Solutions",
              desc: "Choose standard sizing or enter exact chest, waist & length measurements.",
              icon: Scissors,
            },
            {
              step: "04",
              title: "Send Inquiry Directly",
              desc: "Send your solo or academy group request via WhatsApp or Inquiry Form.",
              icon: Users,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-bold text-[#C89B3C]">{item.step}</span>
                <item.icon className="h-5 w-5 text-[#6B1D2F]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1F1A1C]">{item.title}</h3>
              <p className="text-xs text-[#574F52] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Folk by State + Testimonial Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-[#E8DEC8] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
                Regional Folk Traditions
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

        <div className="lg:col-span-5 rounded-3xl bg-[#6B1D2F] text-white p-8 flex flex-col justify-between space-y-6">
          <Quote className="h-8 w-8 text-[#E6C36E]" />
          <p className="font-serif text-xl leading-relaxed text-white/95">
            &ldquo;{siteConfig.businessName} delivers more than just outfits; they offer a piece
            of our cultural heritage. Their attention to detail and stage-ready fitting make every
            costume a masterpiece.&rdquo;
          </p>
          <div className="border-t border-white/15 pt-4 text-xs text-[#E6C36E] uppercase tracking-widest font-semibold">
            Trusted by Soloists &amp; Dance Academies Since {siteConfig.establishedYear}
          </div>
        </div>
      </section>
    </div>
  );
}
