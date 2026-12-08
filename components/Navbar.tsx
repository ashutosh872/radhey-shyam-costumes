"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Search, User } from "lucide-react";
import { classicalForms, folkStates } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";
import { AuthModal, type DemoUser } from "@/components/AuthModal";

const AUTH_KEY = "rsct_demo_user_v1";

export function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const { config } = useSiteStore();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const handleLogin = (u: DemoUser) => {
    setUser(u);
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(u));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/costumes?q=${encodeURIComponent(q)}` : "/costumes");
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E8DEC8] bg-[#FAF7F2]/95 backdrop-blur">
        {/* Top Heritage Bar */}
        <div className="bg-[#6B1D2F] text-[#FAF7F2] text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide">
          Est. {config.establishedYear} &bull; {config.shippingNote}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand */}
            <Link href="/" className="flex flex-col leading-tight shrink-0">
              <span className="font-serif text-base sm:text-lg xl:text-xl font-bold text-[#6B1D2F] tracking-tight whitespace-nowrap">
                {config.businessName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C6D2E] font-semibold whitespace-nowrap">
                Family Tailors Since {config.establishedYear}
              </span>
            </Link>

            {/* Clean Category-Only Desktop Navigation (matching vastravinyas.com) */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1F1A1C]">
              {/* Classical Dropdown */}
              <div className="relative group">
                <Link
                  href="/costumes?category=classical"
                  className="inline-flex items-center gap-1 py-2 whitespace-nowrap hover:text-[#6B1D2F] transition-colors"
                >
                  Indian Classical <ChevronDown className="h-3.5 w-3.5" />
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
            </nav>

            {/* Right Icons + Inquiry CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search Costumes"
                title="Search Costumes"
                className="rounded-full p-2 text-[#1F1A1C] hover:bg-[#EFE7D8] hover:text-[#6B1D2F] transition-colors"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                aria-label="Sign In / Account"
                title={user ? `Signed in as ${user.name}` : "Sign In / Sign Up"}
                className="inline-flex items-center gap-1.5 rounded-full p-2 text-[#1F1A1C] hover:bg-[#EFE7D8] hover:text-[#6B1D2F] transition-colors"
              >
                <User className="h-5 w-5" />
                {user && (
                  <span className="hidden sm:inline text-xs font-semibold text-[#6B1D2F]">
                    {user.name}
                  </span>
                )}
              </button>

              <Link
                href="/custom-orders"
                className="hidden sm:inline-flex items-center rounded-full bg-[#6B1D2F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4D1321] transition-colors whitespace-nowrap"
              >
                Send Inquiry
              </Link>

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

          {/* Expandable Search Bar */}
          {searchOpen && (
            <form
              onSubmit={handleSearchSubmit}
              className="border-t border-[#E8DEC8] py-3 flex items-center gap-2"
            >
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Kathak, Bharatanatyam, Garba, Kasavu..."
                className="flex-1 rounded-full border border-[#D8CBB3] bg-white px-4 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4D1321]"
              >
                Search
              </button>
            </form>
          )}
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E8DEC8] bg-white px-4 py-4 space-y-2.5 text-sm shadow-md">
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
              Custom Orders
            </Link>
          </div>
        )}
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </>
  );
}
