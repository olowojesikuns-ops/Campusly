"use client";

import React, { useState } from "react";
import { X, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ACADEMIC_LEVELS } from "@/data/mockData";
import { AcademicLevel } from "@/types";

export function AuthModal() {
  const { showAuthModal, setShowAuthModal, universities, registerStudent } = useApp();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [uniId, setUniId] = useState(universities[0]?.id || "unilag");
  const [facultyName, setFacultyName] = useState("Faculty of Science");
  const [departmentName, setDepartmentName] = useState("Computer Science");
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>("100L");
  const [matricNumber, setMatricNumber] = useState("");

  if (!showAuthModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !username.trim() || !email.trim()) return;
    registerStudent({
      fullName,
      username,
      email,
      universityId: uniId,
      facultyName,
      departmentName,
      academicLevel,
      matricNumber,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0B1221] p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Student Onboarding</h2>
            <p className="text-xs text-slate-400">
              Join your Nigerian university, faculty & level community
            </p>
          </div>
          <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:border-[#1D9BF0] focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@username"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="University Email"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            />
          </div>
          <select
            value={uniId}
            onChange={(e) => setUniId(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
          >
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.category})
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              value={facultyName}
              onChange={(e) => setFacultyName(e.target.value)}
              placeholder="Faculty"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            />
            <input
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
              placeholder="Department"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={academicLevel}
              onChange={(e) => setAcademicLevel(e.target.value as AcademicLevel)}
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            >
              {ACADEMIC_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <input
              value={matricNumber}
              onChange={(e) => setMatricNumber(e.target.value)}
              placeholder="Matric No. (for verification)"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-white focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-blue-500/10 p-2.5 text-[11px] text-blue-200">
            <ShieldCheck className="h-4 w-4 flex-shrink-0 text-[#1D9BF0]" />
            Verification badge is only granted after admin or university email review.
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#1D9BF0] py-2.5 text-sm font-bold text-white hover:bg-[#1A8CD8]"
          >
            Create Student Account
          </button>
        </form>
      </div>
    </div>
  );
}
