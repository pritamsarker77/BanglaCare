import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import FacilityCard from "../components/FacilityCard";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import facilities from "../data/facilities.json";
import "./SearchResults.css";

const SERVICE_TYPE_MAP = {
  doctor: "General Clinic",
  hospital: "Hospital",
  diagnostic: "Diagnostic Center",
  dental: "Dental Clinic",
  eye: "Eye Hospital",
  emergency: "Emergency Clinic",
};

export default function SearchResults() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState({
    city: "",
    type: "",
    service: "",
  });

  const serviceKey = searchParams.get("service");
  const typeFromServiceKey = serviceKey && SERVICE_TYPE_MAP[serviceKey]
    ? SERVICE_TYPE_MAP[serviceKey]
    : "";

  const cities = useMemo(() => [...new Set(facilities.map((f) => f.city))].sort(), []);
  const types = useMemo(() => [...new Set(facilities.map((f) => f.type))].sort(), []);
  const allServices = useMemo(() => {
    const s = new Set();
    facilities.forEach((f) => f.services.forEach((sv) => s.add(sv)));
    return [...s].sort();
  }, []);

  const results = useMemo(() => {
    return facilities.filter((f) => {
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.area.toLowerCase().includes(q) ||
        f.type.toLowerCase().includes(q);

      const effectiveType = filters.type || typeFromServiceKey;
      const matchType = !effectiveType || f.type === effectiveType;
      const matchCity = !filters.city || f.city === filters.city;
      const matchService = !filters.service || f.services.includes(filters.service);

      return matchQuery && matchType && matchCity && matchService;
    });
  }, [query, filters, typeFromServiceKey]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams((p) => {
      const np = new URLSearchParams(p);
      if (query) np.set("q", query);
      else np.delete("q");
      return np;
    });
  };

  return (
    <main className="search-results">
      <div className="search-inner">
        <h1 className="search-title">{t.search.title}</h1>
        <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
        <div className="search-layout">
          <aside>
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              cities={cities}
              types={types}
              services={allServices}
            />
          </aside>
          <section aria-label="Search results" className="results-area">
            <p className="results-count">
              <strong>{results.length}</strong> {t.search.resultsFound}
            </p>
            {results.length === 0 ? (
              <div className="empty-state" role="status">
                <span className="empty-icon" aria-hidden="true">🔍</span>
                <h2>{t.search.noResults}</h2>
                <p>{t.search.noResultsDesc}</p>
                <button
                  className="clear-filters-btn"
                  onClick={() => { setQuery(""); setFilters({ city: "", type: "", service: "" }); }}
                >
                  {t.search.clearFilters}
                </button>
              </div>
            ) : (
              <div className="results-grid">
                {results.map((f) => (
                  <FacilityCard key={f.id} facility={f} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
