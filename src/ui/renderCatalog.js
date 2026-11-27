import { t, pick } from '../i18n/i18n.js';
import { getFaculties, getCourses } from '../services/dataService.js';
import { esc } from './dom.js';

export async function renderCatalog(lang) {
  const [faculties, courses] = await Promise.all([getFaculties(), getCourses()]);

  if (faculties.length === 0) {
    return `<p class="notice notice--error" role="alert">${esc(t('error.load', lang))}</p>`;
  }

  const courseById = new Map(courses.map((c) => [c.id, c]));

  const cards = faculties.map((f) => {
    const chips = (f.subjectIds || [])
      .map((id) => courseById.get(id))
      .filter(Boolean)
      .map((c) => `<li class="chip">${esc(pick(c.title, lang))}</li>`)
      .join('');
    const badge = f.placeholder
      ? `<span class="badge badge--warning">${esc(t('common.sample', lang))}</span>`
      : '';
    return `
      <li class="card">
        <h2>${esc(pick(f.title, lang))}</h2>
        ${badge}
        <p class="card-label">${esc(t('catalog.subjects', lang))}</p>
        <ul class="chips">${chips}</ul>
      </li>`;
  }).join('');

  return `
    <h1>${esc(t('catalog.title', lang))}</h1>
    <p>${esc(t('catalog.lead', lang))}</p>
    <p class="notice">${esc(t('catalog.notice', lang))}</p>
    <ul class="card-grid card-grid--2">${cards}</ul>`;
}
