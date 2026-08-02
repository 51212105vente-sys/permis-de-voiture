import { useI18n } from '../context/I18nContext';

export default function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="section hero-section">
      <div className="container">
        <h2>{t.heroTitle}</h2>
        <p className="lead">{t.heroSubtitle}</p>
        <div className="hero-text">
          <p>{t.heroText1}</p>
          <p>{t.heroText2}</p>
          <p>{t.heroText3}</p>
          <p>{t.heroText4}</p>
          <p>{t.heroText5}</p>
        </div>
      </div>
    </section>
  );
}
