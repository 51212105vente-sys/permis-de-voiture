import { useI18n } from '../context/I18nContext';

export default function WhySection() {
  const { t } = useI18n();

  return (
    <section className="section why-section">
      <div className="container grid-2">
        <div>
          <h2>{t.whyTitle}</h2>
          <p className="lead">{t.whySubtitle}</p>
          <h3>{t.servicesTitle}</h3>
          <ul className="check-list">
            {t.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="image-wrapper">
          <img src="/happy_driver.png" alt="Candidat heureux tenant son permis de conduire" className="happy-driver-image" />
        </div>
      </div>
    </section>
  );
}
