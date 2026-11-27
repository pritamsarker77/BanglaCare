import { useParams, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import facilities from "../data/facilities.json";
import "./FacilityDetails.css";

export default function FacilityDetails() {
  const { id } = useParams();
  const { t } = useLanguage();
  const facility = facilities.find((f) => f.id === parseInt(id, 10));

  if (!facility) {
    return (
      <main className="details-page">
        <div className="details-inner">
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.desc}</p>
          <Link to="/search" className="back-link">← Back to Search</Link>
        </div>
      </main>
    );
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    facility.name + " " + facility.area + " " + facility.city + " Bangladesh"
  )}`;

  return (
    <main className="details-page">
      <div className="details-inner">
        <Link to="/search" className="back-link">← Back to Search</Link>
        <article className="details-card">
          <header className="details-header">
            <div>
              <h1 className="details-name">{facility.name}</h1>
              <span className="details-type">{facility.type}</span>
              {facility.emergency && (
                <span className="emergency-badge">{t.facility.emergency}</span>
              )}
            </div>
          </header>

          <div className="demo-notice-inline">
            ⚠️ Demo Data — Not a real healthcare provider
          </div>

          <dl className="details-info">
            <div className="detail-row">
              <dt>{t.facility.address}</dt>
              <dd>{facility.address}</dd>
            </div>
            <div className="detail-row">
              <dt>{t.facility.phone}</dt>
              <dd>{facility.phone}</dd>
            </div>
            <div className="detail-row">
              <dt>{t.facility.hours}</dt>
              <dd>{facility.hours}</dd>
            </div>
          </dl>

          <section className="details-services">
            <h2>{t.facility.services}</h2>
            <ul className="services-list">
              {facility.services.map((s) => (
                <li key={s} className="service-item">{s}</li>
              ))}
            </ul>
          </section>

          <div className="details-actions">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-directions"
            >
              🗺️ {t.facility.getDirections}
            </a>
            <a href="tel:+8800000000" className="btn-call" aria-label="Demo call button">
              📞 {t.facility.callNow} (Demo)
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
