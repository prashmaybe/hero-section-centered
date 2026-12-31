import React, { useState } from 'react';
import '../html/hero-section-centered.css';

export interface HeroSectionCenteredProps {
  onDemoClick?: () => void;
  onCtaClick?: (action: 'demo' | 'features') => void;
  className?: string;
}

export function HeroSectionCentered({
  onDemoClick,
  onCtaClick,
  className = '',
}: HeroSectionCenteredProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  return (
    <section className={`boodoo-hero ${className}`.trim()} aria-label="MetricFlow hero section">
      <header className="container py-1">
        <nav className="navbar navbar-expand-lg p-0" aria-label="Primary navigation">
          <div className="d-flex align-items-center justify-content-between w-100">
            <a href="#top" className="navbar-brand text-decoration-none fs-xl fw-bold text-body m-0">
              <span>Metric</span><span className="text-primary">Flow</span>
            </a>

            <button
              type="button"
              className="navbar-toggler btn btn-outline-secondary btn-sm d-lg-none"
              aria-controls="heroNavbar"
              aria-expanded={navOpen}
              aria-label="Toggle navigation"
              onClick={() => setNavOpen((open) => !open)}
            >
              <i className="hi-menu fs-lg" aria-hidden="true" />
            </button>
          </div>

          <div id="heroNavbar" className={`collapse navbar-collapse justify-content-lg-between gap-1 mt-1 mt-lg-0${navOpen ? ' show' : ''}`}>
            <ul className="navbar-nav d-flex flex-column flex-lg-row align-items-lg-center gap-1 mx-lg-auto mb-0 list-unstyled">
              <li className="nav-item">
                <a href="#discover" className="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Discover</a>
              </li>
              <li className="nav-item">
                <a href="#exhibit" className="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Exhibit</a>
              </li>
              <li className="nav-item">
                <a href="#pricing" className="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Pricing</a>
              </li>
              <li className="nav-item dropdown">
                <button
                  type="button"
                  className="nav-link btn border-0 p-0 text-body fw-medium fs-sm d-inline-flex align-items-center dropdown-toggle"
                  aria-expanded={faqOpen}
                  onClick={() => setFaqOpen((open) => !open)}
                >
                  <span>FAQ</span>
                </button>
                <ul className={`dropdown-menu rounded-3 shadow-sm border${faqOpen ? ' show' : ''}`}>
                  <li><a className="dropdown-item fs-sm" href="#faq-getting-started">Getting Started</a></li>
                  <li><a className="dropdown-item fs-sm" href="#faq-billing">Billing &amp; Plans</a></li>
                  <li><a className="dropdown-item fs-sm" href="#faq-security">Security &amp; Privacy</a></li>
                  <li><a className="dropdown-item fs-sm" href="#faq-integrations">Integrations</a></li>
                </ul>
              </li>
            </ul>

            <a href="#get-started" className="btn btn-primary rounded-pill px-2 fw-semibold text-nowrap mt-1 mt-lg-0">
              <span>Get Started</span>
            </a>
          </div>
        </nav>
      </header>

      <main className="container py-3">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-lg-6 d-flex flex-column align-items-start gap-1">
            <button
              type="button"
              className="btn bg-body border rounded-pill px-0.5 py-0.5 d-inline-flex align-items-center gap-0.5 shadow-sm"
              onClick={onDemoClick}
            >
              <span className="badge bg-primary text-white rounded-pill px-1">New</span>
              <span className="fs-xs fw-medium text-body">Watch An Ai Demo</span>
              <span className="boodoo-hero__play bg-light text-body rounded-pill d-inline-flex align-items-center justify-content-center">
                <i className="hi-play fs-xs" aria-hidden="true" />
              </span>
            </button>

            <h1 className="fs-4xl fw-bold mb-0">
              <span>Turn Data</span>
              <br />
              <span>Into </span>
              <span className="text-primary">Smart Decisions</span>
            </h1>

            <p className="text-muted fs-md mb-0">
              <span>MetricFlow helps businesses visualize KPIs, forecast trends, and scale growth — all in one dashboard.</span>
            </p>

            <div className="d-flex flex-wrap gap-1 pt-0.5">
              <a
                href="#demo"
                className="btn btn-primary btn-lg rounded-pill px-2 fw-semibold"
                onClick={() => onCtaClick?.('demo')}
              >
                <span>Get a Demo</span>
              </a>
              <a
                href="#features"
                className="btn btn-outline-primary btn-lg rounded-pill px-2 fw-semibold"
                onClick={() => onCtaClick?.('features')}
              >
                <span>See Features</span>
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="boodoo-hero__visual position-relative d-flex flex-column gap-1 justify-content-center">
              <div className="card border-0 rounded-4 shadow-sm bg-light">
                <div className="card-body p-2 d-flex flex-column gap-1">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="fs-sm fw-semibold text-body">Forecast Overview</span>
                    <span className="badge bg-success-subtle text-success rounded-pill">+24%</span>
                  </div>

                  <div className="d-flex flex-column gap-0.5">
                    <div className="d-flex justify-content-between fs-xs text-muted">
                      <span>Conversion</span>
                      <span className="fw-semibold text-body">97%</span>
                    </div>
                    <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={97} aria-valuemin={0} aria-valuemax={100}>
                      <div className="progress-bar bg-success rounded-pill w-75" />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-0.5">
                    <div className="d-flex justify-content-between fs-xs text-muted">
                      <span>Retention</span>
                      <span className="fw-semibold text-body">81%</span>
                    </div>
                    <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={81} aria-valuemin={0} aria-valuemax={100}>
                      <div className="progress-bar bg-info rounded-pill w-75" />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-0.5">
                    <div className="d-flex justify-content-between fs-xs text-muted">
                      <span>Expansion</span>
                      <span className="fw-semibold text-body">74%</span>
                    </div>
                    <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={74} aria-valuemin={0} aria-valuemax={100}>
                      <div className="progress-bar bg-warning rounded-pill w-50" />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-0.5">
                    <div className="d-flex justify-content-between fs-xs text-muted">
                      <span>Churn Risk</span>
                      <span className="fw-semibold text-body">25%</span>
                    </div>
                    <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}>
                      <div className="progress-bar bg-primary rounded-pill w-25" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="boodoo-hero__float-top card border-0 rounded-4 shadow-lg bg-body">
                <div className="card-body p-1 d-flex flex-column align-items-center gap-0.5">
                  <div className="boodoo-hero__donut rounded-pill" role="img" aria-label="Segment breakdown chart" />
                  <div className="d-flex flex-wrap justify-content-center gap-0.5 fs-xs text-muted">
                    <span>35%</span>
                    <span>25%</span>
                    <span>23%</span>
                    <span>4%</span>
                  </div>
                </div>
              </div>

              <div className="boodoo-hero__float-bottom card border-0 rounded-4 shadow-lg bg-body">
                <div className="card-body p-1 d-flex flex-column gap-0.5">
                  <div className="d-flex justify-content-between fs-xs text-muted">
                    <span>Channel Lift</span>
                    <span className="badge bg-warning-subtle text-warning rounded-pill">74%</span>
                  </div>
                  <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={74} aria-valuemin={0} aria-valuemax={100}>
                    <div className="progress-bar bg-warning rounded-pill w-75" />
                  </div>
                  <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={61} aria-valuemin={0} aria-valuemax={100}>
                    <div className="progress-bar bg-info rounded-pill w-50" />
                  </div>
                  <div className="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow={28} aria-valuemin={0} aria-valuemax={100}>
                    <div className="progress-bar bg-danger rounded-pill w-25" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
}

export default HeroSectionCentered;
