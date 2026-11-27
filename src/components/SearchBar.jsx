import { useLanguage } from "../context/LanguageContext";
import "./SearchBar.css";

export default function SearchBar({ value, onChange, onSubmit }) {
  const { t } = useLanguage();
  return (
    <form className="search-bar" onSubmit={onSubmit} role="search">
      <label htmlFor="facility-search" className="search-label">
        {t.search.searchLabel}
      </label>
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          id="facility-search"
          type="search"
          className="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.search.placeholder}
          aria-label={t.search.searchLabel}
        />
        <button type="submit" className="search-btn">{t.home.searchBtn}</button>
      </div>
    </form>
  );
}
