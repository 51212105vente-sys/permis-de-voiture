import { useI18n } from '../context/I18nContext';

export default function TestimonialsSection() {
  const { t } = useI18n();

  return (
    <section className="section alt-bg">
      <div className="container">
        <h2>{t.testimonialsTitle}</h2>
        <p>{t.testimonialsText}</p>
      </div>
    </section>
  );
}
