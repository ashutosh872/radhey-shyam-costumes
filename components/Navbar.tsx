"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { classicalForms, folkStates } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { config } = useSiteStore();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DEC8] bg-[#FAF7F2]/95 backdrop-blur">
      {/* Top Heritage Bar */}
      <div className="bg-[#6B1D2F] text-[#FAF7F2] text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide">
        Est. {config.establishedYear} &bull; {config.shippingNote}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand (never wraps awkwardly) */}
          <Link href="/" className="flex flex-col leading-tight shrink-0">
            <span className="font-serif text-base sm:text-lg xl:text-xl font-bold text-[#6B1D2F] tracking-tight whitespace-nowrap">
              {config.businessName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C6D2E] font-semibold whitespace-nowrap">
              Family Tailors Since {config.establishedYear}
            </span>
          </Link>

          {/* Desktop Navigation (clean, single-line, xl breakpoint so it never breaks on tablets/small laptops) */}
          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#1F1A1C]">
            <Link href="/" className="whitespace-nowrap hover:text-[#6B1D2F] transition-colors">
              Home
            </Link>

            {/* Classical Dropdown */}
            <div className="relative group">
              <Link
                href="/costumes?category=classical"
                className="inline-flex items-center gap-1 py-2 whitespace-nowrap hover:text-[#6B1D2F] transition-colors"
              >
                Classical <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full w-64 rounded-xl border border-[#E8DEC8] bg-white p-2 shadow-lg">
                {classicalForms.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/costumes?category=classical&form=${encodeURIComponent(item.name)}`}
                    className="block rounded-lg px-3 py-2 hover:bg-[#FAF7F2]"
                  >
                    <div className="font-semibold text-[#6B1D2F]">{item.name}</div>
                    <div className="text-xs text-[#6B6266]">{item.subtitle}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Folk by State Dropdown */}
            <div className="relative group">
              <Link
                href="/costumes?category=folk"
                className="inline-flex items-center gap-1 py-2 whitespace-nowrap hover:text-[#6B1D2F] transition-colors"
              >
                Folk Dance <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full w-72 rounded-xl border border-[#E8DEC8] bg-white p-3 shadow-lg grid grid-cols-1 gap-1">
                {folkStates.map((s) => (
                  <Link
                    key={s.state}
                    href={`/costumes?category=folk&state=${encodeURIComponent(s.state)}`}
                    className="flex items-center justify-between rounded-lg px-3 py-1.5 hover:bg-[#FAF7F2]"
                  >
                    <span className="font-semibold text-[#1F1A1C]">{s.state}</span>
                    <span className="text-xs text-[#8C6D2E]">{s.dances.join(", ")}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/costumes?category=contemporary"
              className="whitespace-nowrap hover:text-[#6B1D2F] transition-colors"
            >
              Contemporary
            </Link>
            <Link
              href="/custom-orders"
              className="whitespace-nowrap hover:text-[#6B1D2F] transition-colors"
            >
              Custom Orders
            </Link>
            <Link href="/about" className="whitespace-nowrap hover:text-[#6B1D2F] transition-colors">
              About
            </Link>
            <Link href="/contact" className="whitespace-nowrap hover:text-[#6B1D2F] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              href="/costumes"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F1A1C] hover:border-[#6B1D2F] transition-colors whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5 text-[#6B1D2F]" />
              Catalog
            </Link>
            <Link
              href="/admin"
              title="Edit Site & Upload Images (CMS)"
              className="inline-flex items-center gap-1 rounded-full border border-[#C89B3C] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#8C6D2E] hover:bg-[#EFE7D8] transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Edit Site
            </Link>
            <Link
              href="/custom-orders"
              className="rounded-full bg-[#6B1D2F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#4D1321] transition-colors whitespace-nowrap"
            >
              Send Inquiry
            </Link>
          </div>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="xl:hidden rounded-lg p-2 text-[#6B1D2F] hover:bg-[#EFE7D8]"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E8DEC8] bg-white px-4 py-4 space-y-2.5 text-sm shadow-md">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block font-medium py-1.5">
            Home
          </Link>
          <Link
            href="/costumes?category=classical"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5 text-[#6B1D2F]"
          >
            Indian Classical (Kathak, Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi)
          </Link>
          <Link
            href="/costumes?category=folk"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5 text-[#6B1D2F]"
          >
            Indian Folk Dance (State-wise)
          </Link>
          <Link
            href="/costumes?category=contemporary"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5"
          >
            Contemporary &amp; Fusion
          </Link>
          <Link
            href="/custom-orders"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5"
          >
            Custom &amp; Bulk Orders
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5"
          >
            About (Since {config.establishedYear})
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1.5"
          >
            Contact
          </Link>
          <div className="pt-2 border-t border-[#F2ECE0] flex flex-wrap gap-2">
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C] px-4 py-2 text-xs font-semibold text-[#8C6D2E]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Edit Site (GUI CMS)
            </Link>
            <Link
              href="/custom-orders"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center rounded-full bg-[#6B1D2F] px-4 py-2 text-xs font-semibold text-white"
            >
              Send Inquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
