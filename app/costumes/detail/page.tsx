"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSiteStore } from "@/lib/site-store";
import { CostumeGallery } from "@/components/CostumeGallery";
import { InquiryPanel } from "@/components/InquiryPanel";
import { CostumeReviews } from "@/components/CostumeReviews";

function DynamicCostumeDetail() {
  const params = useSearchParams();
  const slug = params.get("slug") ?? "";
  const { costumes } = useSiteStore();
  const costume = costumes.find((c) => c.slug === slug) ?? costumes[0];

  if (!costume) return null;

  const images =
    costume.gallery && costume.gallery.length > 0
      ? costume.gallery
      : costume.image
        ? [costume.image]
        : [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <Link
        href="/costumes"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B1D2F] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <CostumeGallery
            name={costume.name}
            danceForm={costume.danceForm}
            state={costume.state}
            images={images}
            accentGradient={costume.accentGradient}
          />
        </div>
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
              Radhey Shyam Workshop &bull; Since 1950
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A1C]">
              {costume.name}
            </h1>
            <p className="text-sm text-[#4A4245] leading-relaxed">{costume.description}</p>
          </div>
          <InquiryPanel costume={costume} />
          <CostumeReviews costume={costume} />
        </div>
      </div>
    </div>
  );
}

export default function CostumeDynamicDetailPage() {
  return (
    <Suspense fallback={<div className="p-12 text-sm text-[#574F52]">Loading costume...</div>}>
      <DynamicCostumeDetail />
    </Suspense>
  );
}
