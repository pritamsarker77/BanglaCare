import { useLanguage } from "../context/LanguageContext";
import "./FilterPanel.css";

export default function FilterPanel({ filters, onChange, cities, types, services }) {
  const { t } = useLanguage();
  return (
    <div className="filter-panel" aria-label="Filter options">
      <h2 className="filter-heading">Filters</h2>
      <div className="filter-group">
        <label htmlFor="filter-city">{t.search.filterCity}</label>
        <select
          id="filter-city"
          value={filters.city}
          onChange={(e) => onChange({ ...filters, city: e.target.value })}
        >
          <option value="">{t.search.allCities}</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="filter-type">{t.search.filterType}</label>
        <select
          id="filter-type"
          value={filters.type}
          onChange={(e) => onChange({ ...filters, type: e.target.value })}
        >
          <option value="">{t.search.allTypes}</option>
          {types.map((tp) => <option key={tp} value={tp}>{tp}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="filter-service">{t.search.filterService}</label>
        <select
          id="filter-service"
          value={filters.service}
          onChange={(e) => onChange({ ...filters, service: e.target.value })}
        >
          <option value="">{t.search.allServices}</option>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {(filters.city || filters.type || filters.service) && (
        <button
          className="clear-filters"
          onClick={() => onChange({ city: "", type: "", service: "" })}
        >
          {t.search.clearFilters}
        </button>
      )}
    </div>
  );
}
