"use client";

import { useState } from "react";
import { Plus, Check, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { Costume } from "@/lib/catalog";

const standardSizes = ["Kids (6-10 yrs)", "S", "M", "L", "XL", "XXL", "Custom Measurements"];

export function InquiryPanel({ costume }: { costume: Costume }) {
  const [colors, setColors] = useState(costume.defaultColors);
  const [selectedColor, setSelectedColor] = useState(costume.defaultColors[0]?.name ?? "");
  const [showAddColor, setShowAddColor] = useState(false);
  const [customColorName, setCustomColorName] = useState("");
  const [customColorHex, setCustomColorHex] = useState("#7F1D1D");

  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [length, setLength] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAddColor = () => {
    const trimmed = customColorName.trim();
    if (!trimmed) return;
    const newColor = { name: trimmed, hex: customColorHex };
    setColors((prev) => [...prev, newColor]);
    setSelectedColor(trimmed);
    setCustomColorName("");
    setShowAddColor(false);
  };

  const buildInquiryText = () => {
    const lines = [
      `Namaste ${siteConfig.businessName}!`,
      `I would like to send an inquiry for:`,
      `• Costume: ${costume.name} (${costume.danceForm})`,
      `• Colour: ${selectedColor}`,
      `• Size: ${size}`,
      `• Quantity: ${quantity}`,
    ];
    if (size === "Custom Measurements") {
      lines.push(
        `• Measurements: Chest ${chest || "-"}", Waist ${waist || "-"}", Length ${length || "-"}"`
      );
    }
    if (customerName) lines.push(`• Name: ${customerName}`);
    if (phone) lines.push(`• Phone: ${phone}`);
    if (notes) lines.push(`• Notes: ${notes}`);
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E8DEC8] bg-white p-6 shadow-sm space-y-5"
    >
      <div className="flex items-center justify-between border-b border-[#F2ECE0] pb-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#6B1D2F]">
            Customize &amp; Send Inquiry
          </h2>
          <p className="text-xs text-[#6B6266]">
            No online payment required &bull; Direct tailoring quote from our workshop
          </p>
        </div>
      </div>

      {/* Colour Selector + "+ Add a colour" (matching vastravinyas.com feature) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-[#1F1A1C]">
            Select Colour: <span className="text-[#6B1D2F]">{selectedColor}</span>
          </label>
          <button
            type="button"
            onClick={() => setShowAddColor(!showAddColor)}
            className="inline-flex items-center gap-1 rounded-full border border-[#C89B3C] px-3 py-1 text-xs font-semibold text-[#8C6D2E] hover:bg-[#FAF7F2] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" /> Add a colour
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {colors.map((c) => {
            const active = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColor(c.name)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-[#6B1D2F] bg-[#6B1D2F]/5 text-[#6B1D2F] font-semibold"
                    : "border-[#E8DEC8] bg-white text-[#1F1A1C] hover:border-[#C89B3C]"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
                {active && <Check className="h-3 w-3" />}
              </button>
            );
          })}
        </div>

        {showAddColor && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#FAF7F2] p-3 border border-[#E8DEC8]">
            <input
              type="color"
              value={customColorHex}
              onChange={(e) => setCustomColorHex(e.target.value)}
              aria-label="Pick custom colour"
              className="h-8 w-10 cursor-pointer rounded border border-[#D8CBB3] bg-white"
            />
            <input
              type="text"
              value={customColorName}
              onChange={(e) => setCustomColorName(e.target.value)}
              placeholder="e.g., Rani Pink & Gold"
              className="flex-1 min-w-[160px] rounded-lg border border-[#D8CBB3] bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#6B1D2F]"
            />
            <button
              type="button"
              onClick={handleAddColor}
              className="rounded-lg bg-[#6B1D2F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#4D1321]"
            >
              Add Colour
            </button>
          </div>
        )}
      </div>

      {/* Size & Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-sm font-semibold text-[#1F1A1C]">Size / Fit</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full rounded-xl border border-[#D8CBB3] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
          >
            {standardSizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-[#1F1A1C]">Quantity</label>
          <input
            type="number"
            min={1}
            max={200}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="w-full rounded-xl border border-[#D8CBB3] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
          />
        </div>
      </div>

      {/* Custom Measurements */}
      {size === "Custom Measurements" && (
        <div className="rounded-xl bg-[#FAF7F2] p-4 border border-[#E8DEC8] space-y-2.5">
          <p className="text-xs font-semibold text-[#6B1D2F]">
            Enter Measurements (in inches)
          </p>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="Chest (in)"
              value={chest}
              onChange={(e) => setChest(e.target.value)}
              className="rounded-lg border border-[#D8CBB3] bg-white px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Waist (in)"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              className="rounded-lg border border-[#D8CBB3] bg-white px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Full Length (in)"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="rounded-lg border border-[#D8CBB3] bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>
      )}

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Your Name / Dance Academy"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
        />
        <input
          type="tel"
          required
          placeholder="Phone / WhatsApp Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
        />
      </div>

      <textarea
        rows={2}
        placeholder="Any special border, sleeve, or performance date notes..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
      />

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1D2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4D1321] transition-colors"
        >
          <Send className="h-4 w-4" /> Send Inquiry
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
        >
          <MessageCircle className="h-4 w-4" /> Send on WhatsApp
        </a>
      </div>

      {submitted && (
        <div className="rounded-xl border border-[#15803D]/30 bg-[#15803D]/10 p-4 text-xs text-[#14532D] space-y-1">
          <p className="font-bold">Inquiry Ready! (Demo Preview)</p>
          <p>
            Thank you, {customerName || "Dancer"}! Your inquiry for{" "}
            <strong>{costume.name}</strong> ({selectedColor}, {size}, Qty: {quantity}) has been
            recorded. Click <strong>Send on WhatsApp</strong> for instant workshop response.
          </p>
        </div>
      )}
    </form>
  );
}
