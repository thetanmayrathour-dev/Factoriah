import React from "react";

function CountryCard({ country, onSelect }) {
  const name = country?.names?.common || "Unknown Country";
  const region = country?.region || "N/A";
  const capital = country?.capitals?.[0]?.name || "N/A";
  const population =
    typeof country?.population === "number"
      ? country.population.toLocaleString()
      : "N/A";

  const flagSrc = country?.flag?.url_svg || country?.flag?.url_png || "";
  const flagEmoji = country?.flag?.emoji || "";

  return (
    <article
      onClick={() => onSelect?.(country)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(country);
        }
      }}
      className="group cursor-pointer rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-emerald-500/50 p-5 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between focus:outline-none focus:border-emerald-400"
    >
      <div>
        {/* Flag Banner */}
        <div className="mb-4 h-32 w-full rounded-xl bg-zinc-900/90 border border-zinc-800/80 overflow-hidden flex items-center justify-center relative">
          {flagSrc ? (
            <img
              src={flagSrc}
              alt={`${name} flag`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : flagEmoji ? (
            <span className="text-5xl select-none">{flagEmoji}</span>
          ) : (
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              No Flag Available
            </span>
          )}

          {country?.codes?.alpha_2 && (
            <span className="absolute top-2.5 right-2.5 rounded-md bg-black/80 backdrop-blur-sm border border-zinc-700/80 px-2 py-0.5 text-xs font-mono text-emerald-400">
              {country.codes.alpha_2}
            </span>
          )}
        </div>

        {/* Country Name */}
        <h2 className="text-lg sm:text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors line-clamp-1 mb-3">
          {name}
        </h2>

        {/* Key Info */}
        <div className="space-y-2 text-sm text-zinc-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500">Capital</span>
            <span className="font-medium text-zinc-200 truncate max-w-[60%]">
              {capital}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500">Region</span>
            <span className="font-medium text-zinc-200">{region}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500">Population</span>
            <span className="font-medium text-zinc-200 tabular-nums">
              {population}
            </span>
          </div>
        </div>
      </div>

      {/* Tap Hint */}
      <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-xs text-zinc-500 group-hover:text-emerald-400 transition-colors">
        <span>View full details</span>
        <span>→</span>
      </div>
    </article>
  );
}

export default CountryCard;
