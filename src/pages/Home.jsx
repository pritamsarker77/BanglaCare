import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import ServiceCard from "../components/ServiceCard";
import { serviceCategories } from "../data/translations";
import "./Home.css";

export default function Home() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    else navigate("/search");
  };

  return (
    <main className="home">
      <div className="demo-notice" role="alert">
        {t.home.demoNotice}
      </div>

      <section className="hero" aria-label="Search healthcare services">
        <div className="hero-inner">
          <h1 className="hero-heading">{t.home.heading}</h1>
          <p className="hero-sub">{t.home.subtitle}</p>
          <form className="hero-search" onSubmit={handleSearch} role="search">
            <label htmlFor="hero-search-input" className="sr-only">
              {t.search.searchLabel}
            </label>
            <div className="hero-search-wrap">
              <span aria-hidden="true" className="hero-search-icon">🔍</span>
              <input
                id="hero-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="hero-search-input"
              />
              <button type="submit" className="hero-search-btn">
                {t.home.searchBtn}
              </button>
            </div>
          </form>
        </div>
      </section>

      <div className="emergency-banner">
        <span>🚨</span>
        <strong>{t.home.emergencyBanner}</strong>
        <a href="tel:999" className="call-999">Call 999</a>
      </div>

      <section className="services-section">
        <div className="section-inner">
          <h2 className="section-title">{t.home.categories}</h2>
          <div className="services-grid">
            {serviceCategories.map((cat) => (
              <ServiceCard key={cat.key} serviceKey={cat.key} icon={cat.icon} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
