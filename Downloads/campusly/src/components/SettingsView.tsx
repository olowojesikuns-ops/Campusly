"use client";

import React from "react";
import { Settings, HelpCircle, UserPlus } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function SettingsView() {
  const { setShowAuthModal } = useApp();
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Settings className="h-5 w-5 text-[#1D9BF0]" /> Settings & Support
        </h2>
        <p className="text-xs text-slate-400">
          CAMPUSLY is currently running in interactive Demo Mode (data saved locally in your browser). Connect Supabase credentials in <code className="text-blue-300">.env.local</code> for production PostgreSQL storage and real-time sync.
        </p>
        <button
          onClick={() => setShowAuthModal(true)}
          className="flex items-center gap-2 rounded-full bg-[#1D9BF0] px-4 py-2 text-xs font-semibold text-white"
        >
          <UserPlus className="h-4 w-4" /> Register New Demo Student
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 space-y-2">
        <h3 className="flex items-center gap-2 text-sm font-bold text-white">
          <HelpCircle className="h-4 w-4 text-[#1D9BF0]" /> Help & Community Guidelines
        </h3>
        <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
          <li>Be respectful across all university, faculty, and department communities.</li>
          <li>Use the flag icon on any post to report misinformation or harassment.</li>
          <li>Only verified student accounts receive the blue CAMPUSLY verification badge.</li>
        </ul>
      </div>
    </div>
  );
}
