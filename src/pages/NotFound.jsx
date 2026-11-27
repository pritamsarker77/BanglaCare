import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./NotFound.css";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="not-found">
      <div className="not-found-inner">
        <span className="not-found-icon" aria-hidden="true">🔍</span>
        <h1>404</h1>
        <h2>{t.notFound.title}</h2>
        <p>{t.notFound.desc}</p>
        <Link to="/" className="not-found-btn">{t.notFound.home}</Link>
      </div>
    </main>
  );
}
