(() => {
  const html = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const languageButton = document.getElementById('languageToggle');
  const year = document.getElementById('year');
  const messages = window.PORTFOLIO_TRANSLATIONS || {};

  if (year) year.textContent = new Date().getFullYear();

  const safeRead = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const safeWrite = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) { /* Storage may be disabled. */ }
  };

  const savedTheme = safeRead('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') html.dataset.theme = savedTheme;
  if (themeButton) themeButton.addEventListener('click', () => {
    const next = html.dataset.theme === 'light' ? 'dark' : 'light';
    html.dataset.theme = next;
    safeWrite('portfolio-theme', next);
  });

  function setLanguage(language) {
    const locale = language === 'en' ? 'en' : 'ja';
    html.lang = locale;
    html.dataset.language = locale;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const translation = messages[element.dataset.i18n];
      if (translation && translation[locale] != null) element.textContent = translation[locale];
    });
    for (const [attribute, htmlAttribute] of [
      ['data-i18n-aria', 'aria-label'],
      ['data-i18n-title', 'title']
    ]) {
      document.querySelectorAll('[' + attribute + ']').forEach(element => {
        const translation = messages[element.getAttribute(attribute)];
        if (translation && translation[locale] != null) element.setAttribute(htmlAttribute, translation[locale]);
      });
    }

    const pageTitle = locale === 'en'
      ? 'Ishikawa | Product & Engineering Portfolio'
      : '石川 力 | Product & Engineering Portfolio';
    document.title = pageTitle;
    const description = locale === 'en'
      ? 'Technical product management, engineering leadership, and data-driven growth across web and e-commerce products.'
      : 'Web・ECサービスの0→1開発からグロース改善まで。技術と事業をつなぐテクニカルPdM・開発ディレクター／PMのポートフォリオ。';
    const ogDescription = locale === 'en'
      ? 'From discovery and architecture to delivery and experimentation—building and growing digital products.'
      : '課題発見から企画・技術設計・開発・検証まで。Webサービスの立ち上げと改善を推進します。';
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogMeta = document.querySelector('meta[property="og:description"]');
    if (descriptionMeta) descriptionMeta.content = description;
    if (ogTitle) ogTitle.content = pageTitle;
    if (ogMeta) ogMeta.content = ogDescription;

    if (languageButton) {
      languageButton.textContent = locale === 'en' ? '日本語' : 'EN';
      languageButton.setAttribute('aria-label', locale === 'en' ? '日本語に切り替える' : 'Switch language to English');
      languageButton.title = locale === 'en' ? '日本語に切り替える' : 'Switch language to English';
    }
    safeWrite('portfolio-language', locale);
  }

  const savedLanguage = safeRead('portfolio-language');
  setLanguage(savedLanguage === 'en' ? 'en' : 'ja');
  if (languageButton) languageButton.addEventListener('click', () => {
    setLanguage(html.lang === 'en' ? 'ja' : 'en');
  });
})();
