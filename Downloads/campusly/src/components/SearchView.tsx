"use client";

import React from "react";
import { Search } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PostCard } from "./PostCard";

export function SearchView() {
  const {
    globalSearchQuery,
    setGlobalSearchQuery,
    users,
    universities,
    posts,
    opportunities,
    setSelectedUniversityId,
    setActiveTab,
  } = useApp();

  const q = globalSearchQuery.toLowerCase().trim();
  const matchedUsers = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.departmentName.toLowerCase().includes(q)
  );
  const matchedUnis = universities.filter(
    (u) => u.name.toLowerCase().includes(q) || u.shortName.toLowerCase().includes(q)
  );
  const matchedPosts = posts.filter((p) => p.content.toLowerCase().includes(q));
  const matchedOpps = opportunities.filter((o) => o.title.toLowerCase().includes(q));

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-4 top-3 h-4 w-4 text-slate-500" />
        <input
          value={globalSearchQuery}
          onChange={(e) => setGlobalSearchQuery(e.target.value)}
          placeholder="Search students, universities, departments, posts, scholarships..."
          className="w-full rounded-full border border-slate-700 bg-[#0B1221] py-2.5 pl-11 pr-4 text-sm text-white focus:border-[#1D9BF0] focus:outline-none"
        />
      </div>

      {q && (
        <div className="space-y-4">
          {matchedUnis.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase text-slate-400">Universities</h3>
              {matchedUnis.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    setSelectedUniversityId(u.id);
                    setActiveTab("schools");
                  }}
                  className="block w-full rounded-xl border border-slate-800 bg-[#0B1221] p-3 text-left text-sm font-semibold text-white hover:border-[#1D9BF0]"
                >
                  {u.name} <span className="text-xs text-slate-400">({u.category})</span>
                </button>
              ))}
            </div>
          )}

          {matchedUsers.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase text-slate-400">Students</h3>
              {matchedUsers.map((u) => (
                <div key={u.id} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B1221] p-3">
                  <img src={u.avatarUrl} alt="" className="h-9 w-9 rounded-full" />
                  <div>
                    <div className="text-sm font-semibold text-white">{u.fullName}</div>
                    <div className="text-xs text-slate-400">
                      {u.universityName} · {u.departmentName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {matchedOpps.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase text-slate-400">Opportunities</h3>
              {matchedOpps.map((o) => (
                <div key={o.id} className="rounded-xl border border-slate-800 bg-[#0B1221] p-3">
                  <div className="text-sm font-semibold text-white">{o.title}</div>
                  <div className="text-xs text-slate-400">{o.category} · {o.deadline}</div>
                </div>
              ))}
            </div>
          )}

          {matchedPosts.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase text-slate-400">Posts</h3>
              {matchedPosts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
