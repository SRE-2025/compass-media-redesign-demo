import { services } from './editorial-content.mjs';

export function renderNavigation({ es, slug, active, contactPath, logo, toggle }) {
  const t = (english, spanish) => es ? spanish : english;
  const language = es ? 'es' : 'en';
  const serviceLinks = [
    ['social-content', t('Social & content', 'Redes y contenido')],
    ['brand-web', t('Brand & web', 'Marca y web')],
    ['ads-video', t('Campaigns', 'Campañas')],
    ['services', t('All services', 'Todos los servicios')]
  ];
  const studioLinks = [
    ['work', t('Concept portfolio', 'Portafolio de conceptos')],
    ['films', t('Studio films', 'Videos del estudio')],
    ['about', t('Meet Compass', 'Conoce Compass')],
    ['notes', t('Campaign journal', 'Cuaderno de campañas')]
  ];
  const family = services.find((service) => service.slug === slug || service[language][2].includes(slug));
  const section = family?.slug || active;
  function list(items) {
    return items.map(([page, name]) => {
      const current = page === slug ? ' aria-current="page"' : page === section ? ' aria-current="location"' : '';
      return '<li><a href="' + page + '.html"' + current + '>' + name.replaceAll('&', '&amp;') + '</a></li>';
    }).join('');
  }

  return `<header class="compass-header">
    <div class="wrap compass-bar">
      <a class="wordmark compass-brand" href="index.html"${slug === 'index' ? ' aria-current="page"' : ''}>${logo}</a>
      <nav class="agency-nav" aria-label="${t('Main navigation', 'Navegación principal')}"><ul>${list([
        ['services', t('Services', 'Servicios')], ['films', t('Studio films', 'Videos del estudio')], ['about', t('Meet Compass', 'Conoce Compass')]
      ])}</ul></nav>
      <a class="compass-inquire" href="${contactPath}"${slug === 'contact' ? ' aria-current="page"' : ''}>${t('Start a project', 'Inicia un proyecto')}</a>
      <div class="compass-switch">${toggle}</div>
      <details class="compass-disclosure">
        <summary aria-controls="compass-navigation"><span class="compass-menu-label">${t('Menu', 'Menú')}</span><span class="compass-close-label">${t('Close', 'Cerrar')}</span><span class="compass-menu-icon" aria-hidden="true"></span></summary>
        <nav class="compass-panel" id="compass-navigation" aria-label="${t('Site navigation', 'Navegación del sitio')}">
          <div class="compass-menu-group"><p>${t('Explore Compass', 'Explora Compass')}</p><ul class="compass-main-links">${list(studioLinks)}</ul></div>
          <div class="compass-menu-group"><p>${t('Services', 'Servicios')}</p><ul class="compass-studio-links">${list(serviceLinks)}</ul></div>
          <a class="compass-mobile-inquiry" href="${contactPath}"${slug === 'contact' ? ' aria-current="page"' : ''}>${t('Start a project', 'Inicia un proyecto')}</a>
        </nav>
      </details>
    </div>
  </header>`;
}
