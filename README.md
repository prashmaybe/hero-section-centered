# hero-section-centered

SaaS analytics **Hero Section (MetricFlow)** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using native Boodoo components, `var(--boodoo-*)` tokens, and `haticons`.

## Installation

```bash
npx create-boodoo add hero-section-centered
npx create-boodoo add hero-section-centered --stack react
npx create-boodoo add hero-section-centered --stack vue
npx create-boodoo add hero-section-centered --stack react-native
```

## Included Stacks

- `html/hero-section-centered.html` + `html/hero-section-centered.css` — Complete HTML document with Boodoo CDN links, minimal custom CSS, and `haticons`
- `js/hero-section-centered.js` — Zero-dependency script dispatching `boodoo:hero-demo` and `boodoo:hero-cta` events
- `react/HeroSectionCentered.tsx` — Typed React component
- `vue/HeroSectionCentered.vue` — Vue 3 `<script setup lang="ts">` component
- `react-native/HeroSectionCentered.tsx` — React Native component using `StyleSheet.create`
- `preview/index.html` — Standalone live preview
