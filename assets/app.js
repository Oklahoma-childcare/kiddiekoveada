// No external JavaScript dependencies. This file supports navigation and editable content.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
// Editable settings are supplied in content/site.json. The static HTML serves as
// the SEO-friendly initial document and fallback if JavaScript is disabled.
async function hydrateBusinessContent() {
  try {
    const response = await fetch('/content/site.json');
    if (!response.ok) return;
    const data = await response.json();
    const setText = (selector, value) => {
      const element = document.querySelector(selector);
      if (element && typeof value === 'string') element.textContent = value;
    };
    const setHref = (selector, url) => {
      const element = document.querySelector(selector);
      if (element && typeof url === 'string') element.setAttribute('href', url);
    };
    setText('.contact-row[href^="tel:"] strong', data.phone);
    setHref('.contact-row[href^="tel:"]', 'tel:+1' + String(data.phone || '').replace(/\D/g, ''));
    setText('.contact-row[href^="mailto:"] strong', data.email);
    setHref('.contact-row[href^="mailto:"]', 'mailto:' + data.email);
    setHref('.social-icon', data.facebookUrl);
    setHref('.simple-link', data.officialUrl);
  } catch (error) { console.warn('Editable content could not load; prerendered details remain available.', error); }
}
hydrateBusinessContent();
