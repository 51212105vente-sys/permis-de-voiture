import { useI18n } from '../context/I18nContext';

export default function PaymentSection() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container">
        <h2>{t.paymentTitle}</h2>
        <h3>{t.paymentSubtitle}</h3>
        <div className="payment-cards">
          {t.payments.map((p) => (
            <div key={p.step} className="payment-card">
              <div className="payment-step">{p.step}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
