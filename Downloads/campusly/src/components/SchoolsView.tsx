"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  GraduationCap,
  MapPin,
  Megaphone,
  Search,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ACADEMIC_LEVELS } from "@/data/mockData";
import { PostCard } from "./PostCard";

export function SchoolsView() {
  const {
    universities,
    posts,
    users,
    currentUser,
    toggleFollowUniversity,
    selectedUniversityId,
    setSelectedUniversityId,
  } = useApp();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | "Federal" | "State" | "Private">("All");
  const [selectedFaculty, setSelectedFaculty] = useState<string>("All");
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [subTab, setSubTab] = useState<"feed" | "communities" | "events" | "students">("feed");

  const selectedUni = universities.find((u) => u.id === selectedUniversityId);

  if (selectedUni) {
    const isFollowing = currentUser?.followingUniversities.includes(selectedUni.id);
    const uniPosts = posts.filter((p) => {
      if (p.universityId !== selectedUni.id) return false;
      if (selectedFaculty !== "All" && p.facultyName !== selectedFaculty) return false;
      if (selectedDept !== "All" && p.departmentName !== selectedDept) return false;
      if (selectedLevel !== "All" && p.academicLevel !== selectedLevel) return false;
      return true;
    });
    const uniStudents = users.filter((u) => u.universityId === selectedUni.id);

    return (
      <div className="space-y-4">
        <button
          onClick={() => {
            setSelectedUniversityId(null);
            setSelectedFaculty("All");
            setSelectedDept("All");
            setSelectedLevel("All");
          }}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all universities
        </button>

        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0F1E3A] to-[#0B1221] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D9BF0]/20 text-lg font-extrabold text-[#1D9BF0]">
                {selectedUni.shortName}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white">{selectedUni.name}</h2>
                  <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D9BF0]">
                    {selectedUni.category}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" /> {selectedUni.location} · {selectedUni.followersCount} followers
                </p>
              </div>
            </div>
            <button
              onClick={() => toggleFollowUniversity(selectedUni.id)}
              className={`rounded-full px-5 py-1.5 text-sm font-semibold transition ${
                isFollowing
                  ? "border border-slate-600 text-slate-200 hover:bg-slate-800"
                  : "bg-[#1D9BF0] text-white hover:bg-[#1A8CD8]"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-300">{selectedUni.description}</p>
        </div>

        <div className="flex gap-2 overflow-x-auto rounded-xl border border-slate-800 bg-[#0B1221] p-1">
          {[
            { id: "feed", label: "Community Feed" },
            { id: "communities", label: "Faculties & Levels" },
            { id: "events", label: "Events & Announcements" },
            { id: "students", label: "Students" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                subTab === t.id ? "bg-[#1D9BF0] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {subTab === "feed" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400">Level filter:</span>
              <button
                onClick={() => setSelectedLevel("All")}
                className={`rounded-full px-3 py-1 ${
                  selectedLevel === "All" ? "bg-[#1D9BF0] text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                All
              </button>
              {ACADEMIC_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-full px-3 py-1 ${
                    selectedLevel === lvl ? "bg-[#1D9BF0] text-white" : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            {uniPosts.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-8 text-center text-sm text-slate-400">
                No discussions in this filter yet. Be the first to post!
              </div>
            ) : (
              uniPosts.map((p) => <PostCard key={p.id} post={p} />)
            )}
          </div>
        )}

        {subTab === "communities" && (
          <div className="space-y-3">
            {selectedUni.faculties.map((fac) => (
              <div key={fac.id} className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                  <GraduationCap className="h-4 w-4 text-[#1D9BF0]" />
                  {fac.name}
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {fac.departments.map((dept) => (
                    <div
                      key={dept.id}
                      className="rounded-xl border border-slate-800 bg-[#0F172A] p-3"
                    >
                      <div className="text-xs font-semibold text-white">{dept.name}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {ACADEMIC_LEVELS.slice(
                          0,
                          ACADEMIC_LEVELS.indexOf(dept.maxLevel) + 1
                        ).map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() => {
                              setSelectedFaculty(fac.name);
                              setSelectedDept(dept.name);
                              setSelectedLevel(lvl);
                              setSubTab("feed");
                            }}
                            className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D9BF0] hover:bg-[#1D9BF0] hover:text-white transition"
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {subTab === "events" && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <Megaphone className="h-4 w-4 text-[#1D9BF0]" /> Announcements
              </h3>
              {selectedUni.announcements.map((a, i) => (
                <p key={i} className="rounded-xl bg-[#0F172A] p-3 text-xs text-slate-200">
                  {a}
                </p>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <Calendar className="h-4 w-4 text-[#1D9BF0]" /> Upcoming Events
              </h3>
              {selectedUni.events.map((ev) => (
                <div key={ev.id} className="rounded-xl bg-[#0F172A] p-3">
                  <div className="text-sm font-semibold text-white">{ev.title}</div>
                  <div className="text-xs text-slate-400">
                    {ev.date} · {ev.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === "students" && (
          <div className="grid gap-3 sm:grid-cols-2">
            {uniStudents.map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0B1221] p-3"
              >
                <img src={s.avatarUrl} alt={s.fullName} className="h-10 w-10 rounded-full" />
                <div>
                  <div className="text-sm font-semibold text-white">{s.fullName}</div>
                  <div className="text-xs text-slate-400">
                    {s.departmentName} · {s.academicLevel}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const filteredUnis = universities.filter((u) => {
    const matchCat = category === "All" || u.category === category;
    const matchQuery =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.shortName.toLowerCase().includes(search.toLowerCase()) ||
      u.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-3">
        <h2 className="text-lg font-bold text-white">Nigerian Universities</h2>
        <div className="relative">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Federal, State, or Private universities..."
            className="w-full rounded-full border border-slate-700 bg-[#0F172A] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#1D9BF0] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["All", "Federal", "State", "Private"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                category === cat
                  ? "bg-[#1D9BF0] text-white"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filteredUnis.map((uni) => {
          const isFollowing = currentUser?.followingUniversities.includes(uni.id);
          return (
            <div
              key={uni.id}
              onClick={() => setSelectedUniversityId(uni.id)}
              className="cursor-pointer rounded-2xl border border-slate-800 bg-[#0B1221] p-4 transition hover:border-[#1D9BF0]/60"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-sm font-extrabold text-[#1D9BF0]">
                  {uni.shortName}
                </div>
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-semibold text-slate-300">
                  {uni.category}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-white">{uni.name}</h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3 w-3" /> {uni.location}
              </p>
              <p className="mt-2 line-clamp-2 text-xs text-slate-400">{uni.description}</p>
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Users className="h-3.5 w-3.5" /> {uni.followersCount} students
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFollowUniversity(uni.id);
                  }}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                    isFollowing
                      ? "bg-slate-800 text-slate-200"
                      : "bg-[#1D9BF0] text-white"
                  }`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
