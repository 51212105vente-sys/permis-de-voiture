import { useNavigate } from 'react-router-dom';
import { countryConfig } from '../i18n/translations';
import TopBanner from '../components/TopBanner';
import './HomePage.css';

const COUNTRY_CHOICES = ['DE', 'NL', 'NO'];
const LANGUAGE_CHOICES = [
  { code: 'FR', language: 'fr', label: 'Français', flagUrl: 'https://flagcdn.com/w40/fr.png' },
  { code: 'IT', language: 'it', label: 'Italien', flagUrl: 'https://flagcdn.com/w40/it.png' },
];

export default function HomePage() {
  const navigate = useNavigate();

  function selectCountry(code) {
    const config = countryConfig[code];
    sessionStorage.setItem('selectedCountry', code);
    sessionStorage.setItem('selectedLanguage', config.language);
    navigate(`/site?lang=${config.language}&country=${code}`);
  }

  function selectLanguage(code, language) {
    sessionStorage.setItem('selectedCountry', code);
    sessionStorage.setItem('selectedLanguage', language);
    navigate(`/site?lang=${language}&country=${code}`);
  }

  return (
    <div className="home-page">
      <TopBanner text="Satisfaction garantie · Remboursement · Permis en 7 jours ouvrés" />

      <main className="home-main">
        <div className="home-card">
          <h1 className="home-title">Bienvenue</h1>
          <p className="home-subtitle">Choisissez votre pays ou votre langue</p>

          <div className="country-grid">
            {COUNTRY_CHOICES.map((code) => {
              const config = countryConfig[code];
              return (
                <button
                  key={code}
                  type="button"
                  className="country-btn"
                  onClick={() => selectCountry(code)}
                >
                  <img src={config.flagUrl} alt={config.name.fr} className="country-flag-img" width="24" height="16" />
                  <span className="country-name">{config.name.fr}</span>
                </button>
              );
            })}
          </div>

          <div className="language-divider">
            <span>ou choisissez une langue</span>
          </div>

          <div className="language-grid">
            {LANGUAGE_CHOICES.map(({ code, language, label, flagUrl }) => (
              <button
                key={code}
                type="button"
                className="country-btn language-btn"
                onClick={() => selectLanguage(code, language)}
              >
                <img src={flagUrl} alt={label} className="country-flag-img" width="24" height="16" />
                <span className="country-name">{label}</span>
              </button>
            ))}
          </div>

          <p className="home-footer">Sélectionnez un pays pour continuer</p>
        </div>
      </main>
    </div>
  );
}
