export const siteConfig = {
  businessName: "Radhey Shyam Costume Tailors",
  shortName: "Radhey Shyam",
  establishedYear: 1950,
  tagline:
    "Crafting Authentic Indian Classical, Folk & Contemporary Dance Costumes Since 1950",
  introText:
    "For over 75 years, our family workshop has tailored stage-ready Kathak, Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi, Folk, and Contemporary dance costumes with precision, comfort, and timeless artistry.",
  whatsappNumber: "919876543210", // Replace with your actual WhatsApp number (with country code, no +)
  phoneDisplay: "+91 98765 43210",
  email: "info@radheyshyamcostumes.com",
  address: "Old Market Heritage Lane, Jaipur / Delhi NCR, India",
  hours: "Mon – Sat: 10:00 AM – 8:00 PM IST",
  shippingNote: "Custom Tailoring & Worldwide Shipping for Soloists & Dance Academies",
};

export function assetPath(path: string): string {
  if (!path) return "";
  if (path.startsWith("data:") || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${base}${path}`;
}
