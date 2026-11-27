import { useLanguage } from "../context/LanguageContext";
import FacilityCard from "../components/FacilityCard";
import facilities from "../data/facilities.json";
import "./Emergency.css";

export default function Emergency() {
  const { t } = useLanguage();
  const emergencyFacilities = facilities.filter((f) => f.emergency);

  return (
    <main className="emergency-page">
      <div className="emergency-inner">
        <div className="emergency-alert" role="alert">
          <span className="alert-icon" aria-hidden="true">🚨</span>
          <div>
            <h1>{t.emergency.title}</h1>
            <p>{t.emergency.warning}</p>
          </div>
        </div>

        <section className="emergency-numbers" aria-label="Emergency contact numbers">
          <h2>Emergency Numbers (Bangladesh)</h2>
          <div className="numbers-grid">
            <div className="number-card national">
              <span className="number-icon" aria-hidden="true">🆘</span>
              <div className="number-label">{t.emergency.nationalEmergency}</div>
              <a href="tel:999" className="number-value">999</a>
            </div>
            <div className="number-card">
              <span className="number-icon" aria-hidden="true">🔥</span>
              <div className="number-label">{t.emergency.fireService}</div>
              <a href="tel:102" className="number-value">102</a>
            </div>
            <div className="number-card">
              <span className="number-icon" aria-hidden="true">👮</span>
              <div className="number-label">{t.emergency.police}</div>
              <a href="tel:999" className="number-value">999</a>
            </div>
            <div className="number-card">
              <span className="number-icon" aria-hidden="true">🚑</span>
              <div className="number-label">{t.emergency.ambulance}</div>
              <a href="tel:199" className="number-value">199</a>
            </div>
          </div>
          <p className="official-note">✅ {t.emergency.note}</p>
        </section>

        <section className="emergency-facilities-section">
          <h2>{t.emergency.emergencyFacilities}</h2>
          <div className="demo-warn">⚠️ All facility information below is demo/sample data only.</div>
          <div className="emergency-facilities-grid">
            {emergencyFacilities.map((f) => (
              <FacilityCard key={f.id} facility={f} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
