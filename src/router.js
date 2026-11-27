// Hash routing: #/ (home), #/catalog. Works on any static host.
const ROUTES = ['home', 'catalog'];

export function currentRoute() {
  const name = location.hash.replace(/^#\/?/, '') || 'home';
  return ROUTES.includes(name) ? name : 'home';
}

export function initRouter(onChange) {
  window.addEventListener('hashchange', () => onChange(currentRoute()));
}
