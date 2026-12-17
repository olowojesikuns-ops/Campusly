"use client";

import React from "react";
import {
  Bell,
  Bookmark,
  Compass,
  GraduationCap,
  Home,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Shield,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";
import { PostComposer } from "./PostComposer";
import { AuthModal } from "./AuthModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeTab,
    setActiveTab,
    notifications,
    universities,
    setSelectedUniversityId,
    setShowComposerModal,
    showComposerModal,
    setShowAuthModal,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sideNav = [
    { id: "home", label: "Home", icon: Home },
    { id: "schools", label: "Schools", icon: GraduationCap },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "notifications", label: "Notifications", icon: Bell, badge: unreadCount },
    { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
    { id: "profile", label: "Profile", icon: User },
    { id: "admin", label: "Admin", icon: Shield },
    { id: "settings", label: "Settings", icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-[#050A14] text-slate-100">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-[#050A14]/90 px-4 py-3 backdrop-blur lg:hidden">
        <BrandLogo />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("search")}
            className="rounded-full p-2 text-slate-300 hover:bg-slate-800"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={() => setActiveTab("notifications")}
            className="relative rounded-full p-2 text-slate-300 hover:bg-slate-800"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#1D9BF0]" />
            )}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-3 pb-24 pt-4 lg:grid-cols-[240px_1fr_300px] lg:pb-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-4 space-y-5">
            <div className="px-2">
              <BrandLogo />
            </div>

            <nav className="space-y-1">
              {sideNav.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-blue-500/15 text-[#1D9BF0]"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </span>
                    {"badge" in item && item.badge && item.badge > 0 ? (
                      <span className="rounded-full bg-[#1D9BF0] px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => setShowComposerModal(true)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1D9BF0] py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-[#1A8CD8]"
            >
              <Plus className="h-4 w-4" /> Create Post
            </button>

            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full rounded-full border border-slate-700 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              Student Onboarding
            </button>
          </div>
        </aside>

        {/* Central Content */}
        <main className="min-w-0">{children}</main>

        {/* Right Rail */}
        <aside className="hidden lg:block">
          <div className="sticky top-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                value={globalSearchQuery}
                onChange={(e) => {
                  setGlobalSearchQuery(e.target.value);
                  setActiveTab("search");
                }}
                placeholder="Search CAMPUSLY..."
                className="w-full rounded-full border border-slate-800 bg-[#0B1221] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#1D9BF0] focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-3">
              <h3 className="text-sm font-bold text-white">Top Campuses</h3>
              {universities.slice(0, 4).map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    setSelectedUniversityId(u.id);
                    setActiveTab("schools");
                  }}
                  className="flex w-full items-center justify-between rounded-xl p-2 text-left transition hover:bg-slate-800/70"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{u.shortName}</div>
                    <div className="text-[11px] text-slate-400">{u.category} · {u.location}</div>
                  </div>
                  <span className="text-[11px] text-[#1D9BF0]">View</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-800 bg-[#050A14]/95 py-2 backdrop-blur lg:hidden">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center gap-0.5 text-[10px] ${
            activeTab === "home" ? "text-[#1D9BF0]" : "text-slate-400"
          }`}
        >
          <Home className="h-5 w-5" /> Home
        </button>
        <button
          onClick={() => setActiveTab("schools")}
          className={`flex flex-col items-center gap-0.5 text-[10px] ${
            activeTab === "schools" ? "text-[#1D9BF0]" : "text-slate-400"
          }`}
        >
          <GraduationCap className="h-5 w-5" /> Schools
        </button>
        <button
          onClick={() => setShowComposerModal(true)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1D9BF0] text-white shadow-lg shadow-blue-500/30"
        >
          <Plus className="h-6 w-6" />
        </button>
        <button
          onClick={() => setActiveTab("discover")}
          className={`flex flex-col items-center gap-0.5 text-[10px] ${
            activeTab === "discover" ? "text-[#1D9BF0]" : "text-slate-400"
          }`}
        >
          <Compass className="h-5 w-5" /> Discover
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center gap-0.5 text-[10px] ${
            activeTab === "profile" ? "text-[#1D9BF0]" : "text-slate-400"
          }`}
        >
          <User className="h-5 w-5" /> Profile
        </button>
      </nav>

      {/* Post Composer Modal */}
      {showComposerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-xl space-y-2">
            <div className="flex justify-end">
              <button
                onClick={() => setShowComposerModal(false)}
                className="rounded-full bg-slate-800 p-2 text-white hover:bg-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <PostComposer onClose={() => setShowComposerModal(false)} />
          </div>
        </div>
      )}

      <AuthModal />
    </div>
  );
}
