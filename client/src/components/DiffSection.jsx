import { useI18n } from '../context/I18nContext';

export default function DiffSection() {
  const { t } = useI18n();

  return (
    <section className="section diff-section alt-bg">
      <div className="container">
        <h2>{t.diffTitle}</h2>
        <div className="photos-row">
          <div className="photo-item">
            <img src="/client_1.png" alt="Client satisfait 1" className="photo-image" />
          </div>
          <div className="photo-item">
            <img src="/client_2.png" alt="Client satisfait 2" className="photo-image" />
          </div>
          <div className="photo-item">
            <img src="/client_3.png" alt="Client satisfait 3" className="photo-image" />
          </div>
        </div>
        <p>{t.diffText}</p>
        <ul className="check-list">
          {t.diffItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
