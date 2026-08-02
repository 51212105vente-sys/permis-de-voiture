import { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const CATEGORIES = ['B', 'BE', 'C', 'CE', 'D'];

export default function FormSection({ onSubmitted, submitted }) {
  const { t, country, countryName, language } = useI18n();
  const [form, setForm] = useState({
    nom: '',
    lieuNaissance: '',
    villeResidence: '',
    numeroIdentite: '',
    categorie: '',
    whatsapp: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.nom || !form.lieuNaissance || !form.villeResidence || !form.numeroIdentite || !form.categorie || !form.whatsapp || !form.email) {
      setError(t.formError);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/demandes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country,
          countryName,
          language,
          nom: form.nom,
          lieuNaissance: form.lieuNaissance,
          villeResidence: form.villeResidence,
          numeroIdentite: form.numeroIdentite,
          categorie: form.categorie,
          whatsapp: form.whatsapp,
          email: form.email,
        }),
      });

      if (!res.ok) throw new Error('Erreur');

      onSubmitted();
      window.scrollTo({ top: document.getElementById('confirmation')?.offsetTop - 20, behavior: 'smooth' });
    } catch {
      setError(t.formErrorSubmit);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section form-section alt-bg" id="formulaire">
      <div className="container">
        <h2>{t.formTitle}</h2>
        <p>{t.formSubtitle}</p>

        {!submitted ? (
          <form className="demande-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="pays">{t.formCountry}</label>
              <input id="pays" type="text" value={countryName} readOnly className="readonly" />
            </div>

            <div className="form-group">
              <label htmlFor="nom">{t.formName}</label>
              <input id="nom" name="nom" type="text" value={form.nom} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="lieuNaissance">{t.formBirthPlace}</label>
              <input id="lieuNaissance" name="lieuNaissance" type="text" value={form.lieuNaissance} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="villeResidence">{t.formResidence}</label>
              <input id="villeResidence" name="villeResidence" type="text" value={form.villeResidence} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="numeroIdentite">{t.formIdNumber}</label>
              <input id="numeroIdentite" name="numeroIdentite" type="text" value={form.numeroIdentite} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="categorie">{t.formCategory}</label>
              <select id="categorie" name="categorie" value={form.categorie} onChange={handleChange} required>
                <option value="">{t.selectCategory}</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="whatsapp">{t.formWhatsapp}</label>
              <input id="whatsapp" name="whatsapp" type="tel" value={form.whatsapp} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="email">{t.formEmail}</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? t.formSending : t.formSubmit}
            </button>
          </form>
        ) : (
          <div className="confirmation-box" id="confirmation">
            <div className="confirmation-icon">✓</div>
            <h3>{t.confirmTitle}</h3>
            <p>{t.confirmText}</p>
          </div>
        )}
      </div>
    </section>
  );
}
