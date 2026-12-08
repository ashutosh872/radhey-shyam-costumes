"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Upload, RotateCcw, Download, Check, ExternalLink } from "lucide-react";
import { useSiteStore } from "@/lib/site-store";
import { assetPath } from "@/lib/site-config";
import type { Costume, MainCategory } from "@/lib/catalog";

export default function AdminCmsPage() {
  const { config, costumes, updateConfig, updateCostumes, resetAll } = useSiteStore();
  const [tab, setTab] = useState<"site" | "costumes">("costumes");
  const [savedMsg, setSavedMsg] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(costumes[0]?.slug ?? "");

  const activeCostume = costumes.find((c) => c.slug === selectedSlug) ?? costumes[0];

  const notify = (msg: string) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleCostumeChange = (slug: string, patch: Partial<Costume>) => {
    updateCostumes(costumes.map((c) => (c.slug === slug ? { ...c, ...patch } : c)));
  };

  const handleImageUpload = (slug: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleCostumeChange(slug, { image: reader.result });
        notify("Image uploaded & saved!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCostume = () => {
    const newSlug = `custom-costume-${Date.now()}`;
    const newItem: Costume = {
      slug: newSlug,
      name: "New Custom Dance Costume",
      mainCategory: "classical",
      danceForm: "Kathak",
      shortDescription: "Custom-tailored stage costume from our family workshop.",
      description: "Crafted to your measurements and preferred colour palette.",
      fabric: "Pure Silk / Georgette",
      includes: ["Main Costume", "Dupatta / Drape"],
      defaultColors: [{ name: "Royal Maroon", hex: "#6B1D2F" }],
      accentGradient: "from-[#6B1D2F] via-[#8E2940] to-[#C89B3C]",
      featured: true,
    };
    updateCostumes([newItem, ...costumes]);
    setSelectedSlug(newSlug);
    notify("New costume added!");
  };

  const handleDeleteCostume = (slug: string) => {
    const next = costumes.filter((c) => c.slug !== slug);
    updateCostumes(next);
    if (selectedSlug === slug) setSelectedSlug(next[0]?.slug ?? "");
    notify("Costume removed.");
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ config, costumes }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "radhey-shyam-cms-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DEC8] pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#8C6D2E]">
            No-Code Visual Editor
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#6B1D2F]">
            Website GUI CMS Studio
          </h1>
          <p className="text-xs text-[#574F52] mt-1">
            Edit text, upload or remove costume images, and update details directly without code.
            Changes preview live across the site!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#6B1D2F] px-4 py-2 text-xs font-semibold text-[#6B1D2F] hover:bg-white"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Live Site
          </Link>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB3] bg-white px-4 py-2 text-xs font-semibold text-[#1F1A1C] hover:border-[#6B1D2F]"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button
            type="button"
            onClick={() => {
              resetAll();
              notify("Reset to default demo data.");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
          </button>
        </div>
      </div>

      {savedMsg && (
        <div className="inline-flex items-center gap-2 rounded-xl bg-[#15803D]/10 border border-[#15803D]/30 px-4 py-2 text-xs font-semibold text-[#14532D]">
          <Check className="h-4 w-4" /> {savedMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("costumes")}
          className={`rounded-full px-5 py-2 text-xs font-bold transition-colors ${
            tab === "costumes"
              ? "bg-[#6B1D2F] text-white"
              : "bg-white border border-[#E8DEC8] text-[#1F1A1C]"
          }`}
        >
          Costumes &amp; Images ({costumes.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("site")}
          className={`rounded-full px-5 py-2 text-xs font-bold transition-colors ${
            tab === "site"
              ? "bg-[#6B1D2F] text-white"
              : "bg-white border border-[#E8DEC8] text-[#1F1A1C]"
          }`}
        >
          Business Info, About &amp; Contact
        </button>
      </div>

      {tab === "site" ? (
        <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-4 max-w-3xl">
          <h2 className="font-serif text-xl font-bold text-[#1F1A1C]">
            Edit Site Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">Business Name</span>
              <input
                type="text"
                value={config.businessName}
                onChange={(e) => {
                  updateConfig({ ...config, businessName: e.target.value });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">Established Year</span>
              <input
                type="number"
                value={config.establishedYear}
                onChange={(e) => {
                  updateConfig({ ...config, establishedYear: Number(e.target.value) || 1950 });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">
                WhatsApp Number (with country code, no +)
              </span>
              <input
                type="text"
                value={config.whatsappNumber}
                onChange={(e) => {
                  updateConfig({ ...config, whatsappNumber: e.target.value });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">Phone Display</span>
              <input
                type="text"
                value={config.phoneDisplay}
                onChange={(e) => {
                  updateConfig({ ...config, phoneDisplay: e.target.value });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">Email</span>
              <input
                type="email"
                value={config.email}
                onChange={(e) => {
                  updateConfig({ ...config, email: e.target.value });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[#574F52]">Hours</span>
              <input
                type="text"
                value={config.hours}
                onChange={(e) => {
                  updateConfig({ ...config, hours: e.target.value });
                  notify("Saved!");
                }}
                className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
              />
            </label>
          </div>
          <label className="block space-y-1 text-sm">
            <span className="text-xs font-semibold text-[#574F52]">Workshop Address</span>
            <input
              type="text"
              value={config.address}
              onChange={(e) => {
                updateConfig({ ...config, address: e.target.value });
                notify("Saved!");
              }}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-xs font-semibold text-[#574F52]">Homepage Intro Text</span>
            <textarea
              rows={3}
              value={config.introText}
              onChange={(e) => {
                updateConfig({ ...config, introText: e.target.value });
                notify("Saved!");
              }}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-xs font-semibold text-[#574F52]">About Us Story</span>
            <textarea
              rows={4}
              value={config.aboutStory}
              onChange={(e) => {
                updateConfig({ ...config, aboutStory: e.target.value });
                notify("Saved!");
              }}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
            />
          </label>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Costume List */}
          <div className="lg:col-span-4 rounded-2xl border border-[#E8DEC8] bg-white p-4 space-y-3">
            <button
              type="button"
              onClick={handleAddCostume}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B1D2F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#4D1321]"
            >
              <Plus className="h-4 w-4" /> Add New Costume
            </button>

            <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
              {costumes.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setSelectedSlug(c.slug)}
                  className={`w-full text-left rounded-xl px-3 py-2.5 text-xs border transition-colors ${
                    activeCostume?.slug === c.slug
                      ? "border-[#6B1D2F] bg-[#FAF7F2] font-semibold text-[#6B1D2F]"
                      : "border-transparent hover:bg-[#FAF7F2]"
                  }`}
                >
                  <div className="truncate">{c.name}</div>
                  <div className="text-[11px] text-[#8C6D2E]">
                    {c.danceForm} &bull; {c.mainCategory}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Costume Editor */}
          {activeCostume && (
            <div className="lg:col-span-8 rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#F2ECE0] pb-3">
                <h2 className="font-serif text-xl font-bold text-[#1F1A1C]">
                  Edit: {activeCostume.name}
                </h2>
                <button
                  type="button"
                  onClick={() => handleDeleteCostume(activeCostume.slug)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>

              {/* Image Upload / Remove */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center rounded-xl bg-[#FAF7F2] p-4 border border-[#E8DEC8]">
                <div className="h-28 w-28 rounded-xl overflow-hidden bg-white border border-[#D8CBB3] shrink-0 flex items-center justify-center">
                  {activeCostume.image ? (
                    <img
                      src={assetPath(activeCostume.image)}
                      alt={activeCostume.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] text-[#8C6D2E] text-center px-2">No image</span>
                  )}
                </div>

                <div className="space-y-2 flex-1">
                  <p className="text-xs font-bold text-[#1F1A1C]">Costume Photo</p>
                  <div className="flex flex-wrap gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#6B1D2F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4D1321]">
                      <Upload className="h-3.5 w-3.5" /> Upload New Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(activeCostume.slug, e.target.files?.[0])
                        }
                      />
                    </label>
                    {activeCostume.image && (
                      <button
                        type="button"
                        onClick={() => {
                          handleCostumeChange(activeCostume.slug, { image: undefined });
                          notify("Image removed.");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <label className="space-y-1">
                  <span className="text-xs font-semibold text-[#574F52]">Costume Name</span>
                  <input
                    type="text"
                    value={activeCostume.name}
                    onChange={(e) => {
                      handleCostumeChange(activeCostume.slug, { name: e.target.value });
                      notify("Saved!");
                    }}
                    className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-semibold text-[#574F52]">Main Category</span>
                  <select
                    value={activeCostume.mainCategory}
                    onChange={(e) => {
                      handleCostumeChange(activeCostume.slug, {
                        mainCategory: e.target.value as MainCategory,
                      });
                      notify("Saved!");
                    }}
                    className="w-full rounded-xl border border-[#D8CBB3] bg-white px-3 py-2"
                  >
                    <option value="classical">Indian Classical</option>
                    <option value="folk">Indian Folk</option>
                    <option value="contemporary">Contemporary</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-semibold text-[#574F52]">Dance Form</span>
                  <input
                    type="text"
                    value={activeCostume.danceForm}
                    onChange={(e) => {
                      handleCostumeChange(activeCostume.slug, { danceForm: e.target.value });
                      notify("Saved!");
                    }}
                    className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-semibold text-[#574F52]">Fabric</span>
                  <input
                    type="text"
                    value={activeCostume.fabric}
                    onChange={(e) => {
                      handleCostumeChange(activeCostume.slug, { fabric: e.target.value });
                      notify("Saved!");
                    }}
                    className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-sm">
                <span className="text-xs font-semibold text-[#574F52]">Short Description</span>
                <input
                  type="text"
                  value={activeCostume.shortDescription}
                  onChange={(e) => {
                    handleCostumeChange(activeCostume.slug, { shortDescription: e.target.value });
                    notify("Saved!");
                  }}
                  className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
                />
              </label>

              <label className="block space-y-1 text-sm">
                <span className="text-xs font-semibold text-[#574F52]">Full Description</span>
                <textarea
                  rows={3}
                  value={activeCostume.description}
                  onChange={(e) => {
                    handleCostumeChange(activeCostume.slug, { description: e.target.value });
                    notify("Saved!");
                  }}
                  className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2"
                />
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={Boolean(activeCostume.featured)}
                  onChange={(e) => {
                    handleCostumeChange(activeCostume.slug, { featured: e.target.checked });
                    notify("Saved!");
                  }}
                />
                Show in Homepage Featured Section
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
