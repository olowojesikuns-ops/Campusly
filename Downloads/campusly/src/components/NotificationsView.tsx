"use client";

import React from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function NotificationsView() {
  const { notifications, markAllNotificationsRead } = useApp();
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0B1221] p-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Bell className="h-5 w-5 text-[#1D9BF0]" /> Notifications
        </h2>
        <button
          onClick={markAllNotificationsRead}
          className="flex items-center gap-1 rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
        >
          <CheckCheck className="h-3.5 w-3.5" /> Mark all read
        </button>
      </div>
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`rounded-2xl border p-4 text-sm ${
            n.read
              ? "border-slate-800 bg-[#0B1221] text-slate-300"
              : "border-blue-500/40 bg-blue-500/10 text-white"
          }`}
        >
          <span className="font-bold">{n.actorName}</span> {n.message}
          <div className="mt-1 text-xs text-slate-500">{n.createdAt}</div>
        </div>
      ))}
    </div>
  );
}
