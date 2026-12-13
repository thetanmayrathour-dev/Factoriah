import React from "react";
import { NavLink, useRouteError } from "react-router";
import { FiCompass, FiHome, FiArrowLeft } from "react-icons/fi";

function ErrorPage() {
  const error = useRouteError();

  const statusCode = error?.status || 404;
  const errorTitle =
    statusCode === 404 ? "Page Not Found" : "Something Went Wrong";
  const errorMessage =
    error?.statusText ||
    error?.message ||
    "The page you are looking for doesn't exist, was moved, or is temporarily unavailable.";

  return (
    <section className="min-h-screen cursor-default bg-black text-zinc-100 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.14),transparent_55%)]"
      />

      {/* Subtle Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem]"
      />

      <div className="relative max-w-xl w-full text-center space-y-6">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-zinc-950 border border-zinc-800 px-4 py-1.5 text-xs font-medium text-emerald-400">
          <FiCompass className="w-4 h-4 animate-spin [animation-duration:8s]" />
          <span>Off the Map · Error {statusCode}</span>
        </div>

        {/* Big Gradient Status Code */}
        <h1 className="text-7xl sm:text-9xl font-extrabold tracking-tight bg-gradient-to-b from-white via-zinc-300 to-emerald-400 bg-clip-text text-transparent select-none">
          {statusCode}
        </h1>

        {/* Error Card */}
        <div className="rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800/90 p-6 sm:p-8 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            {errorTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {errorMessage}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <NavLink
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-6 py-3 text-sm transition-colors shadow-[0_0_25px_rgba(16,185,129,0.3)]"
          >
            <FiHome className="w-4 h-4" />
            <span>Back to Home</span>
          </NavLink>

          <NavLink
            to="/country"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-medium px-6 py-3 text-sm transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Explore Countries</span>
          </NavLink>
        </div>
      </div>
    </section>
  );
}

export default ErrorPage;
