"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { AuthModal } from "@/components/AuthModal";
import { FeedView } from "@/components/FeedView";
import { DiscoverView } from "@/components/DiscoverView";
import { MessagesView } from "@/components/MessagesView";
import { NotificationsView } from "@/components/NotificationsView";
import { BookmarksView } from "@/components/BookmarksView";
import { SchoolsView } from "@/components/SchoolsView";
import { SearchView } from "@/components/SearchView";
import { ProfileView } from "@/components/ProfileView";
import { SettingsView } from "@/components/SettingsView";

export default function HomePage() {
  const { currentUser } = useApp();
  const [showAuth, setShowAuth] = useState(false);
  const [activeTab, setActiveTab] = useState("feed");

  // 1. LOGGED-OUT VIEW: Real Landing Page
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        {/* Top Navbar */}
        <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-950 text-lg">
              C
            </div>
            <span className="text-xl font-bold tracking-tight">Campusly</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAuth(true)}
              className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white transition"
            >
              Sign In
            </button>
            <button
              onClick={() => setShowAuth(true)}
              className="px-5 py-2 text-sm font-semibold rounded-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition"
            >
              Get Started
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-6">
            Built for Nigerian University Students
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Connect, share, and stay ahead on{" "}
            <span className="text-emerald-400">your campus.</span>
          </h1>
          <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Your all-in-one student community for campus updates, real-time messaging,
            school directories, opportunities, and profile settings.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setShowAuth(true)}
              className="px-8 py-3.5 rounded-full bg-emerald-500 text-slate-950 font-semibold text-base hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
            >
              Create Free Account
            </button>
            <button
              onClick={() => setShowAuth(true)}
              className="px-8 py-3.5 rounded-full border border-white/15 bg-white/5 text-white font-semibold text-base hover:bg-white/10 transition"
            >
              Sign In to Campusly
            </button>
          </div>

          {/* Feature Grid */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full text-left">
            {[
              {
                title: "Campus Feed",
                desc: "Share posts, updates, and discussions tailored to your school and level.",
              },
              {
                title: "Direct Messages",
                desc: "Chat one-on-one with classmates and friends across campuses.",
              },
              {
                title: "Schools & Discover",
                desc: "Explore Nigerian universities, students, and trending opportunities.",
              },
              {
                title: "Profile & Settings",
                desc: "Customize your bio, academic level, notifications, and account preferences.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/40 transition"
              >
                <h3 className="font-semibold text-white text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full max-w-6xl mx-auto px-6 py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <span>© {new Date().getFullYear()} Campusly. All rights reserved.</span>
          <span>Fresh start • Powered by Supabase & Next.js</span>
        </footer>

        {/* Existing AuthModal */}
        {showAuth && <AuthModal />}
      </div>
    );
  }

  // 2. LOGGED-IN VIEW: Full App Shell with Navigation & Settings
  const navItems = [
    { id: "feed", label: "Feed" },
    { id: "discover", label: "Discover" },
    { id: "schools", label: "Schools" },
    { id: "search", label: "Search" },
    { id: "messages", label: "Messages" },
    { id: "notifications", label: "Alerts" },
    { id: "bookmarks", label: "Saved" },
    { id: "profile", label: "Profile" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row">
      {/* Sidebar / Topbar */}
      <aside className="w-full md:w-60 border-b md:border-b-0 md:border-r border-white/10 p-4 flex md:flex-col gap-2 overflow-x-auto">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-slate-950">
            C
          </div>
          <span className="font-bold text-lg">Campusly</span>
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-3.5 py-2.5 rounded-xl text-sm font-medium text-left whitespace-nowrap transition ${
              activeTab === item.id
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        {activeTab === "feed" && <FeedView />}
        {activeTab === "discover" && <DiscoverView />}
        {activeTab === "schools" && <SchoolsView />}
        {activeTab === "search" && <SearchView />}
        {activeTab === "messages" && <MessagesView />}
        {activeTab === "notifications" && <NotificationsView />}
        {activeTab === "bookmarks" && <BookmarksView />}
        {activeTab === "profile" && <ProfileView />}
        {activeTab === "settings" && <SettingsView />}
      </main>
    </div>
  );
}
