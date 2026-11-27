import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FacilityCard.css";

export default function FacilityCard({ facility }) {
  const { t } = useLanguage();
  return (
    <article className="facility-card">
      <div className="facility-card-header">
        <h3 className="facility-name">{facility.name}</h3>
        <span className="facility-type">{facility.type}</span>
        {facility.emergency && (
          <span className="emergency-badge">{t.facility.emergency}</span>
        )}
      </div>
      <dl className="facility-info">
        <div className="info-row">
          <dt>📍</dt>
          <dd>{facility.area}, {facility.city}</dd>
        </div>
        <div className="info-row">
          <dt>🕐</dt>
          <dd>{facility.hours}</dd>
        </div>
        <div className="info-row">
          <dt>📞</dt>
          <dd>{facility.phone}</dd>
        </div>
      </dl>
      <div className="facility-services">
        {facility.services.slice(0, 3).map((s) => (
          <span key={s} className="service-tag">{s}</span>
        ))}
        {facility.services.length > 3 && (
          <span className="service-tag more">+{facility.services.length - 3}</span>
        )}
      </div>
      <Link to={`/facility/${facility.id}`} className="facility-link">
        {t.facility.viewDetails}
      </Link>
    </article>
  );
}
