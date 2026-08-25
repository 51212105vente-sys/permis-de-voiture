import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { I18nProvider, useI18n } from '../context/I18nContext';
import TopBanner from '../components/TopBanner';
import HeroSection from '../components/HeroSection';
import WhySection from '../components/WhySection';
import DiffSection from '../components/DiffSection';
import WeHandleSection from '../components/WeHandleSection';
import CategoriesSection from '../components/CategoriesSection';
import VideoSection from '../components/VideoSection';
import TestimonialsSection from '../components/TestimonialsSection';
import PaymentSection from '../components/PaymentSection';
import FormSection from '../components/FormSection';
import ReviewsSection from '../components/ReviewsSection';
import './SitePage.css';

function SiteContent() {
  const { t, language } = useI18n();
  const [submitted, setSubmitted] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const LANGUAGES = [
    { code: 'FR', language: 'fr', label: 'Français', flagUrl: 'https://flagcdn.com/w40/fr.png' },
    { code: 'DE', language: 'de', label: 'Deutsch', flagUrl: 'https://flagcdn.com/w40/de.png' },
    { code: 'NL', language: 'nl', label: 'Nederlands', flagUrl: 'https://flagcdn.com/w40/nl.png' },
    { code: 'NO', language: 'no', label: 'Norsk', flagUrl: 'https://flagcdn.com/w40/no.png' },
    { code: 'IT', language: 'it', label: 'Italiano', flagUrl: 'https://flagcdn.com/w40/it.png' },
  ];

  const currentLang = LANGUAGES.find(l => l.language === language) || LANGUAGES[0];

  function changeLanguage(lang) {
    sessionStorage.setItem('selectedLanguage', lang.language);
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('lang', lang.language);
    window.location.href = currentUrl.toString();
  }

  return (
    <div className="site-page">
      <TopBanner text={t.topBanner} />

      <header className="site-header">
        <div className="container header-content">
          <div className="brand">
            <img src="/logo.png" alt={t.brandName} className="brand-logo" />
          </div>
          <div className="lang-selector-container">
            <button className="lang-selector-btn" onClick={() => setShowLangMenu(!showLangMenu)}>
              <img src={currentLang.flagUrl} alt={currentLang.label} className="lang-flag" width="24" height="16" />
              <span className="lang-label">{currentLang.label}</span>
              <span className="lang-caret">▼</span>
            </button>
            {showLangMenu && (
              <div className="lang-dropdown">
                {LANGUAGES.map(lang => (
                  <button key={lang.language} className="lang-option" onClick={() => changeLanguage(lang)}>
                    <img src={lang.flagUrl} alt={lang.label} className="lang-flag" width="24" height="16" />
                    <span className="lang-label">{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <HeroSection />
      <WhySection />
      <DiffSection />
      <WeHandleSection />
      <CategoriesSection />
      <VideoSection />
      <TestimonialsSection />
      <PaymentSection />
      <FormSection onSubmitted={() => setSubmitted(true)} submitted={submitted} />
      {submitted && <ReviewsSection />}
    </div>
  );
}

export default function SitePage() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('fr');
  const [country, setCountry] = useState('FR');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const urlCountry = params.get('country');

    let storedCountry = sessionStorage.getItem('selectedCountry');
    let storedLanguage = sessionStorage.getItem('selectedLanguage');

    if (urlLang) {
      storedLanguage = urlLang;
      sessionStorage.setItem('selectedLanguage', urlLang);
    }
    if (urlCountry) {
      storedCountry = urlCountry;
      sessionStorage.setItem('selectedCountry', urlCountry);
    }

    if (!storedCountry || !storedLanguage) {
      navigate('/');
      return;
    }

    setCountry(storedCountry);
    setLanguage(storedLanguage);
  }, [navigate]);

  return (
    <I18nProvider language={language} country={country}>
      <SiteContent />
    </I18nProvider>
  );
}
