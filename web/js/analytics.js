/**
 * Módulo de Google Analytics 4 (GA4) para Web & PWA
 * Diferencia acessos via PWA instalada ('pwa') vs navegador ('browser')
 * e rastreia instalações da PWA ('pwa_installed').
 */

const GA_MEASUREMENT_ID = 'G-VR3H232WN8';

/**
 * Detecta se a aplicação está rodando como PWA instalada ou no navegador.
 * @returns {'pwa' | 'browser'}
 */
export function detectAppAccessMode() {
  const isStandaloneDisplay = Boolean(
    window.matchMedia && window.matchMedia('(display-mode: standalone)').matches
  );
  const isIosStandalone = window.navigator.standalone === true;
  const isAndroidTwa = document.referrer.startsWith('android-app://');

  return isStandaloneDisplay || isIosStandalone || isAndroidTwa ? 'pwa' : 'browser';
}

/**
 * Inicializa o Google Analytics 4 via gtag.js enviando `app_mode` no page_view
 * e ouvindo o evento `appinstalled`.
 */
export function initAnalytics() {
  window.dataLayer = window.dataLayer || [];

  // gtag.js exige objetos IArguments (não arrays), portanto usamos `arguments`
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  const accessMode = detectAppAccessMode();

  gtag('js', new Date());
  gtag('set', { app_mode: accessMode });
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
  gtag('event', 'page_view', { app_mode: accessMode });

  window.addEventListener('appinstalled', () => {
    gtag('set', { app_mode: 'pwa' });
    gtag('event', 'pwa_installed', { app_mode: 'pwa' });
  });
}
