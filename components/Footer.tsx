import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { classicalForms } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#E8DEC8] bg-[#1F1A1C] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <div className="font-serif text-2xl font-bold text-[#E6C36E]">
            {siteConfig.businessName}
          </div>
          <p className="text-sm text-[#D6CEC2] max-w-md leading-relaxed">
            {siteConfig.introText}
          </p>
          <p className="text-xs text-[#C89B3C] font-semibold uppercase tracking-widest">
            Heritage Family Tailoring Since {siteConfig.establishedYear}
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
          <p>{siteConfig.address}</p>
          <p>Phone / WhatsApp: {siteConfig.phoneDisplay}</p>
          <p>Email: {siteConfig.email}</p>
          <p className="text-xs text-[#A89F96] pt-1">{siteConfig.hours}</p>
          <div className="pt-2">
            <Link
              href="/custom-orders"
              className="inline-block rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-bold text-[#1F1A1C] hover:bg-[#E6C36E] transition-colors"
            >
              Send Custom / Group Inquiry
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-[#A89F96]">
        &copy; {siteConfig.establishedYear}&ndash;2026 {siteConfig.businessName}. Catalog &amp;
        Inquiry Showcase.
      </div>
    </footer>
  );
}
