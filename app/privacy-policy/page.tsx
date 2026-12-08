import { siteConfig } from "@/lib/site-config";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1D2F]">
        Privacy Policy
      </h1>
      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 sm:p-8 space-y-4 text-sm text-[#4A4245] leading-relaxed">
        <p>
          <strong>{siteConfig.businessName}</strong> respects your privacy. Information
          submitted through our costume inquiry forms (name, phone/WhatsApp, email, and body
          measurements) is used solely to prepare your tailoring quote and stitch your custom
          dancewear.
        </p>
        <p>
          We never sell or share your personal details with third parties. For questions,
          contact us at <strong>{siteConfig.email}</strong>.
        </p>
      </div>
    </div>
  );
}
