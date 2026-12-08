import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { costumes, getCostumeBySlug } from "@/lib/catalog";
import { InquiryPanel } from "@/components/InquiryPanel";
import { CostumeGallery } from "@/components/CostumeGallery";
import { CostumeCard } from "@/components/CostumeCard";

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

  const galleryImages =
    costume.gallery && costume.gallery.length > 0
      ? costume.gallery
      : costume.image
        ? [costume.image]
        : [];

  const related = costumes.filter((c) => c.slug !== costume.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Link
        href="/costumes"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B1D2F] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Multi-Image Gallery */}
        <div className="lg:col-span-6 space-y-6">
          <CostumeGallery
            name={costume.name}
            danceForm={costume.danceForm}
            state={costume.state}
            images={galleryImages}
            accentGradient={costume.accentGradient}
          />
        </div>

        {/* Right: Title + Details + "+ Add a colour" + "Send Inquiry" */}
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

          <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-4">
            <div className="space-y-1">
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
      </div>

      {/* Related Costumes */}
      <div className="border-t border-[#E8DEC8] pt-10 space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#1F1A1C]">
          More Costumes You May Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((c) => (
            <CostumeCard key={c.slug} costume={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
