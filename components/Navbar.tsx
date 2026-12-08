"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { classicalForms, folkStates } from "@/lib/catalog";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DEC8] bg-[#FAF7F2]/95 backdrop-blur">
      {/* Top Heritage Bar */}
      <div className="bg-[#6B1D2F] text-[#FAF7F2] text-xs py-1.5 px-4 text-center tracking-wide">
        Est. {siteConfig.establishedYear} &bull; {siteConfig.shippingNote}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex flex-col leading-tight">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#6B1D2F] tracking-tight">
              {siteConfig.businessName}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#8C6D2E] font-semibold">
              Family Tailors Since {siteConfig.establishedYear}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#1F1A1C]">
            <Link href="/" className="hover:text-[#6B1D2F] transition-colors">
              Home
            </Link>

            {/* Classical Dropdown */}
            <div className="relative group">
              <Link
                href="/costumes?category=classical"
                className="inline-flex items-center gap-1 py-2 hover:text-[#6B1D2F] transition-colors"
              >
                Indian Classical <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full w-60 rounded-xl border border-[#E8DEC8] bg-white p-2 shadow-lg">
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
                className="inline-flex items-center gap-1 py-2 hover:text-[#6B1D2F] transition-colors"
              >
                Indian Folk <ChevronDown className="h-3.5 w-3.5" />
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
              className="hover:text-[#6B1D2F] transition-colors"
            >
              Contemporary
            </Link>
            <Link href="/custom-orders" className="hover:text-[#6B1D2F] transition-colors">
              Custom &amp; Bulk Orders
            </Link>
            <Link href="/about" className="hover:text-[#6B1D2F] transition-colors">
              About (Since 1950)
            </Link>
            <Link href="/contact" className="hover:text-[#6B1D2F] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/costumes"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F1A1C] hover:border-[#6B1D2F] transition-colors"
            >
              <Search className="h-3.5 w-3.5 text-[#6B1D2F]" />
              Browse Catalog
            </Link>
            <Link
              href="/custom-orders"
              className="rounded-full bg-[#6B1D2F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4D1321] transition-colors"
            >
              Send Inquiry
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden rounded-lg p-2 text-[#6B1D2F] hover:bg-[#EFE7D8]"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E8DEC8] bg-white px-4 py-4 space-y-3 text-sm">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block font-medium py-1">
            Home
          </Link>
          <Link
            href="/costumes?category=classical"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1 text-[#6B1D2F]"
          >
            Indian Classical (Kathak, Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi)
          </Link>
          <Link
            href="/costumes?category=folk"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1 text-[#6B1D2F]"
          >
            Indian Folk Dance (State-wise)
          </Link>
          <Link
            href="/costumes?category=contemporary"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1"
          >
            Contemporary &amp; Fusion
          </Link>
          <Link
            href="/custom-orders"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1"
          >
            Custom &amp; Bulk Orders
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1"
          >
            About (Since 1950)
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block font-medium py-1"
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
