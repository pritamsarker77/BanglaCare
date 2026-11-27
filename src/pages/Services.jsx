import { useLanguage } from "../context/LanguageContext";
import ServiceCard from "../components/ServiceCard";
import { serviceCategories } from "../data/translations";
import "./Services.css";

export default function Services() {
  const { t } = useLanguage();
  return (
    <main className="services-page">
      <div className="page-inner">
        <h1>{t.nav.services}</h1>
        <p className="services-intro">{t.about.howDesc}</p>
        <div className="services-grid-full">
          {serviceCategories.map((cat) => (
            <ServiceCard key={cat.key} serviceKey={cat.key} icon={cat.icon} />
          ))}
        </div>
      </div>
    </main>
  );
}
