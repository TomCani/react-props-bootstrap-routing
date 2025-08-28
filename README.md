# React — Props, Bootstrap, and Routing (Dark-Mode Ready)

A minimal React app demonstrating:
- Passing **props** to reusable components
- Styling with **Bootstrap 5.3** (respects `data-bs-theme`)
- Client-side routing with **react-router-dom**
- **Dark mode** auto-detected from `localStorage` (no toggle here; your main site controls it)

## Tech
- Vite + React
- Bootstrap 5.3
- React Router v6

## Dark Mode
This app reads your site's saved theme from `localStorage` using common keys:
`theme`, `color-mode`, `mode`, or `bs-theme`. It sets `data-bs-theme` on `<html>`
so Bootstrap uses the correct color tokens. Update `src/theme.js` if your key differs.

## Setup

```bash
npm install
npm run dev
