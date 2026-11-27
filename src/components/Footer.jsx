import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Footer.css";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span>🏥</span> BanglaCare
        </div>
        <p className="footer-disclaimer">{t.footer.disclaimer}</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">{t.nav.home}</Link>
          <Link to="/services">{t.nav.services}</Link>
          <Link to="/emergency">{t.nav.emergency}</Link>
          <Link to="/about">{t.nav.about}</Link>
        </nav>
        <p className="footer-copy">© 2025 {t.footer.rights}</p>
      </div>
    </footer>
  );
}
