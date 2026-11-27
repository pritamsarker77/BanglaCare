import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./ServiceCard.css";

export default function ServiceCard({ serviceKey, icon }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const label = t.services[serviceKey];
  const desc = t.services[`${serviceKey}Desc`];
  return (
    <button
      className="service-card"
      onClick={() => navigate(`/search?service=${serviceKey}`)}
      aria-label={`Find ${label} services`}
    >
      <span className="service-icon" aria-hidden="true">{icon}</span>
      <span className="service-label">{label}</span>
      <span className="service-desc">{desc}</span>
    </button>
  );
}
