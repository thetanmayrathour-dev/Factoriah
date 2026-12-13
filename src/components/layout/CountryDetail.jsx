import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";

function formatList(arr, formatter) {
  if (!Array.isArray(arr) || arr.length === 0) return "N/A";
  const formatted = arr.map(formatter).filter(Boolean);
  return formatted.length > 0 ? formatted.join(", ") : "N/A";
}

function CountryDetail({ country, onClose }) {
  useEffect(() => {
    if (!country) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [country, onClose]);

  if (!country) return null;

  const commonName = country?.names?.common || "Unknown Country";
  const officialName = country?.names?.official || commonName;
  const flagSrc = country?.flag?.url_svg || country?.flag?.url_png || "";
  const flagEmoji = country?.flag?.emoji || "";

  const capitals = formatList(country?.capitals, (cap) =>
    typeof cap === "string" ? cap : cap?.name,
  );

  const currencies = formatList(country?.currencies, (curr) => {
    if (!curr) return "";
    const label = curr.name || curr.code || "";
    return curr.symbol ? `${label} (${curr.symbol})` : label;
  });

  const languages = formatList(country?.languages, (lang) =>
    typeof lang === "string" ? lang : lang?.name || lang?.common,
  );

  const continents = formatList(country?.continents, (c) => c);
  const timezones = formatList(country?.timezones, (t) => t);
  const borders = formatList(country?.borders, (b) => b);

  const areaText =
    typeof country?.area?.kilometers === "number"
      ? `${country.area.kilometers.toLocaleString()} km²`
      : "N/A";

  const populationText =
    typeof country?.population === "number"
      ? country.population.toLocaleString()
      : "N/A";

  const description =
    country?.descriptions?.long || country?.descriptions?.short || "";

  const infoRows = [
    { label: "Official Name", value: officialName },
    { label: "Capital", value: capitals },
    {
      label: "Region / Subregion",
      value: country?.subregion
        ? `${country.region || "N/A"} · ${country.subregion}`
        : country?.region || "N/A",
    },
    { label: "Continents", value: continents },
    { label: "Population", value: populationText },
    { label: "Area", value: areaText },
    { label: "Government", value: country?.government_type || "N/A" },
    { label: "Currencies", value: currencies },
    { label: "Languages", value: languages },
    { label: "Timezones", value: timezones },
    { label: "Borders", value: borders },
    {
      label: "ISO Codes",
      value:
        [country?.codes?.alpha_2, country?.codes?.alpha_3]
          .filter(Boolean)
          .join(" / ") || "N/A",
    },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${commonName} details`}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-zinc-800 text-zinc-100 shadow-2xl"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90">
          <div className="min-w-0">
            <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
              Country Overview
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
              {commonName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <IoClose className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Flag & Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-5 h-44 rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center">
              {flagSrc ? (
                <img
                  src={flagSrc}
                  alt={`${commonName} flag`}
                  className="w-full h-full object-cover"
                />
              ) : flagEmoji ? (
                <span className="text-6xl select-none">{flagEmoji}</span>
              ) : (
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  No Flag Available
                </span>
              )}
            </div>

            <div className="sm:col-span-7 space-y-3">
              <p className="text-sm text-zinc-400 leading-relaxed">
                {description ||
                  `Detailed profile and regional information for ${officialName}.`}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {country?.links?.wikipedia && (
                  <a
                    href={country.links.wikipedia}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-4 py-2 text-xs transition-colors"
                  >
                    Wikipedia ↗
                  </a>
                )}
                {country?.links?.official && (
                  <a
                    href={country.links.official}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-medium px-4 py-2 text-xs transition-colors"
                  >
                    Official Site ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Detailed Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="rounded-xl bg-black/70 border border-zinc-800/80 p-3.5"
              >
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  {row.label}
                </p>
                <p className="text-sm font-medium text-zinc-100 mt-1 break-words">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryDetail;
