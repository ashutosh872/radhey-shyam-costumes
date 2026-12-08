import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Costume } from "@/lib/catalog";
import { assetPath } from "@/lib/site-config";

export function CostumeCard({ costume }: { costume: Costume }) {
  return (
    <Link
      href={`/costumes/${costume.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white shadow-sm hover:shadow-md hover:border-[#C89B3C] transition-all"
    >
      {/* Visual Costume Image / Showcase Banner */}
      <div
        className={`relative h-56 w-full bg-gradient-to-br ${costume.accentGradient} p-5 flex flex-col justify-between text-white overflow-hidden`}
      >
        {costume.image ? (
          <img
            src={assetPath(costume.image)}
            alt={costume.name}
            className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : null}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full bg-black/45 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
            {costume.danceForm}
          </span>
          {costume.state && (
            <span className="rounded-full bg-black/35 backdrop-blur px-2.5 py-1 text-[11px] font-medium">
              {costume.state}
            </span>
          )}
        </div>

        <div className="relative z-10 space-y-1 rounded-xl bg-gradient-to-t from-black/75 via-black/40 to-transparent -mx-5 -mb-5 p-5 pt-8">
          <div className="inline-flex items-center gap-1 text-[11px] text-white/90">
            <Sparkles className="h-3 w-3" />
            Custom Tailored &bull; Since 1950
          </div>
          <p className="font-serif text-lg font-semibold leading-snug line-clamp-2">
            {costume.name}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-sm text-[#574F52] line-clamp-2">{costume.shortDescription}</p>
          <p className="text-xs text-[#8C6D2E] font-medium">Fabric: {costume.fabric}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#F2ECE0]">
          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {costume.defaultColors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-4 w-4 rounded-full border border-black/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            <span className="text-[11px] text-[#6B6266] ml-1">+ Custom</span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6B1D2F] group-hover:translate-x-0.5 transition-transform">
            Send Inquiry <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
