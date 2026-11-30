(() => {
  const steps = [...document.querySelectorAll('[data-story-step]')];
  const images = [...document.querySelectorAll('[data-story-image]')];
  const index = document.querySelector('[data-story-index]');
  if (!steps.length || !images.length) return;

  const activate = (key) => {
    images.forEach((image) => {
      const active = image.dataset.storyImage === key;
      image.classList.toggle('is-active', active);
      image.setAttribute('aria-hidden', String(!active));
    });
    steps.forEach((step) => {
      const active = step.dataset.storyStep === key;
      step.classList.toggle('is-active', active);
      if (active) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    if (index) {
      const activeIndex = steps.findIndex((step) => step.dataset.storyStep === key) + 1;
      index.textContent = String(activeIndex).padStart(2, '0');
    }
  };

  activate(steps[0].dataset.storyStep);
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => Math.abs(a.boundingClientRect.top - innerHeight * 0.45) - Math.abs(b.boundingClientRect.top - innerHeight * 0.45));
    if (visible[0]) activate(visible[0].target.dataset.storyStep);
  }, { rootMargin: '-28% 0px -46% 0px', threshold: 0 });

  steps.forEach((step) => observer.observe(step));
})();
