import { useI18n } from '../context/I18nContext';

export default function ReviewsSection() {
  const { t } = useI18n();

  return (
    <section className="section reviews-section">
      <div className="container">
        <h2>{t.reviewsTitle}</h2>
        <div className="reviews-grid">
          {t.reviews.map((review) => (
            <div key={review.name} className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h4>{review.name}</h4>
              <p>« {review.text} »</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
