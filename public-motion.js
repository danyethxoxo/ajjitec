(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const selectors = [
    '.hero h1', '.hero-text', '.hero-companies', '.hero-actions', '.hero-carousel',
    '.robok-hero .hero-kicker', '.robok-hero h1', '.robok-hero .hero-description',
    '.robok-hero .hero-actions', '.partner-caption', '.partner-logos', '.specialty-card',
    '.company-manifesto', '.company-feature', '.company-lines', '.workflow-heading', '.workflow-panel article', '.engineering-visual', '.engineering-copy', '.contact-section > *',
    '.intro-grid > *', '.section-heading > *', '.solution-card', '.service-list > div',
    '.brands .eyebrow', '.brand-row > span', '.contact-band > *',
    '.about-page-hero > *', '.about-page-overview > *', '.values-heading > *', '.value-card',
    '.catalog-hero > *', '.catalog-toolbar', '.catalog-lines', '.catalog-summary',
    '.product-breadcrumb', '.product-hero > *', '.product-specs > *', '.product-source > *'
  ].join(',');
  let observer = null;

  if (!reducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('public-motion-enabled');
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  }

  const observe = (elements) => {
    if (!elements) return;
    Array.from(elements).forEach((element, index) => {
      if (!(element instanceof Element) || element.classList.contains('public-reveal')) return;
      element.classList.add('public-reveal');
      element.style.setProperty('--reveal-order', String(index % 4));
      if (observer) observer.observe(element);
      else element.classList.add('is-visible');
    });
  };

  window.ajjitecObservePublicContent = observe;
  observe(document.querySelectorAll(selectors));

  if ('MutationObserver' in window && document.body) {
    const contentObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(selectors)) observe([node]);
          observe(node.querySelectorAll(selectors));
        });
      });
    });
    contentObserver.observe(document.body, { childList: true, subtree: true });
  }
})();
