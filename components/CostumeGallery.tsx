"use client";

import { useState } from "react";
import { assetPath } from "@/lib/site-config";

export function CostumeGallery({
  name,
  danceForm,
  state,
  images,
  accentGradient,
}: {
  name: string;
  danceForm: string;
  state?: string;
  images: string[];
  accentGradient: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-[#E8DEC8] bg-gradient-to-br ${accentGradient} shadow-md`}
      >
        {current ? (
          <img
            src={assetPath(current)}
            alt={name}
            className="h-full w-full object-cover object-top"
          />
        ) : null}

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#6B1D2F]/90 backdrop-blur px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow">
            {danceForm}
          </span>
          {state && (
            <span className="rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-[#1F1A1C] shadow">
              {state}
            </span>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                activeIndex === idx
                  ? "border-[#6B1D2F] ring-2 ring-[#C89B3C]/40"
                  : "border-[#E8DEC8] opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={assetPath(img)}
                alt={`${name} view ${idx + 1}`}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
