import { t } from '../i18n/i18n.js';
import { esc } from './dom.js';

function soonCard(titleKey, textKey, lang) {
  return `
    <li>
      <div class="card card--soon">
        <h2>${esc(t(titleKey, lang))}</h2>
        <p>${esc(t(textKey, lang))}</p>
        <span class="badge badge--soon">${esc(t('common.soon', lang))}</span>
      </div>
    </li>`;
}

// Views return an HTML string; app.js decides when to put it on the page.
export function renderHome(lang) {
  return `
    <section class="hero">
      <h1>${esc(t('home.title', lang))}</h1>
      <p>${esc(t('home.lead', lang))}</p>
    </section>
    <ul class="card-grid card-grid--3">
      <li>
        <a class="card card--primary" href="#/catalog">
          <h2>${esc(t('home.card.catalog.title', lang))}</h2>
          <p>${esc(t('home.card.catalog.text', lang))}</p>
        </a>
      </li>
      ${soonCard('home.card.resources.title', 'home.card.resources.text', lang)}
      ${soonCard('home.card.practice.title', 'home.card.practice.text', lang)}
    </ul>`;
}
