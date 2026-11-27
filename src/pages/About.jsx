import { useLanguage } from "../context/LanguageContext";
import "./About.css";

export default function About() {
  const { t } = useLanguage();
  return (
    <main className="about-page">
      <div className="about-inner">
        <header className="about-hero">
          <span aria-hidden="true" className="about-icon">🏥</span>
          <h1>{t.about.title}</h1>
          <p className="about-subtitle">{t.about.subtitle}</p>
        </header>

        <div className="about-disclaimer" role="alert">
          ⚠️ {t.about.disclaimer}
        </div>

        <div className="about-grid">
          <section className="about-section">
            <h2>❓ {t.about.what}</h2>
            <p>{t.about.whatDesc}</p>
          </section>
          <section className="about-section">
            <h2>👥 {t.about.who}</h2>
            <p>{t.about.whoDesc}</p>
          </section>
          <section className="about-section">
            <h2>🎯 {t.about.problem}</h2>
            <p>{t.about.problemDesc}</p>
          </section>
          <section className="about-section">
            <h2>⚙️ {t.about.how}</h2>
            <p>{t.about.howDesc}</p>
          </section>
          <section className="about-section">
            <h2>🎓 {t.about.hciProject}</h2>
            <p>{t.about.hciDesc}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
