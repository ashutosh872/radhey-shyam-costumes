"use client";

import { useState } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import type { Costume } from "@/lib/catalog";

interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export function CostumeReviews({ costume }: { costume: Costume }) {
  const [tab, setTab] = useState<"details" | "reviews">("details");
  const [reviews, setReviews] = useState<Review[]>([
    {
      name: "Ananya Sharma",
      rating: 5,
      comment: "Crisp pleats and super comfortable on stage. Delivered right on time for our academy recital!",
      date: "2026",
    },
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setReviews((prev) => [{ name: name.trim(), rating, comment: comment.trim(), date: "Just now" }, ...prev]);
    setName("");
    setEmail("");
    setComment("");
  };

  return (
    <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 space-y-5">
      <div className="flex gap-4 border-b border-[#F2ECE0] pb-3 text-sm font-bold">
        <button
          type="button"
          onClick={() => setTab("details")}
          className={`pb-1 border-b-2 transition-colors ${
            tab === "details"
              ? "border-[#6B1D2F] text-[#6B1D2F]"
              : "border-transparent text-[#574F52]"
          }`}
        >
          Description &amp; Set Includes
        </button>
        <button
          type="button"
          onClick={() => setTab("reviews")}
          className={`pb-1 border-b-2 transition-colors ${
            tab === "reviews"
              ? "border-[#6B1D2F] text-[#6B1D2F]"
              : "border-transparent text-[#574F52]"
          }`}
        >
          Reviews ({reviews.length})
        </button>
      </div>

      {tab === "details" ? (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D2E]">
              Fabric &amp; Finish
            </p>
            <p className="text-sm font-medium text-[#1F1A1C] mt-1">{costume.fabric}</p>
          </div>
          <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D2E]">
              Set Includes
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {costume.includes.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#1F1A1C]">
                  <CheckCircle2 className="h-4 w-4 text-[#6B1D2F] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-3">
            {reviews.map((r, i) => (
              <div key={i} className="rounded-xl bg-[#FAF7F2] p-4 border border-[#EFE7D8] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#1F1A1C]">{r.name}</span>
                  <div className="flex items-center gap-0.5 text-[#C89B3C]">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#4A4245]">{r.comment}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddReview} className="border-t border-[#F2ECE0] pt-4 space-y-3">
            <p className="text-sm font-bold text-[#1F1A1C]">Add a review</p>
            <div className="flex items-center gap-2 text-xs">
              <span>Your rating:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="text-[#C89B3C]"
                >
                  <Star className={`h-4 w-4 ${n <= rating ? "fill-current" : ""}`} />
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                placeholder="Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs"
              />
              <input
                type="email"
                required
                placeholder="Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder="Your review *"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-xl border border-[#D8CBB3] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4D1321]"
            >
              Submit Review
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
