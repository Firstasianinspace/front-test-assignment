# Subscription Paywall — Test Assignment for Hiring Company

A single-page mobile paywall for the **Amaya** brand, built as a test assignment for a Middle Frontend Developer position. The user compares annual and monthly plans, selects a subscription, and confirms the choice.

**Demo:** [https://front-test-assignment.vercel.app/](https://front-test-assignment.vercel.app/)

> ⚠️ This is a **mobile-first WebView paywall**. For the intended experience, please open on a phone or use Chrome DevTools with device emulation (e.g., iPhone 12, Slow 4G). The skeleton, font-loading, and performance optimisations are specifically designed for WebView startup delays.

---

## Задание от Hiring Company

Привет! Спасибо большое, что согласился/ась выполнить тестовое задание — для нас это важно, и мы ценим твоё время. Задание простое и творческое — оно нужно, чтобы ты мог(ла) показать свои сильные стороны.

**Задача**

Необходимо сверстать пейволл на основе имеющегося дизайна. С точки зрения функционала необходимо обрабатывать следующие случаи:

- Переключение подписок (+ сохранение выбранной подписки в переменную)
- Обработка кнопки «Оформить подписку» должна открыть alert, в котором должна быть отображена выбранная подписка

Использовать следует Vue 3 и SCSS. Допускается передача выполненной работы: архивом или ссылкой на репозиторий. ИИ использовать не запрещено, но будет оцениваться общий результат.

**Критерии оценки**

- Pixel Perfect, адаптивность и гибкость вёрстки
- Краткий способ реализации, чистота кода
- Лаконичность функциональной составляющей
- Внимание к деталям и творческий подход
- Личные уместные дополнения от себя (не уходящие от дизайна)
- Наличие уместных анимаций

> **Note:** I've added a modular structure and an adapter pattern even though the task is small, because I wanted to demonstrate how I'd set up a paywall that could be A/B tested, localised, and connected to different purchase backends. The core logic is still just ~35 lines.

---

## Stack

| Layer | Technologies |
|-------|--------------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Language | TypeScript |
| Bundler | Vite 8 |
| Styles | SCSS with design tokens and mixins |
| Testing | Vitest + Vue Test Utils + happy-dom |
| Package manager | pnpm |

---

## Quick Start

```bash
pnpm install
pnpm dev        # Vite dev server
pnpm build      # production build (with type checking)
pnpm preview    # preview production build locally
pnpm test:run   # run tests (CI-friendly)
```

## Functionality

- **Plan selection** — annual ($29.99/year) or monthly ($4.99/month, old price $6.99)
- **Subscription** — the "Subscribe" button calls a subscription adapter (in dev — `alert`)
- **Links** — "Terms & Privacy", "Restore Purchases" (UI placeholders)

> **Note:** UI copy is in Russian, matching the original design. Text constants live in `constants/paywall.ts`, so localization would be a data change rather than a markup refactor.

## Key Engineering Decisions

### Layered CSS Architecture

The static skeleton (`index.html`) and the Vue application share layout selectors but split responsibilities deliberately:

- **`public/critical.css`** — resets, the shell grid (`paywall-page*`), and skeleton styles with shimmer animation
- **Component SCSS** (in `.vue` and separate files) — visual styling: colors, typography, interactive states
- **Inline in `index.html`** — only `@font-face` with `font-display: swap`

Layout and skeleton selectors live in `critical.css`; visual styling lives in component SCSS. The two layers do not duplicate visual properties — `critical.css` handles structure and placeholders, components own the real look. This keeps first paint fast without "specificity wars" between the skeleton and the mounted UI.

### Critical CSS and Skeleton

`critical.css` is loaded via a blocking `<link>` in `<head>`. The browser receives the layout and skeleton with shimmer placeholders immediately after the HTML (without real text). This provides an instant first paint with no flash of unstyled content.

Once JS loads, Vue mounts and replaces the skeleton with the real UI. The layout classes match → zero layout shift (CLS = 0).

### Performance (Production Build)

Audit performed on the production build (`pnpm build` + `pnpm preview`) with mobile WebView emulation:

- **User-Agent:** iOS WebView
- **Viewport:** 390×844 @3x
- **Network:** Slow 4G
- **CPU:** 4× throttling

| Metric | Value | Rating |
|--------|-------|--------|
| LCP | ~1.3 s | Good (< 2.5 s) |
| CLS | 0.00 | Good |
| TTFB | 4 ms | Good |

### Production (Vercel Speed Insights)

Real-user metrics from the [deployed demo](https://front-test-assignment.vercel.app/) — mobile, production, last 7 days:

![Vercel Speed Insights — mobile production metrics](./VercelMetrics.png)

| Metric | Value |
|--------|-------|
| Real Experience Score | 100 |
| FCP | 0.8 s |
| LCP | 1.16 s |
| INP | 24 ms |
| CLS | 0 |
| TTFB | 0.43 s |

The LCP element is the `.paywall-page__subtitle` text. 99% of LCP is render delay (waiting for JS and Vue mounting). A further improvement would be to pre-render the actual subtitle text in the static HTML, so LCP fires before JS loads.

### Network

| Resource | Size | Priority |
|----------|------|----------|
| `critical.css` | 3.6 KB | Blocking |
| CSS bundle | 4.5 KB (gzip 1.2 KB) | Blocking |
| JS bundle | 66 KB (gzip 26 KB) | Deferred (module) |
| `Inter-Regular.woff2` | 115 KB | After render |
| `Inter-Bold.woff2` | 118 KB | After render |
| `logo.svg` | ~5 KB | Preloaded |

Fonts are loaded with `font-display: swap` — text is always visible immediately.

### Fonts

Self-hosted for privacy and control over loading. `font-display: swap` is used so text is never hidden while waiting for the font.

Potential improvement: subset to Cyrillic+Latin (expected reduction to ~30 KB) or switch to `system-ui` for instant rendering in WebView.

### Accessibility (Lighthouse)

- **Score:** 94 (Best Practices: 100)
- Semantic structure: `<main>`, `<section>`, `role="radiogroup"`, keyboard navigation (Enter/Space)

### Testing

- Vitest + Vue Test Utils + happy-dom
- **26 tests:** `useSubscription`, `SubscriptionOption`, `BaseButton`
- `pnpm test:run` for CI

## What Can Be Improved

### Short-term

1. **Remove render-blocking CSS bundle** — merge with `critical.css` or load asynchronously (gain ~1 s on LCP)
2. **Move LCP text into static HTML** — so LCP no longer depends on JS
3. **Subset fonts** — reduce Inter to 30 KB (Cyrillic+Latin) or replace with `system-ui`

### Long-term (if this were a real product)

4. **Analytics hooks** — a single `watch` inside `useSubscription()` to track selections and CTA clicks
5. **Localization** — wire `paywall.ts` constants to an i18n layer
6. **A/B test flags** — swap adapters or component variants based on experiment config
7. **E2E tests** — cover the full selection → subscribe flow in a real browser

---

## Architectural Decisions (Built to Grow)

*The task was a simple paywall, but I structured it so common product changes have an obvious place to land — without a rewrite.*

### Modular domain logic (`subscription/`)

Plans, prices, and selection rules are isolated from UI components. Adding a new plan variant or adjusting discount logic only touches this module — the components don't change. If pricing experiments become necessary, the decoupling keeps changes small and safe.

### Adapter pattern for subscriptions

The purchase flow sits behind a `subscribeAdapter` interface. Components never know whether the backend is an `alert()`, a native bridge, or an API call. Swapping the entire purchase experience for a test group means changing one adapter, not touching UI code.

### Composable as a single seam for analytics

`useSubscription()` owns all user interaction state. Later, a single `watch` or event bus inside this composable can track every selection and CTA click — consistently, without scattering tracking calls throughout components.

### Component layers for visual iteration

`BaseButton` → `PrimaryButton` / `SubscriptionOption` — logic lives in the primitive, appearance in wrappers. A new button style or card layout is a new wrapper or prop change, not a copy-paste of interaction code.

### Performance as a stable baseline

The paywall hits Vercel Mobile 100, LCP ~1.3 s, and CLS 0 on slow connections. A fast, stable load means future visual changes won't accidentally skew conversion data through layout shift or slow paint.

### CSS tokens for cheap visual tweaks

Design tokens (`_colors.scss`, `_typography.scss`) let you adjust colors, radii, or typography by overriding variables — without touching component markup. `critical.css` keeps the shell painting instantly even as visual styles evolve.

### Unit tests on core logic

The composable and adapter are unit-tested. When business rules or pricing change, tests catch regressions before they reach users — especially useful when iterating on visual variants that share the same logic underneath.

*This structure gives a clean foundation that can be extended into a full paywall product without a rewrite.*

---

## Project Structure

```
public/
  critical.css           ← critical CSS (grid + skeleton)
src/
  subscription/          ← subscription domain module
  components/            ← UI components (FeatureList, PrimaryButton, SubscriptionOption)
  shared/
    ui/BaseButton/       ← accessible button primitive
    styles/              ← tokens, mixins, reset, global styles
  pages/PaywallPage/     ← screen composer
  constants/paywall.ts   ← text constants
index.html               ← static skeleton + @font-face
```

Alias `@/` → `src/`.
