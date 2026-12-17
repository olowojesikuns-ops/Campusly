"use client";

import React, { useState } from "react";
import { Shield, CheckCircle, XCircle, PlusCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UniCategory } from "@/types";

export function AdminView() {
  const { users, universities, posts, reports, ads, verifyUser, resolveReport, addUniversity, toggleAd } = useApp();
  const [uniName, setUniName] = useState("");
  const [shortName, setShortName] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<UniCategory>("Federal");

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Shield className="h-5 w-5 text-[#1D9BF0]" /> Admin & Moderation Console
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Students", value: users.length },
            { label: "Universities", value: universities.length },
            { label: "Posts", value: posts.length },
            { label: "Open Reports", value: reports.filter((r) => r.status === "open").length },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-800 bg-[#0F172A] p-3">
              <div className="text-xl font-extrabold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-3">
        <h3 className="text-sm font-bold text-white">Student Verification Queue</h3>
        {users.map((u) => (
          <div key={u.id} className="flex items-center justify-between rounded-xl bg-[#0F172A] p-3 text-xs">
            <div>
              <div className="font-semibold text-white">{u.fullName} ({u.universityName})</div>
              <div className="text-slate-400">Status: {u.verificationStatus}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => verifyUser(u.id, true)}
                className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-400"
              >
                <CheckCircle className="h-3.5 w-3.5" /> Verify
              </button>
              <button
                onClick={() => verifyUser(u.id, false)}
                className="flex items-center gap-1 rounded-full bg-rose-500/20 px-3 py-1 text-rose-400"
              >
                <XCircle className="h-3.5 w-3.5" /> Revoke
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-3">
        <h3 className="text-sm font-bold text-white">Add University</h3>
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          <input
            value={uniName}
            onChange={(e) => setUniName(e.target.value)}
            placeholder="University Name"
            className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white"
          />
          <input
            value={shortName}
            onChange={(e) => setShortName(e.target.value)}
            placeholder="Short Name (e.g., ABU)"
            className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white"
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as UniCategory)}
            className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white"
          >
            <option value="Federal">Federal</option>
            <option value="State">State</option>
            <option value="Private">Private</option>
          </select>
        </div>
        <button
          onClick={() => {
            if (!uniName || !shortName) return;
            addUniversity({
              name: uniName,
              shortName,
              category,
              location: location || "Nigeria",
              description: "Newly registered Nigerian university community on Campusly.",
              accentColor: "#1D9BF0",
            });
            setUniName("");
            setShortName("");
            setLocation("");
          }}
          className="flex items-center gap-1.5 rounded-full bg-[#1D9BF0] px-4 py-1.5 text-xs font-semibold text-white"
        >
          <PlusCircle className="h-4 w-4" /> Register University
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-2">
        <h3 className="text-sm font-bold text-white">Monetisation / Sponsored Slots</h3>
        {ads.map((ad) => (
          <div key={ad.id} className="flex items-center justify-between rounded-xl bg-[#0F172A] p-3 text-xs">
            <div>
              <div className="font-semibold text-white">{ad.sponsor} — {ad.title}</div>
              <div className="text-slate-400">{ad.active ? "Active in feed" : "Paused"}</div>
            </div>
            <button
              onClick={() => toggleAd(ad.id)}
              className="rounded-full border border-slate-600 px-3 py-1 text-slate-200"
            >
              {ad.active ? "Pause" : "Activate"}
            </button>
          </div>
        ))}
      </div>

      {reports.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-2">
          <h3 className="text-sm font-bold text-white">Reported Content</h3>
          {reports.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl bg-[#0F172A] p-3 text-xs">
              <div>
                <div className="font-semibold text-white">{r.reason}</div>
                <div className="text-slate-400">Status: {r.status}</div>
              </div>
              {r.status === "open" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => resolveReport(r.id, "resolved")}
                    className="rounded-full bg-[#1D9BF0] px-3 py-1 text-white"
                  >
                    Resolve
                  </button>
                  <button
                    onClick={() => resolveReport(r.id, "dismissed")}
                    className="rounded-full border border-slate-600 px-3 py-1 text-slate-300"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
