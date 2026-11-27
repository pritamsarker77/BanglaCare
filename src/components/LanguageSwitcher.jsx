import { useLanguage } from "../context/LanguageContext";
import "./LanguageSwitcher.css";

export default function LanguageSwitcher() {
  const { lang, toggleLang } = useLanguage();
  return (
    <button
      className="lang-switcher"
      onClick={toggleLang}
      aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
    >
      {lang === "en" ? "বাংলা" : "English"}
    </button>
  );
}
