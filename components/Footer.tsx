"use client";

import Link from "next/link";
import { classicalForms } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";

export function Footer() {
  const { config } = useSiteStore();

  return (
    <footer className="border-t border-[#E8DEC8] bg-[#1F1A1C] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="sm:col-span-2 space-y-3">
          <div className="font-serif text-2xl font-bold text-[#E6C36E]">
            {config.businessName}
          </div>
          <p className="text-sm text-[#D6CEC2] max-w-md leading-relaxed">
            {config.introText}
          </p>
          <p className="text-xs text-[#C89B3C] font-semibold uppercase tracking-widest">
            Heritage Family Tailoring Since {config.establishedYear}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-base font-semibold text-[#E6C36E] mb-3">
            Dance Categories
          </h3>
          <ul className="space-y-2 text-sm text-[#D6CEC2]">
            {classicalForms.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/costumes?category=classical&form=${encodeURIComponent(c.name)}`}
                  className="hover:text-white transition-colors"
                >
                  {c.name} Costumes
                </Link>
              </li>
            ))}
            <li>
              <Link href="/costumes?category=folk" className="hover:text-white transition-colors">
                Indian Folk Dance (All States)
              </Link>
            </li>
            <li>
              <Link
                href="/costumes?category=contemporary"
                className="hover:text-white transition-colors"
              >
                Contemporary &amp; Fusion
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2 text-sm text-[#D6CEC2]">
          <h3 className="font-serif text-base font-semibold text-[#E6C36E] mb-3">
            Workshop &amp; Inquiries
          </h3>
          <p>{config.address}</p>
          <p>Phone / WhatsApp: {config.phoneDisplay}</p>
          <p>Email: {config.email}</p>
          <p className="text-xs text-[#A89F96] pt-1">{config.hours}</p>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              href="/custom-orders"
              className="inline-block rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-bold text-[#1F1A1C] hover:bg-[#E6C36E] transition-colors"
            >
              Send Custom Inquiry
            </Link>
            <Link
              href="/admin"
              className="inline-block rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              GUI CMS Editor
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#A89F96] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span>
          &copy; {config.establishedYear}&ndash;2026 {config.businessName}.
        </span>
        <Link href="/about" className="hover:text-white">About Us</Link>
        <Link href="/contact" className="hover:text-white">Contact</Link>
        <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
        <Link href="/terms" className="hover:text-white">Terms of Service</Link>
      </div>
    </footer>
  );
}
