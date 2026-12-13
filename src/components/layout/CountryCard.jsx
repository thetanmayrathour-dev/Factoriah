import React from "react";

function CountryCard({ country, index }) {
  return (
    <article
      key={country.uuid || index}
      className="group rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-emerald-500/50 p-5 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="text-lg sm:text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
            {country.names?.common || "Unknown Country"}
          </h2>
          {country.codes?.alpha_2 && (
            <span className="shrink-0 rounded-md bg-zinc-900 border border-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-400">
              {country.codes.alpha_2}
            </span>
          )}
        </div>

        <div className="space-y-2 text-sm text-zinc-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500">Region</span>
            <span className="font-medium text-zinc-200">
              {country.region || "N/A"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500">Population</span>
            <span className="font-medium text-zinc-200 tabular-nums">
              {typeof country.population === "number"
                ? country.population.toLocaleString()
                : "N/A"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CountryCard;
