import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
          Our Heritage &bull; Est. {siteConfig.establishedYear}
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#1F1A1C]">
          {siteConfig.businessName}
        </h1>
        <p className="text-lg text-[#4A4245] leading-relaxed">
          Crafting Indian classical, folk, and contemporary dance costumes as a dedicated family
          business since 1950.
        </p>
      </div>

      <div className="rounded-3xl border border-[#E8DEC8] bg-white p-8 space-y-5 text-[#4A4245] leading-relaxed">
        <p>
          Founded in <strong>1950</strong>, <strong>{siteConfig.businessName}</strong> began
          with a simple mission: to stitch authentic Indian classical dance costumes that honor
          tradition while giving performers complete freedom of movement on stage.
        </p>
        <p>
          Over three generations, our family workshop has dressed soloists, Arangetram
          graduates, university troupes, and cultural academies across India and abroad in{" "}
          <strong>
            Kathak, Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi, regional Folk dances, and
            Contemporary stagewear
          </strong>
          .
        </p>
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
