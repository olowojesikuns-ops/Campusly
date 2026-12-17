"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Video, Send, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ACADEMIC_LEVELS } from "@/data/mockData";
import { AcademicLevel } from "@/types";

export function PostComposer({ onClose }: { onClose?: () => void }) {
  const { currentUser, universities, createPost } = useApp();
  const [content, setContent] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [showMediaInput, setShowMediaInput] = useState(false);
  const [uniId, setUniId] = useState(currentUser?.universityId || "");
  const [deptName, setDeptName] = useState(currentUser?.departmentName);
  const [level, setLevel] = useState<AcademicLevel>(currentUser?.academicLevel);

  const selectedUni = universities.find((u) => u.id === uniId) || universities[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createPost({
      content: content.trim(),
      mediaUrl: mediaUrl.trim() || undefined,
      mediaType: mediaUrl.trim() ? mediaType : undefined,
      universityId: uniId,
      facultyName: currentUser?.facultyName,
      departmentName: deptName,
      academicLevel: level,
    });
    setContent("");
    setMediaUrl("");
    setShowMediaInput(false);
    onClose?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 shadow-sm"
    >
      <div className="flex gap-3">
        <img
          src={currentUser?.avatarUrl}
          alt={currentUser?.fullName}
          className="h-10 w-10 rounded-full border border-slate-700 bg-slate-800 object-cover"
        />
        <div className="flex-1 space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening in the student community?"
            rows={3}
            className="w-full resize-none bg-transparent text-[15px] text-white placeholder-slate-400 focus:outline-none"
          />

          {showMediaInput && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2">
              <input
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder={`Paste ${mediaType} URL (https://...)`}
                className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setShowMediaInput(false);
                  setMediaUrl("");
                }}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={uniId}
              onChange={(e) => setUniId(e.target.value)}
              className="rounded-full border border-slate-700 bg-[#0F172A] px-3 py-1 text-slate-300 focus:border-[#1D9BF0] focus:outline-none"
            >
              {universities.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
              className="w-40 rounded-full border border-slate-700 bg-[#0F172A] px-3 py-1 text-slate-300 focus:border-[#1D9BF0] focus:outline-none"
              placeholder="Department"
            />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as AcademicLevel)}
              className="rounded-full border border-slate-700 bg-[#0F172A] px-2.5 py-1 text-slate-300 focus:border-[#1D9BF0] focus:outline-none"
            >
              {ACADEMIC_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <span className="hidden text-[11px] text-slate-500 sm:inline">
              Posting to {selectedUni.shortName}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMediaType("image");
                  setShowMediaInput(true);
                }}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#1D9BF0] transition hover:bg-blue-500/10"
              >
                <ImageIcon className="h-4 w-4" />
                Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaType("video");
                  setShowMediaInput(true);
                }}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#1D9BF0] transition hover:bg-blue-500/10"
              >
                <Video className="h-4 w-4" />
                Video
              </button>
            </div>
            <button
              type="submit"
              disabled={!content.trim()}
              className="flex items-center gap-1.5 rounded-full bg-[#1D9BF0] px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-[#1A8CD8] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              Post
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
