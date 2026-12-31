<script setup lang="ts">
import { ref } from 'vue';
import '../html/hero-section-centered.css';

const emit = defineEmits<{
  (e: 'demo-click'): void;
  (e: 'cta-click', action: 'demo' | 'features'): void;
}>();

const navOpen = ref(false);
const faqOpen = ref(false);
</script>

<template>
  <section class="boodoo-hero" aria-label="MetricFlow hero section">
    <header class="container py-1">
      <nav class="navbar navbar-expand-lg p-0" aria-label="Primary navigation">
        <div class="d-flex align-items-center justify-content-between w-100">
          <a href="#top" class="navbar-brand text-decoration-none fs-xl fw-bold text-body m-0">
            <span>Metric</span><span class="text-primary">Flow</span>
          </a>

          <button
            type="button"
            class="navbar-toggler btn btn-outline-secondary btn-sm d-lg-none"
            aria-controls="heroNavbar"
            :aria-expanded="navOpen"
            aria-label="Toggle navigation"
            @click="navOpen = !navOpen"
          >
            <i class="hi-menu fs-lg" aria-hidden="true"></i>
          </button>
        </div>

        <div id="heroNavbar" class="collapse navbar-collapse justify-content-lg-between gap-1 mt-1 mt-lg-0" :class="{ show: navOpen }">
          <ul class="navbar-nav d-flex flex-column flex-lg-row align-items-lg-center gap-1 mx-lg-auto mb-0 list-unstyled">
            <li class="nav-item">
              <a href="#discover" class="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Discover</a>
            </li>
            <li class="nav-item">
              <a href="#exhibit" class="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Exhibit</a>
            </li>
            <li class="nav-item">
              <a href="#pricing" class="nav-link text-decoration-none text-body fw-medium fs-sm p-0">Pricing</a>
            </li>
            <li class="nav-item dropdown">
              <button
                type="button"
                class="nav-link btn border-0 p-0 text-body fw-medium fs-sm d-inline-flex align-items-center dropdown-toggle"
                :aria-expanded="faqOpen"
                @click="faqOpen = !faqOpen"
              >
                <span>FAQ</span>
              </button>
              <ul class="dropdown-menu rounded-3 shadow-sm border" :class="{ show: faqOpen }">
                <li><a class="dropdown-item fs-sm" href="#faq-getting-started">Getting Started</a></li>
                <li><a class="dropdown-item fs-sm" href="#faq-billing">Billing &amp; Plans</a></li>
                <li><a class="dropdown-item fs-sm" href="#faq-security">Security &amp; Privacy</a></li>
                <li><a class="dropdown-item fs-sm" href="#faq-integrations">Integrations</a></li>
              </ul>
            </li>
          </ul>

          <a href="#get-started" class="btn btn-primary rounded-pill px-2 fw-semibold text-nowrap mt-1 mt-lg-0">
            <span>Get Started</span>
          </a>
        </div>
      </nav>
    </header>

    <main class="container py-3">
      <div class="row g-2 align-items-center">
        <div class="col-12 col-lg-6 d-flex flex-column align-items-start gap-1">
          <button
            type="button"
            class="btn bg-body border rounded-pill px-0.5 py-0.5 d-inline-flex align-items-center gap-0.5 shadow-sm"
            @click="emit('demo-click')"
          >
            <span class="badge bg-primary text-white rounded-pill px-1">New</span>
            <span class="fs-xs fw-medium text-body">Watch An Ai Demo</span>
            <span class="boodoo-hero__play bg-light text-body rounded-pill d-inline-flex align-items-center justify-content-center">
              <i class="hi-play fs-xs" aria-hidden="true"></i>
            </span>
          </button>

          <h1 class="fs-4xl fw-bold mb-0">
            <span>Turn Data</span>
            <br />
            <span>Into </span>
            <span class="text-primary">Smart Decisions</span>
          </h1>

          <p class="text-muted fs-md mb-0">
            <span>MetricFlow helps businesses visualize KPIs, forecast trends, and scale growth — all in one dashboard.</span>
          </p>

          <div class="d-flex flex-wrap gap-1 pt-0.5">
            <a href="#demo" class="btn btn-primary btn-lg rounded-pill px-2 fw-semibold" @click="emit('cta-click', 'demo')">
              <span>Get a Demo</span>
            </a>
            <a href="#features" class="btn btn-outline-primary btn-lg rounded-pill px-2 fw-semibold" @click="emit('cta-click', 'features')">
              <span>See Features</span>
            </a>
          </div>
        </div>

        <div class="col-12 col-lg-6">
          <div class="boodoo-hero__visual position-relative d-flex flex-column gap-1 justify-content-center">
            <div class="card border-0 rounded-4 shadow-sm bg-light">
              <div class="card-body p-2 d-flex flex-column gap-1">
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-sm fw-semibold text-body">Forecast Overview</span>
                  <span class="badge bg-success-subtle text-success rounded-pill">+24%</span>
                </div>

                <div class="d-flex flex-column gap-0.5">
                  <div class="d-flex justify-content-between fs-xs text-muted">
                    <span>Conversion</span>
                    <span class="fw-semibold text-body">97%</span>
                  </div>
                  <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="97" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar bg-success rounded-pill w-75"></div>
                  </div>
                </div>

                <div class="d-flex flex-column gap-0.5">
                  <div class="d-flex justify-content-between fs-xs text-muted">
                    <span>Retention</span>
                    <span class="fw-semibold text-body">81%</span>
                  </div>
                  <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="81" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar bg-info rounded-pill w-75"></div>
                  </div>
                </div>

                <div class="d-flex flex-column gap-0.5">
                  <div class="d-flex justify-content-between fs-xs text-muted">
                    <span>Expansion</span>
                    <span class="fw-semibold text-body">74%</span>
                  </div>
                  <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="74" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar bg-warning rounded-pill w-50"></div>
                  </div>
                </div>

                <div class="d-flex flex-column gap-0.5">
                  <div class="d-flex justify-content-between fs-xs text-muted">
                    <span>Churn Risk</span>
                    <span class="fw-semibold text-body">25%</span>
                  </div>
                  <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar bg-primary rounded-pill w-25"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="boodoo-hero__float-top card border-0 rounded-4 shadow-lg bg-body">
              <div class="card-body p-1 d-flex flex-column align-items-center gap-0.5">
                <div class="boodoo-hero__donut rounded-pill" role="img" aria-label="Segment breakdown chart"></div>
                <div class="d-flex flex-wrap justify-content-center gap-0.5 fs-xs text-muted">
                  <span>35%</span>
                  <span>25%</span>
                  <span>23%</span>
                  <span>4%</span>
                </div>
              </div>
            </div>

            <div class="boodoo-hero__float-bottom card border-0 rounded-4 shadow-lg bg-body">
              <div class="card-body p-1 d-flex flex-column gap-0.5">
                <div class="d-flex justify-content-between fs-xs text-muted">
                  <span>Channel Lift</span>
                  <span class="badge bg-warning-subtle text-warning rounded-pill">74%</span>
                </div>
                <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="74" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-bar bg-warning rounded-pill w-75"></div>
                </div>
                <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="61" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-bar bg-info rounded-pill w-50"></div>
                </div>
                <div class="progress boodoo-hero__bar-h rounded-pill" role="progressbar" aria-valuenow="28" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-bar bg-danger rounded-pill w-25"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </section>
</template>
