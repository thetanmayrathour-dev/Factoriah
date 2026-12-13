import { useEffect, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { getCountryData } from "../api/CountryDataApi";
import CountryCard from "../components/layout/CountryCard";
import CountryDetail from "../components/layout/CountryDetail";
import Loading from "./Loading";

const regions = ["All", "Asia", "Europe", "Americas", "Africa", "Oceania"];

function Country() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setIsLoading(true);
        setError("");
        const res = await getCountryData("a", 100);
        const list = res?.data?.objects;
        console.log(res);

        setCountries(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error(err.response?.data || err.message);
        setError("Countries load nahi ho paayi. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Filter countries by search text and region
  const filteredCountries = countries.filter((country) => {
    const name = country?.names?.common?.toLowerCase() || "";
    const matchesSearch = name.includes(searchTerm.trim().toLowerCase());
    const matchesRegion =
      selectedRegion === "All" || country?.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return (
      <section className="min-h-screen bg-black text-zinc-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl border border-red-500/40 bg-zinc-950 p-6 text-center space-y-3">
          <p className="text-red-400 font-medium">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen cursor-default bg-black text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-6 mb-6 border-b border-zinc-800">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              All Countries
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 mt-1">
              Explore flags, regions, and populations across the globe
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-zinc-900 border border-zinc-800 px-3.5 py-1 text-xs sm:text-sm font-medium text-emerald-400">
            {filteredCountries.length} Countries
          </span>
        </div>

        {/* Search & Region Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <FiSearch className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search country by name..."
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-emerald-500 focus:outline-none pl-10 pr-9 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Region Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedRegion === region
                    ? "bg-emerald-500 text-zinc-950 font-semibold"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Cards Grid or Empty State */}
        {filteredCountries.length === 0 ? (
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800/90 p-10 text-center space-y-3">
            <p className="text-zinc-300 font-medium">
              No countries matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedRegion("All");
              }}
              className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-4 py-2 text-xs sm:text-sm transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredCountries.map((country, index) => (
              <CountryCard
                key={country.uuid || index}
                country={country}
                index={index}
                onSelect={setSelectedCountry}
              />
            ))}
          </div>
        )}

        {/* Country Detail Modal */}
        <CountryDetail
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
        />
      </div>
    </section>
  );
}

export default Country;
