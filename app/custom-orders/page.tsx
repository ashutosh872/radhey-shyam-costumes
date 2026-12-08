"use client";

import { useState } from "react";
import { Ruler, Users, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function CustomOrdersPage() {
  const [name, setName] = useState("");
  const [academy, setAcademy] = useState("");
  const [phone, setPhone] = useState("");
  const [danceForm, setDanceForm] = useState("Kathak");
  const [qty, setQty] = useState("1");
  const [colorPref, setColorPref] = useState("");
  const [measurements, setMeasurements] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const waMessage = encodeURIComponent(
    `Namaste ${siteConfig.businessName}!\nCustom / Group Order Inquiry:\n• Name: ${name}\n• Academy: ${academy || "-"}\n• Phone: ${phone}\n• Dance Form: ${danceForm}\n• Quantity: ${qty}\n• Colours: ${colorPref || "Standard"}\n• Measurements/Notes: ${measurements || "-"}`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
          Made-to-Measure Tailoring
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A1C]">
          Custom &amp; Academy Bulk Orders
        </h1>
        <p className="text-sm text-[#574F52] leading-relaxed">
          Whether you need a single stage costume stitched to your exact measurements or 50+
          matching costumes for a dance academy annual day, our family workshop has handled
          custom tailoring since 1950.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Measurement Guide */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#6B1D2F]">
              <Ruler className="h-5 w-5" />
              <h2 className="font-serif text-xl font-bold">How to Measure (Inches)</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#4A4245]">
              <li>
                <strong className="text-[#1F1A1C]">1. Chest / Bust:</strong> Measure around the
                fullest part comfortably.
              </li>
              <li>
                <strong className="text-[#1F1A1C]">2. Waist:</strong> Measure around the natural
                waistline (where lehenga/dhoti sits).
              </li>
              <li>
                <strong className="text-[#1F1A1C]">3. Hip:</strong> Measure around the widest
                part of the hips.
              </li>
              <li>
                <strong className="text-[#1F1A1C]">4. Full Length:</strong> From shoulder to
                ankle (Kathak Anarkali) or waist to ankle (Lehenga/Dhoti).
              </li>
              <li>
                <strong className="text-[#1F1A1C]">5. Blouse &amp; Sleeve:</strong> Shoulder
                width, blouse length, and sleeve length.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#6B1D2F] text-white p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#E6C36E]">
              <Users className="h-5 w-5" />
              <h3 className="font-serif text-lg font-bold">Academy &amp; Group Discounts</h3>
            </div>
            <p className="text-sm text-white/85">
              Special workshop pricing and colour-matched fabric dyeing for orders of 5 or more
              costumes.
            </p>
          </div>
        </div>

        {/* Custom Inquiry Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="lg:col-span-7 rounded-2xl border border-[#E8DEC8] bg-white p-6 sm:p-8 space-y-4 shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-[#6B1D2F]">
            Send Custom / Group Inquiry
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
            <input
              type="text"
              placeholder="Dance Academy / School (Optional)"
              value={academy}
              onChange={(e) => setAcademy(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
            <input
              type="tel"
              required
              placeholder="WhatsApp / Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
            <select
              value={danceForm}
              onChange={(e) => setDanceForm(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            >
              <option>Kathak</option>
              <option>Bharatanatyam</option>
              <option>Kuchipudi</option>
              <option>Mohiniyattam</option>
              <option>Odissi</option>
              <option>Indian Folk Dance</option>
              <option>Contemporary / Fusion</option>
            </select>
            <input
              type="number"
              min={1}
              placeholder="Estimated Quantity"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
            <input
              type="text"
              placeholder="Preferred Colour Combination"
              value={colorPref}
              onChange={(e) => setColorPref(e.target.value)}
              className="rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
          </div>

          <textarea
            rows={4}
            placeholder="Share measurements (Chest, Waist, Hip, Length) or group size breakdown..."
            value={measurements}
            onChange={(e) => setMeasurements(e.target.value)}
            className="w-full rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6B1D2F]"
          />

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1D2F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4D1321]"
            >
              <Send className="h-4 w-4" /> Submit Inquiry
            </button>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" /> Send via WhatsApp
            </a>
          </div>

          {submitted && (
            <div className="rounded-xl border border-[#15803D]/30 bg-[#15803D]/10 p-4 text-xs text-[#14532D]">
              Thank you, {name}! Your custom order inquiry has been prepared (demo preview). Use{" "}
              <strong>Send via WhatsApp</strong> to message our tailors directly.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
