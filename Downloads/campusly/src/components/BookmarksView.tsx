"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PostCard } from "./PostCard";

export function BookmarksView() {
  const { posts, opportunities, bookmarkedPosts, bookmarkedOpportunities } = useApp();
  const savedPosts = posts.filter((p) => bookmarkedPosts.includes(p.id));
  const savedOpps = opportunities.filter((o) => bookmarkedOpportunities.includes(o.id));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Bookmark className="h-5 w-5 text-[#1D9BF0]" /> Bookmarks
        </h2>
      </div>

      {savedOpps.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Saved Opportunities
          </h3>
          {savedOpps.map((o) => (
            <div key={o.id} className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4">
              <div className="text-sm font-bold text-white">{o.title}</div>
              <div className="text-xs text-slate-400">{o.organizer} · Deadline {o.deadline}</div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Saved Posts
        </h3>
        {savedPosts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-8 text-center text-xs text-slate-400">
            No saved posts yet.
          </div>
        ) : (
          savedPosts.map((p) => <PostCard key={p.id} post={p} />)
        )}
      </div>
    </div>
  );
}
