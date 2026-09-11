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
