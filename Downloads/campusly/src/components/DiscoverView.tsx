"use client";

import React, { useState } from "react";
import { Bookmark, Calendar, MapPin, Search, Share2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Opportunity } from "@/types";

const CATEGORIES = ["All", "Events", "Competitions", "Scholarships", "Opportunities", "Trending"] as const;

export function DiscoverView() {
  const { opportunities, bookmarkedOpportunities, toggleBookmarkOpportunity } = useApp();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Opportunity | null>(null);

  const filtered = opportunities.filter((o) => {
    const matchCat = category === "All" || o.category === category;
    const matchQ =
      o.title.toLowerCase().includes(query.toLowerCase()) ||
      o.organizer.toLowerCase().includes(query.toLowerCase()) ||
      o.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-3">
        <h2 className="text-lg font-bold text-white">Discover Opportunities</h2>
        <div className="relative">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hackathons, scholarships, internships, events..."
            className="w-full rounded-full border border-slate-700 bg-[#0F172A] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#1D9BF0] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                category === c
                  ? "bg-[#1D9BF0] text-white"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.map((opp) => {
          const saved = bookmarkedOpportunities.includes(opp.id);
          return (
            <div
              key={opp.id}
              className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 transition hover:border-[#1D9BF0]/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D9BF0]">
                    {opp.category}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white">{opp.title}</h3>
                  <p className="text-xs text-slate-400">By {opp.organizer}</p>
                </div>
                <button
                  onClick={() => toggleBookmarkOpportunity(opp.id)}
                  className={`rounded-full p-2 ${
                    saved ? "bg-blue-500/15 text-[#1D9BF0]" : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${saved ? "fill-[#1D9BF0]" : ""}`} />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{opp.description}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Deadline: {opp.deadline}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {opp.location}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelected(opp)}
                    className="rounded-full bg-[#1D9BF0] px-4 py-1 text-xs font-semibold text-white hover:bg-[#1A8CD8]"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-[#0B1221] p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D9BF0]">
                  {selected.category}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">{selected.title}</h3>
                <p className="text-xs text-slate-400">{selected.organizer}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-slate-200">{selected.description}</p>
            <div className="flex flex-wrap gap-2">
              {selected.tags.map((t) => (
                <span key={t} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                  #{t}
                </span>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => toggleBookmarkOpportunity(selected.id)}
                className="flex items-center gap-1 rounded-full border border-slate-700 px-4 py-1.5 text-xs text-white"
              >
                <Bookmark className="h-3.5 w-3.5" /> Save
              </button>
              <button
                onClick={() => setSelected(null)}
                className="flex items-center gap-1 rounded-full bg-[#1D9BF0] px-4 py-1.5 text-xs font-semibold text-white"
              >
                <Share2 className="h-3.5 w-3.5" /> Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
