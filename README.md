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
