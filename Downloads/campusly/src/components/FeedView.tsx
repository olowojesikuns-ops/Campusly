"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PostComposer } from "./PostComposer";
import { PostCard } from "./PostCard";
import { Sparkles } from "lucide-react";

export function FeedView() {
  const { posts, currentUser, ads } = useApp();
  const [feedTab, setFeedTab] = useState<"forYou" | "following" | "trending">("forYou");

  const filteredPosts = [...posts].filter((p) => {
    if (feedTab === "following") {
      return (
        currentUser?.following.includes(p.authorId) ||
        currentUser?.followingUniversities.includes(p.universityId) ||
        p.authorId === currentUser?.id
      );
    }
    return true;
  });

  if (feedTab === "trending") {
    filteredPosts.sort(
      (a, b) =>
        b.likes.length + b.reposts.length + b.comments.length -
        (a.likes.length + a.reposts.length + a.comments.length)
    );
  }

  const activeAd = ads.find((a) => a.active);

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-20 flex rounded-2xl border border-slate-800 bg-[#050A14]/90 p-1 backdrop-blur">
        {[
          { id: "forYou", label: "For You" },
          { id: "following", label: "Following" },
          { id: "trending", label: "Trending" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFeedTab(tab.id as "forYou" | "following" | "trending")}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition ${
              feedTab === tab.id
                ? "bg-[#1D9BF0] text-white shadow"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <PostComposer />

      {activeAd && (
        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-[#0B1221] to-[#0F1E3A] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#1D9BF0]">
                <Sparkles className="h-3 w-3" /> Sponsored · {activeAd.sponsor}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-white">{activeAd.title}</h3>
              <p className="mt-0.5 text-xs text-slate-300">{activeAd.body}</p>
            </div>
            <button className="whitespace-nowrap rounded-full border border-[#1D9BF0] px-3.5 py-1.5 text-xs font-semibold text-[#1D9BF0] hover:bg-[#1D9BF0] hover:text-white transition">
              {activeAd.ctaLabel}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-10 text-center text-sm text-slate-400">
            No posts here yet. Follow more students or universities to fill your feed!
          </div>
        ) : (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}
