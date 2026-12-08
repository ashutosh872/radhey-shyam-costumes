"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { classicalForms, folkStates, type MainCategory } from "@/lib/catalog";
import { useSiteStore } from "@/lib/site-store";
import { CostumeCard } from "@/components/CostumeCard";

function CatalogContent() {
  const { costumes } = useSiteStore();
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("category") as MainCategory | null) ?? "all";
  const initialForm = searchParams.get("form") ?? "all";
  const initialState = searchParams.get("state") ?? "all";
  const initialQ = searchParams.get("q") ?? "";

  const [category, setCategory] = useState<string>(initialCat);
  const [danceForm, setDanceForm] = useState<string>(initialForm);
  const [stateFilter, setStateFilter] = useState<string>(initialState);
  const [query, setQuery] = useState(initialQ);

  useEffect(() => {
    setCategory(initialCat);
    setDanceForm(initialForm);
    setStateFilter(initialState);
    setQuery(initialQ);
  }, [initialCat, initialForm, initialState, initialQ]);

  const filtered = useMemo(() => {
    return costumes.filter((c) => {
      if (category !== "all" && c.mainCategory !== category) return false;
      if (danceForm !== "all" && c.danceForm.toLowerCase() !== danceForm.toLowerCase()) {
        return false;
      }
      if (stateFilter !== "all" && c.state?.toLowerCase() !== stateFilter.toLowerCase()) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${c.name} ${c.danceForm} ${c.state ?? ""} ${c.fabric} ${c.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, danceForm, stateFilter, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2">
        <nav className="text-xs text-[#8C6D2E] font-medium">
          Home / Costumes
          {category !== "all" ? ` / ${category}` : ""}
          {danceForm !== "all" ? ` / ${danceForm}` : ""}
          {stateFilter !== "all" ? ` / ${stateFilter}` : ""}
        </nav>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A1C] capitalize">
            {danceForm !== "all"
              ? `${danceForm} Costumes`
              : stateFilter !== "all"
                ? `${stateFilter} Folk Costumes`
                : category === "all"
                  ? "All Dance Costumes"
                  : `${category} Dance Costumes`}
          </h1>
          <span className="text-xs text-[#574F52]">
            Showing {filtered.length} {filtered.length === 1 ? "costume" : "costumes"}
          </span>
        </div>
        <p className="text-sm text-[#574F52] max-w-2xl">
          Browse our Classical, State-wise Folk, and Contemporary dancewear. Every design can
          be tailored in custom colours and measurements—select any costume to send an inquiry.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Costumes" },
            { id: "classical", label: "Indian Classical" },
            { id: "folk", label: "Indian Folk" },
            { id: "contemporary", label: "Contemporary" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCategory(tab.id);
                setDanceForm("all");
                setStateFilter("all");
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                category === tab.id
                  ? "bg-[#6B1D2F] text-white"
                  : "bg-[#FAF7F2] text-[#1F1A1C] hover:bg-[#EFE7D8]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-[#8C6D2E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Kathak, Kasavu, Garba..."
              className="w-full rounded-xl border border-[#D8CBB3] pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-[#6B1D2F]"
            />
          </div>

          <select
            value={danceForm}
            onChange={(e) => setDanceForm(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#6B1D2F]"
          >
            <option value="all">All Dance Forms</option>
            {classicalForms.map((f) => (
              <option key={f.slug} value={f.name}>
                {f.name}
              </option>
            ))}
            <option value="Garba">Garba</option>
            <option value="Bihu">Bihu</option>
            <option value="Lavani">Lavani</option>
            <option value="Bhangra / Giddha">Bhangra / Giddha</option>
            <option value="Ghoomar">Ghoomar</option>
            <option value="Contemporary">Contemporary</option>
          </select>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#6B1D2F]"
          >
            <option value="all">All States (Folk)</option>
            {folkStates.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E8DEC8] bg-white p-10 text-center space-y-2">
          <p className="font-serif text-xl font-bold text-[#6B1D2F]">
            No matching costumes found
          </p>
          <p className="text-sm text-[#574F52]">
            Try clearing your filters, or send us a custom costume inquiry!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <CostumeCard key={c.slug} costume={c} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CostumesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#574F52]">
          Loading costume catalog...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
