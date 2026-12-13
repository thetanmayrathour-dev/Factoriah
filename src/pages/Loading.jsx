import React from "react";

function Loading({ message = "Loading countries..." }) {
  return (
    <section
      aria-live="polite"
      aria-busy="true"
      className="min-h-screen bg-black text-zinc-100 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.14),transparent_55%)]"
      />

      <div className="relative flex flex-col items-center text-center space-y-6">
        {/* Animated Orbital Ring + Brand Dot */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-zinc-800 border-t-emerald-400 animate-spin" />
          <div className="absolute inset-2.5 rounded-full border border-dashed border-emerald-500/30 animate-[spin_6s_linear_infinite_reverse]" />
          <span className="h-3.5 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)] animate-pulse" />
        </div>

        {/* Brand & Status Text */}
        <div className="space-y-1.5">
          <p className="text-sm font-bold tracking-tight text-white">
            Factori<span className="text-emerald-400">ah</span>
          </p>
          <p className="text-sm sm:text-base text-zinc-400 font-medium">
            {message}
          </p>
        </div>

        {/* Subtle Skeleton Bar Indicator */}
        <div className="w-44 h-1 rounded-full bg-zinc-900 overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default Loading;
