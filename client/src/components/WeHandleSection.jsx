import { useI18n } from '../context/I18nContext';

export default function WeHandleSection() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container">
        <h2>{t.weHandleTitle}</h2>
        <p>{t.weHandleText}</p>
        <ul className="check-list">
          {t.weHandleItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="highlight">{t.weHandleFooter}</p>
      </div>
    </section>
  );
}
