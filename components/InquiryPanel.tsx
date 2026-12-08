"use client";

import { useState } from "react";
import { Plus, Trash2, MessageCircle, Send, Upload, Ruler } from "lucide-react";
import { useSiteStore } from "@/lib/site-store";
import type { Costume } from "@/lib/catalog";

interface ColourEntry {
  name: string;
  hex: string;
  usedFor: string;
}

const measurementFields = [
  { key: "shoulder", label: "(A) Across Shoulder" },
  { key: "bust", label: "(B) Around Bust" },
  { key: "waist", label: "(C) Around Waist" },
  { key: "shoulderToBust", label: "(D) Shoulder to Bust Point" },
  { key: "arm", label: "(E) Around Arm" },
  { key: "sleeve", label: "(F) Sleeve Length" },
  { key: "aungarkha", label: "(G) Aungarkha / Top Length" },
  { key: "height", label: "(H) Total Height" },
] as const;

export function InquiryPanel({ costume }: { costume: Costume }) {
  const { config } = useSiteStore();

  const [colours, setColours] = useState<ColourEntry[]>(
    costume.defaultColors.map((c, idx) => ({
      ...c,
      usedFor: idx === 0 ? "Main Costume" : "Contrast / Border",
    }))
  );
  const [newHex, setNewHex] = useState("#7F1D1D");
  const [newName, setNewName] = useState("");
  const [newUsedFor, setNewUsedFor] = useState("");
  const [showAddColour, setShowAddColour] = useState(false);

  const [unit, setUnit] = useState<"cm" | "inch">("inch");
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [refPhotos, setRefPhotos] = useState<string[]>([]);

  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [neededBy, setNeededBy] = useState("");
  const [notes, setNotes] = useState("");
  const [createAccount, setCreateAccount] = useState(false);
  const [consent, setConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleAddColour = () => {
    const label = newName.trim() || newHex;
    setColours((prev) => [
      ...prev,
      { name: label, hex: newHex, usedFor: newUsedFor.trim() || "Custom Part" },
    ]);
    setNewName("");
    setNewUsedFor("");
    setShowAddColour(false);
  };

  const handlePhotoUpload = (files: FileList | null) => {
    if (!files) return;
    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setRefPhotos((prev) => [...prev, reader.result as string].slice(0, 4));
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const buildInquiryText = () => {
    const colourSummary = colours
      .map((c) => `${c.name} (${c.usedFor})`)
      .join(", ");
    const measSummary = measurementFields
      .filter((f) => measurements[f.key])
      .map((f) => `${f.label}: ${measurements[f.key]} ${unit}`)
      .join(" | ");

    const lines = [
      `Namaste ${config.businessName}!`,
      `Costume Inquiry: ${costume.name} (${costume.danceForm})`,
      `• Colours: ${colourSummary}`,
      `• Quantity: ${quantity}`,
      measSummary ? `• Measurements (${unit}): ${measSummary}` : "",
      `• Name: ${fullName || "-"}`,
      `• Email: ${email || "-"}`,
      `• Phone/WhatsApp: ${phone || "-"}`,
      city ? `• City / Country: ${city}` : "",
      neededBy ? `• Needed by: ${neededBy}` : "",
      notes ? `• Notes: ${notes}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-2xl border border-[#E8DEC8] bg-white p-5 sm:p-6 shadow-sm space-y-5"
    >
      {/* 1. Custom Colours ("+ Add a colour" + "Used for (e.g. Skirt, Blouse)") */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#1F1A1C]">
            Colours &amp; Garment Parts
          </span>
          <button
            type="button"
            onClick={() => setShowAddColour(!showAddColour)}
            className="inline-flex items-center gap-1 rounded-full border border-[#C89B3C] px-3 py-1 text-xs font-semibold text-[#8C6D2E] hover:bg-[#FAF7F2]"
          >
            <Plus className="h-3.5 w-3.5" /> Add a colour
          </button>
        </div>

        <div className="space-y-1.5">
          {colours.map((c, idx) => (
            <div
              key={`${c.name}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#EFE7D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-4 w-4 rounded-full border border-black/20 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-semibold text-[#1F1A1C] truncate">{c.name}</span>
                <span className="text-[#8C6D2E] truncate">&mdash; {c.usedFor}</span>
              </div>
              {colours.length > 1 && (
                <button
                  type="button"
                  onClick={() => setColours((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove colour"
                  className="text-[#8C6D2E] hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>

        {showAddColour && (
          <div className="rounded-xl border border-[#D8CBB3] bg-[#FAF7F2] p-3 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="color"
                value={newHex}
                onChange={(e) => setNewHex(e.target.value)}
                aria-label="Choose colour"
                className="h-9 w-11 cursor-pointer rounded border border-[#D8CBB3] bg-white"
              />
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Colour name (e.g. Golden)"
                className="flex-1 min-w-[130px] rounded-lg border border-[#D8CBB3] bg-white px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                value={newUsedFor}
                onChange={(e) => setNewUsedFor(e.target.value)}
                placeholder="Used for (e.g. Skirt, Blouse)"
                className="flex-1 min-w-[150px] rounded-lg border border-[#D8CBB3] bg-white px-3 py-1.5 text-xs"
              />
            </div>
            <button
              type="button"
              onClick={handleAddColour}
              className="rounded-lg bg-[#6B1D2F] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#4D1321]"
            >
              Add Colour to Inquiry
            </button>
          </div>
        )}
      </div>

      {/* 2. Measurements (cm / inch + A-H fields matching reference site) */}
      <div className="border-t border-[#F2ECE0] pt-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowMeasurements(!showMeasurements)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B1D2F]"
          >
            <Ruler className="h-4 w-4" /> Custom Measurements (A&ndash;H)
          </button>

          <div className="inline-flex rounded-full border border-[#D8CBB3] bg-[#FAF7F2] p-0.5 text-xs font-semibold">
            {(["cm", "inch"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`rounded-full px-3 py-1 transition-colors ${
                  unit === u ? "bg-[#6B1D2F] text-white" : "text-[#574F52]"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {showMeasurements && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {measurementFields.map((f) => (
              <label key={f.key} className="space-y-1">
                <span className="text-[11px] font-medium text-[#574F52]">
                  {f.label} ({unit})
                </span>
                <input
                  type="text"
                  value={measurements[f.key] ?? ""}
                  onChange={(e) =>
                    setMeasurements((prev) => ({ ...prev, [f.key]: e.target.value }))
                  }
                  placeholder={`Enter in ${unit}`}
                  className="w-full rounded-lg border border-[#D8CBB3] px-3 py-1.5 text-xs focus:outline-none focus:border-[#6B1D2F]"
                />
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 3. Reference Photos Upload */}
      <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#1F1A1C]">
            Reference Photos (Optional)
          </span>
          <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB3] px-3 py-1 text-xs font-semibold text-[#6B1D2F] hover:bg-[#FAF7F2]">
            <Upload className="h-3.5 w-3.5" /> Upload Photos
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handlePhotoUpload(e.target.files)}
            />
          </label>
        </div>
        {refPhotos.length > 0 && (
          <div className="flex gap-2">
            {refPhotos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Reference ${i + 1}`}
                className="h-12 w-12 rounded-lg object-cover border border-[#D8CBB3]"
              />
            ))}
          </div>
        )}
      </div>

      {/* 4. Contact & Delivery Details */}
      <div className="border-t border-[#F2ECE0] pt-4 space-y-3 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Full name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs focus:outline-none focus:border-[#6B1D2F]"
          />
          <input
            type="email"
            required
            placeholder="Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs focus:outline-none focus:border-[#6B1D2F]"
          />
          <input
            type="tel"
            required
            placeholder="Phone / WhatsApp *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs focus:outline-none focus:border-[#6B1D2F]"
          />
          <input
            type="text"
            placeholder="City / country"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs focus:outline-none focus:border-[#6B1D2F]"
          />
          <label className="space-y-1">
            <span className="text-[11px] text-[#574F52]">Needed by</span>
            <input
              type="date"
              value={neededBy}
              onChange={(e) => setNeededBy(e.target.value)}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-1.5 text-xs focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>
          <label className="space-y-1">
            <span className="text-[11px] text-[#574F52]">Quantity</span>
            <input
              type="number"
              min={1}
              max={200}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-1.5 text-xs focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>
        </div>

        <textarea
          rows={2}
          placeholder="Occasion, fabric preference, fitting notes…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs focus:outline-none focus:border-[#6B1D2F]"
        />

        <div className="space-y-1.5 text-xs text-[#4A4245]">
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={createAccount}
              onChange={(e) => setCreateAccount(e.target.checked)}
              className="mt-0.5"
            />
            <span>Create an account for me so I can track this inquiry.</span>
          </label>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            <span>I agree to be contacted about this inquiry. *</span>
          </label>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1D2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4D1321] transition-colors"
        >
          <Send className="h-4 w-4" /> Send inquiry
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp Inquiry
        </a>
      </div>

      {submitted && (
        <div className="rounded-xl border border-[#15803D]/30 bg-[#15803D]/10 p-4 text-xs text-[#14532D] space-y-1">
          <p className="font-bold">Inquiry Recorded! (Demo Preview)</p>
          <p>
            Thank you, {fullName || "Dancer"}! Your custom inquiry for{" "}
            <strong>{costume.name}</strong> (Qty: {quantity}) is ready. Click{" "}
            <strong>WhatsApp Inquiry</strong> to send all measurements directly.
          </p>
        </div>
      )}
    </form>
  );
}
