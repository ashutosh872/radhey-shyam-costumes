import { siteConfig } from "@/lib/site-config";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1D2F]">
        Terms of Service
      </h1>
      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 sm:p-8 space-y-4 text-sm text-[#4A4245] leading-relaxed">
        <p>
          All costumes crafted by <strong>{siteConfig.businessName}</strong> (Since{" "}
          {siteConfig.establishedYear}) are tailored to order based on the colours, fabrics,
          and measurements confirmed during your inquiry consultation.
        </p>
        <p>
          Production timelines vary by solo vs. academy group quantity. Final delivery dates
          and shipping terms are confirmed directly with our workshop before stitching begins.
        </p>
      </div>
    </div>
  );
}
