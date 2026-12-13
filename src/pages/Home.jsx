// import React from "react";
// import HeroSection from "../components/UI/HeroSection";
// import About from "./About";

// function Home() {
//   return (
//     <>
//       {/* <HeroSection /> */}

//       <About />
//     </>
//   );
// }

// export default Home;
import { Link } from "react-router-dom";

const featuredRegions = [
  {
    name: "Asia",
    countries: "48+ Nations",
    highlight: "Home to the world's largest populations & diverse cultures",
  },
  {
    name: "Europe",
    countries: "44+ Nations",
    highlight: "Rich heritage, historic capitals & interconnected economies",
  },
  {
    name: "Americas",
    countries: "35+ Nations",
    highlight: "Spanning from Arctic landscapes to South American peaks",
  },
  {
    name: "Africa & Oceania",
    countries: "68+ Nations",
    highlight: "Vibrant ecosystems, island nations & fast-growing hubs",
  },
];

const features = [
  {
    number: "01",
    title: "Visual Flag Directory",
    description:
      "High-clarity national flags paired with clean typography so every country stands out immediately.",
  },
  {
    number: "02",
    title: "Global Population & Regions",
    description:
      "Compare population scales, geographic regions, and country codes in an instant, clutter-free view.",
  },
  {
    number: "03",
    title: "Built for Effortless Browsing",
    description:
      "Responsive dark-mode layout engineered to feel smooth, fast, and sharp on every screen size.",
  },
];

function Home() {
  return (
    <div className="min-h-screen cursor-default bg-black text-zinc-100 overflow-hidden selection:bg-emerald-500 selection:text-black">
      {/* HERO SECTION */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
        {/* Ambient Background Glow & Subtle Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(16,185,129,0.16),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem]"
        />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-950/90 border border-zinc-800 px-4 py-1.5 text-xs font-medium text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.15)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Interactive World Atlas</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
              Explore the World,{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                One Country
              </span>{" "}
              at a Time.
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              Step into a sleek, modern atlas. Discover national flags,
              continental regions, and population insights across 250+ countries
              and territories—all in one place.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/country"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-7 py-3.5 text-sm sm:text-base transition-all duration-200 shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_40px_rgba(16,185,129,0.55)]"
              >
                <span>Explore Countries</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                to="/about"
                className="rounded-xl bg-zinc-950/80 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-medium px-7 py-3.5 text-sm sm:text-base transition-colors"
              >
                About Platform
              </Link>
            </div>

            {/* Bottom Metrics Row */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-lg border-t border-zinc-900">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">
                  250+
                </p>
                <p className="text-xs sm:text-sm text-zinc-500">Countries</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">7</p>
                <p className="text-xs sm:text-sm text-zinc-500">Continents</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-emerald-400">
                  8B+
                </p>
                <p className="text-xs sm:text-sm text-zinc-500">Global Pop.</p>
              </div>
            </div>
          </div>

          {/* Right Custom UI Graphic: Glowing Orbital Globe & Floating Cards */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Outer Rotating Orbit Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-emerald-500/30 animate-[spin_28s_linear_infinite]" />

              {/* Secondary Tilted Ring */}
              <div className="absolute inset-5 rounded-full border border-zinc-800 rotate-45" />

              {/* Core Glowing Globe SVG */}
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-zinc-900 via-black to-emerald-950/50 border border-emerald-500/40 shadow-[0_0_70px_rgba(16,185,129,0.25)] flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full text-emerald-400/50"
                  fill="none"
                >
                  {/* Latitude Lines */}
                  <ellipse
                    cx="100"
                    cy="100"
                    rx="85"
                    ry="28"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="100"
                    cy="100"
                    rx="85"
                    ry="58"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="15"
                    y1="100"
                    x2="185"
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  {/* Longitude Lines */}
                  <ellipse
                    cx="100"
                    cy="100"
                    rx="28"
                    ry="85"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="100"
                    cy="100"
                    rx="58"
                    ry="85"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="100"
                    y1="15"
                    x2="100"
                    y2="185"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  {/* Glowing Location Nodes */}
                  <circle cx="128" cy="76" r="4" fill="#34d399" />
                  <circle cx="72" cy="88" r="3.5" fill="#2dd4bf" />
                  <circle cx="112" cy="124" r="4" fill="#34d399" />
                  <circle cx="84" cy="64" r="3" fill="#a7f3d0" />
                </svg>
              </div>

              {/* Floating UI Badge 1 (Top Left) */}
              <div className="absolute -left-2 sm:-left-6 top-6 rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 px-3.5 py-2.5 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🇮🇳</span>
                  <div>
                    <p className="text-xs font-semibold text-white">India</p>
                    <p className="text-[11px] text-emerald-400">Asia · 1.4B+</p>
                  </div>
                </div>
              </div>

              {/* Floating UI Badge 2 (Bottom Right) */}
              <div className="absolute -right-2 sm:-right-6 bottom-8 rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 px-3.5 py-2.5 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🇯🇵</span>
                  <div>
                    <p className="text-xs font-semibold text-white">Japan</p>
                    <p className="text-[11px] text-teal-400">Asia · 125M+</p>
                  </div>
                </div>
              </div>

              {/* Floating UI Badge 3 (Top Right) */}
              <div className="hidden sm:flex items-center gap-2 absolute -right-4 top-12 rounded-full bg-zinc-950/90 backdrop-blur-md border border-emerald-500/30 px-3 py-1.5 text-xs text-zinc-300 shadow-lg">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Flags & Regions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGIONS SHOWCASE */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                Global Coverage
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Explore by Region
              </h2>
            </div>
            <Link
              to="/country"
              className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              View full directory →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredRegions.map((region) => (
              <Link
                key={region.name}
                to="/country"
                className="group relative rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-emerald-500/50 p-6 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="inline-block rounded-md bg-zinc-900 border border-zinc-800 px-2.5 py-1 text-xs font-medium text-emerald-400 mb-4">
                  {region.countries}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {region.name}
                </h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  {region.highlight}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THIS ATLAS */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
              Crafted Experience
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              Designed to Make Discovery Effortless
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl bg-zinc-950 border border-zinc-800/90 p-7 flex flex-col justify-between space-y-6"
              >
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 w-fit px-2.5 py-1 rounded-md">
                  {item.number}
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Card */}
          <div className="relative rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900/90 to-emerald-950/40 border border-zinc-800 p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 overflow-hidden">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Ready to explore every nation?
              </h3>
              <p className="text-sm sm:text-base text-zinc-400">
                Open the country explorer to browse flags, populations, and
                regions across the globe.
              </p>
            </div>
            <Link
              to="/country"
              className="shrink-0 w-fit rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-7 py-3.5 text-sm sm:text-base transition-colors"
            >
              Launch Explorer →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
