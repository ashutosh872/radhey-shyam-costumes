import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { costumes, getCostumeBySlug } from "@/lib/catalog";
import { assetPath } from "@/lib/site-config";
import { InquiryPanel } from "@/components/InquiryPanel";

export function generateStaticParams() {
  return costumes.map((c) => ({ slug: c.slug }));
}

export default async function CostumeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const costume = getCostumeBySlug(slug);
  if (!costume) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/costumes"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B1D2F] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Visual Showcase & Details */}
        <div className="lg:col-span-6 space-y-6">
          <div
            className={`relative overflow-hidden rounded-3xl border border-[#E8DEC8] bg-gradient-to-br ${costume.accentGradient} min-h-[380px] flex flex-col justify-between text-white shadow-md`}
          >
            {costume.image ? (
              <img
                src={assetPath(costume.image)}
                alt={costume.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}
            <div className="relative z-10 flex items-center justify-between p-6 bg-gradient-to-b from-black/45 to-transparent">
              <span className="rounded-full bg-black/40 backdrop-blur px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
                {costume.danceForm}
              </span>
              {costume.state && (
                <span className="rounded-full bg-white/25 backdrop-blur px-3 py-1 text-xs font-medium">
                  {costume.state}
                </span>
              )}
            </div>
            <div className="relative z-10 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <div className="inline-flex items-center gap-1 text-xs text-white/90">
                <Sparkles className="h-3.5 w-3.5" /> Radhey Shyam Workshop &bull; Since 1950
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                {costume.name}
              </h1>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#1F1A1C]">
              Craftsmanship &amp; Details
            </h2>
            <p className="text-sm text-[#4A4245] leading-relaxed">{costume.description}</p>

            <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D2E]">
                Fabric &amp; Finish
              </p>
              <p className="text-sm font-medium text-[#1F1A1C]">{costume.fabric}</p>
            </div>

            <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D2E]">
                Set Includes
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {costume.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#1F1A1C]">
                    <CheckCircle2 className="h-4 w-4 text-[#6B1D2F] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: "+ Add a colour" + Custom Measurements + "Send Inquiry" */}
        <div className="lg:col-span-6">
          <InquiryPanel costume={costume} />
        </div>
      </div>
    </div>
  );
}
