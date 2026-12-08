"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useSiteStore } from "@/lib/site-store";

export default function ContactPage() {
  const { config } = useSiteStore();
  const waHref = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${config.businessName}! I would like to connect regarding dance costumes.`
  )}`;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
          Visit or Message Us
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#1F1A1C]">Contact Workshop</h1>
        <p className="text-sm text-[#574F52]">
          Reach out for costume inquiries, fabric samples, custom measurements, or academy bulk
          orders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#6B1D2F]">{config.businessName}</h2>
          <div className="space-y-3 text-sm text-[#4A4245]">
            <p className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#C89B3C] shrink-0 mt-1" />
              <span>{config.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#C89B3C] shrink-0" />
              <span>{config.phoneDisplay}</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#C89B3C] shrink-0" />
              <span>{config.email}</span>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-[#C89B3C] shrink-0" />
              <span>{config.hours}</span>
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#6B1D2F] text-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-[#E6C36E]">
              Instant WhatsApp Consultation
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Send us a reference photo, dance form, and performance date on WhatsApp for fast
              colour &amp; stitching guidance.
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
