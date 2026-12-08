import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { costumes as staticCostumes, type Costume } from "@/lib/catalog";
import { assetPath } from "@/lib/site-config";

const staticSlugs = new Set(staticCostumes.map((c) => c.slug));

export function CostumeCard({ costume }: { costume: Costume }) {
  const href = staticSlugs.has(costume.slug)
    ? `/costumes/${costume.slug}`
    : `/costumes/detail?slug=${encodeURIComponent(costume.slug)}`;

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white shadow-sm hover:shadow-xl hover:border-[#C89B3C] transition-all duration-300"
    >
      {/* Crisp Tall Portrait Photo (matching vastravinyas.com showcase) */}
      <div
        className={`relative aspect-[3/4] w-full bg-gradient-to-br ${costume.accentGradient} overflow-hidden`}
      >
        {costume.image ? (
          <img
            src={assetPath(costume.image)}
            alt={costume.name}
            className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : null}

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#6B1D2F]/90 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow">
            {costume.danceForm}
          </span>
          {costume.state && (
            <span className="rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-[#1F1A1C] shadow">
              {costume.state}
            </span>
          )}
        </div>
      </div>

      {/* Clean White Card Info */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-3">
        <div className="space-y-1.5">
          <h3 className="font-serif text-lg font-bold text-[#1F1A1C] group-hover:text-[#6B1D2F] transition-colors line-clamp-2">
            {costume.name}
          </h3>
          <p className="text-xs text-[#574F52] line-clamp-2 leading-relaxed">
            {costume.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#F2ECE0]">
          <div className="flex items-center gap-1.5">
            {costume.defaultColors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            <span className="text-[11px] text-[#8C6D2E] font-medium ml-1">+ Colour</span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6B1D2F] group-hover:translate-x-0.5 transition-transform">
            Send Inquiry <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
