/**
 * Boodoo Hero Section (MetricFlow) — Zero-dependency script.
 * Handles mobile nav collapse, FAQ dropdown toggle, demo trigger, and CTA events.
 */

class HeroSectionCentered {
  constructor(element) {
    this.el = element;
    this.demoBtn = element.querySelector('[data-hero-demo]');
    this.navToggle = element.querySelector('[data-hero-nav-toggle]');
    this.navMenu = element.querySelector('#heroNavbar');
    this.faqToggle = element.querySelector('[data-hero-faq-toggle]');
    this.faqMenu = element.querySelector('[data-hero-faq-menu]');

    this._onDemoClick = () => {
      this.el.dispatchEvent(new CustomEvent('boodoo:hero-demo', { bubbles: true }));
    };

    this._onNavToggle = () => {
      const open = this.navMenu?.classList.toggle('show');
      this.navToggle?.setAttribute('aria-expanded', String(Boolean(open)));
    };

    this._onFaqToggle = (e) => {
      e.stopPropagation();
      const open = this.faqMenu?.classList.toggle('show');
      this.faqToggle?.setAttribute('aria-expanded', String(Boolean(open)));
    };

    this._onDocClick = (e) => {
      if (this.faqMenu?.classList.contains('show') && !e.target.closest('.dropdown')) {
        this.faqMenu.classList.remove('show');
        this.faqToggle?.setAttribute('aria-expanded', 'false');
      }
    };

    this._onCtaClick = (e) => {
      const cta = e.target.closest('[data-hero-cta]');
      if (!cta) return;
      this.el.dispatchEvent(
        new CustomEvent('boodoo:hero-cta', {
          bubbles: true,
          detail: { action: cta.getAttribute('data-hero-cta') },
        })
      );
    };

    this.demoBtn?.addEventListener('click', this._onDemoClick);
    this.navToggle?.addEventListener('click', this._onNavToggle);
    this.faqToggle?.addEventListener('click', this._onFaqToggle);
    document.addEventListener('click', this._onDocClick);
    this.el.addEventListener('click', this._onCtaClick);
  }

  dispose() {
    this.demoBtn?.removeEventListener('click', this._onDemoClick);
    this.navToggle?.removeEventListener('click', this._onNavToggle);
    this.faqToggle?.removeEventListener('click', this._onFaqToggle);
    document.removeEventListener('click', this._onDocClick);
    this.el.removeEventListener('click', this._onCtaClick);
  }
}

function initHeroSections(root = document) {
  return Array.from(root.querySelectorAll('[data-boodoo="hero-section-centered"]'), (n) => new HeroSectionCentered(n));
}

if (typeof window !== 'undefined') {
  window.HeroSectionCentered = HeroSectionCentered;
  window.initHeroSections = initHeroSections;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initHeroSections());
  } else {
    initHeroSections();
  }
}
