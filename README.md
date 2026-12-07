# Sitecraft — Microsite Builder Prototype

A high-fidelity click-through prototype of an enterprise microsite builder:
Login → Microsite Type → Portal Selection → Template Gallery → Dashboard →
Editor → Preview → Publish.

## Run it locally

Requires [Node.js](https://nodejs.org) (LTS) installed.

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

## Notes

- A pill switcher pinned at the bottom of the screen lets you jump directly
  to any of the 8 screens instead of clicking through the whole flow.
- Built with React + Vite + Tailwind CSS + lucide-react icons.
- To build a production bundle: `npm run build` (output in `dist/`).

## Technical evidence

[![Technical evidence](https://github.com/Nandini905/Micromind/actions/workflows/technical-evidence.yml/badge.svg?branch=technical-evidence)](https://github.com/Nandini905/Micromind/actions/workflows/technical-evidence.yml)

```bash
npm ci
node --test tests/engines.test.js
npm run build
````

The Node test suite checks design URL classification, template conversion section structure, unique section IDs, and brief generation metadata. CI also verifies the production build and publishes logs.

The brief engine is rule/template-based; sample design conversion does not prove live Figma or Lovable extraction. Generated statistics, testimonials and compliance statements are illustrative placeholders, not independently verified facts. URL classification is not a security validation mechanism. External API integration, PSD fidelity, browser editing and actual publishing are outside this test scope.

### Verified CI results — 2026-12-07

| Metric | Result |
|---|---:|
| Unit tests | 4 passed, 0 failed |
| Test suite duration | 103.49 ms |
| Vite build duration | 4.25 s |
| Modules transformed | 1,590 |
| JavaScript | 877.71 kB (239.30 kB gzip) |
| CSS | 72.65 kB (13.26 kB gzip) |
| dist disk usage | 948 KiB |

[Successful CI run](https://github.com/Nandini905/Micromind/actions/runs/47770106612). These are CI build and test timings, not browser load measurements. The JavaScript bundle is a candidate for code splitting and lazy loading.
