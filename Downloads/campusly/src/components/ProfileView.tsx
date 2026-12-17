"use client";

import React, { useState } from "react";
import { BadgeCheck, Edit3, GraduationCap } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PostCard } from "./PostCard";
import { ACADEMIC_LEVELS } from "@/data/mockData";
import { AcademicLevel } from "@/types";

export function ProfileView() {
  const { currentUser, posts, updateProfile } = useApp();
  const [tab, setTab] = useState<"posts" | "replies" | "media" | "likes">("posts");
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(currentUser?.bio);
  const [level, setLevel] = useState<AcademicLevel>(currentUser?.academicLevel);

  const myPosts = posts.filter((p) => p.authorId === currentUser?.id);
  const mediaPosts = myPosts.filter((p) => Boolean(p.mediaUrl));
  const likedPosts = posts.filter((p) => p.likes.includes(currentUser?.id));

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1221]">
        <div className="h-28 bg-gradient-to-r from-[#0F2A56] via-[#1D9BF0]/40 to-[#0B1221]" />
        <div className="px-5 pb-5">
          <div className="-mt-10 flex items-end justify-between">
            <img
              src={currentUser?.avatarUrl}
              alt={currentUser?.fullName}
              className="h-20 w-20 rounded-full border-4 border-[#0B1221] bg-slate-800"
            />
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center gap-1.5 rounded-full border border-slate-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Edit3 className="h-3.5 w-3.5" /> Edit Profile
            </button>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-bold text-white">{currentUser?.fullName}</h2>
              {currentUser?.isVerified && <BadgeCheck className="h-5 w-5 text-[#1D9BF0]" />}
            </div>
            <p className="text-xs text-slate-400">@{currentUser?.username}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-blue-300">
              <GraduationCap className="h-4 w-4 text-[#1D9BF0]" />
              {currentUser?.universityName} · {currentUser?.departmentName} · {currentUser?.academicLevel}
            </p>

            {editing ? (
              <div className="mt-3 space-y-2 rounded-xl border border-slate-700 bg-[#0F172A] p-3">
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="w-full rounded-lg bg-[#050A14] p-2 text-xs text-white focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as AcademicLevel)}
                    className="rounded-lg border border-slate-700 bg-[#050A14] px-2.5 py-1 text-xs text-white"
                  >
                    {ACADEMIC_LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      updateProfile({ bio, academicLevel: level });
                      setEditing(false);
                    }}
                    className="rounded-full bg-[#1D9BF0] px-4 py-1 text-xs font-semibold text-white"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-200">{currentUser?.bio}</p>
            )}

            <div className="mt-3 flex gap-4 text-xs text-slate-400">
              <span>
                <strong className="text-white">{currentUser?.following.length}</strong> Following
              </span>
              <span>
                <strong className="text-white">{currentUser?.followers.length}</strong> Followers
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex rounded-xl border border-slate-800 bg-[#0B1221] p-1">
        {(["posts", "replies", "media", "likes"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold capitalize transition ${
              tab === t ? "bg-[#1D9BF0] text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {tab === "posts" && myPosts.map((p) => <PostCard key={p.id} post={p} />)}
        {tab === "media" && mediaPosts.map((p) => <PostCard key={p.id} post={p} />)}
        {tab === "likes" && likedPosts.map((p) => <PostCard key={p.id} post={p} />)}
        {tab === "replies" && (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-8 text-center text-xs text-slate-400">
            Replies you post on campus threads appear here.
          </div>
        )}
      </div>
    </div>
  );
}
