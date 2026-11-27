import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import "./Navbar.css";

export default function Navbar() {
  const { t } = useLanguage();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="BanglaCare Home">
          <span className="brand-icon">🏥</span>
          <span className="brand-name">BanglaCare</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li><NavLink to="/" end>{t.nav.home}</NavLink></li>
            <li><NavLink to="/services">{t.nav.services}</NavLink></li>
            <li><NavLink to="/search">{t.nav.search}</NavLink></li>
            <li><NavLink to="/emergency" className={({ isActive }) => isActive ? "nav-emergency active" : "nav-emergency"}>{t.nav.emergency}</NavLink></li>
            <li><NavLink to="/about">{t.nav.about}</NavLink></li>
          </ul>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
