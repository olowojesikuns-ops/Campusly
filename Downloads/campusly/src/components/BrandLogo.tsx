import React from "react";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D9BF0] to-[#0B66C3] shadow-lg shadow-blue-500/20">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
          <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="text-lg font-extrabold tracking-tight text-white">
            CAMPUS<span className="text-[#1D9BF0]">LY</span>
          </div>
          <div className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
            Connect. Share. Belong.
          </div>
        </div>
      )}
    </div>
  );
}
