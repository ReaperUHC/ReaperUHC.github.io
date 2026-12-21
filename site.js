// Shared by every page: the language and the videos.
// Loaded in <head>, so that the right language is there from the first paint.
const LANGUAGES = ['fr', 'en'];

// 1. ?lang=en in the address  2. the last choice  3. the browser  4. English
function preferredLanguage() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch { /* storage is blocked */ }
  const wanted = [new URLSearchParams(location.search).get('lang'), saved, ...navigator.languages.map((tag) => tag.slice(0, 2).toLowerCase())];
  return wanted.find((language) => LANGUAGES.includes(language)) ?? 'en';
}

// style.css hides the texts of the other language
document.documentElement.lang = preferredLanguage();

// Titles, image descriptions...: French is in the page, English in data-en (text) or data-en-<attribute>
function translate() {
  const english = document.documentElement.lang === 'en';
  for (const element of document.querySelectorAll('[data-en]')) {
    element.dataset.fr ??= element.textContent;
    element.textContent = english ? element.dataset.en : element.dataset.fr;
  }
  for (const attribute of ['alt', 'aria-label']) {
    for (const element of document.querySelectorAll(`[data-en-${attribute}]`)) {
      if (!element.hasAttribute(`data-fr-${attribute}`)) element.setAttribute(`data-fr-${attribute}`, element.getAttribute(attribute));
      element.setAttribute(attribute, element.getAttribute(`data-${english ? 'en' : 'fr'}-${attribute}`));
    }
  }
  for (const button of document.querySelectorAll('.languages button')) button.setAttribute('aria-pressed', button.lang === document.documentElement.lang);
}

function choose(language) {
  document.documentElement.lang = language;
  try { localStorage.setItem('lang', language); } catch { /* storage is blocked */ }
  // An old ?lang= in the address would win over this choice after a reload
  const url = new URL(location);
  url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  translate();
}

document.addEventListener('DOMContentLoaded', () => {
  const names = { fr: 'Français', en: 'English' };
  for (const language of LANGUAGES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = language;
    button.textContent = language.toUpperCase();
    button.setAttribute('aria-label', names[language]);
    button.addEventListener('click', () => choose(language));
    document.querySelector('.languages').append(button);
  }
  translate();

  // The videos have no sound, and only play while they are on screen.
  // They wait for a click if the visitor asked for less motion.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.3 });
  for (const video of document.querySelectorAll('video')) watcher.observe(video);
});
