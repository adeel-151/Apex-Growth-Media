# Apex Growth Media — Landing Page

> **Where Vision Becomes Digital**

Responsive agency landing page built for **Apex Growth Media** using **React 19**, **Vite**, and **Tailwind CSS v4**.

## Features

- **Strict Brand Theme**: Uses exclusively the three official brand colours from the logo (`#37AB9C` Teal, `#231F20` Black, `#E9E9E9` Light Grey).
- **Exact Vector Brand Mark**: Geometric emblem extracted directly from the brand PDF (`src/assets/logo.pdf`) into scalable SVG components and favicon.
- **Complete Sections & Interactive Craft**:
  1. Sticky Navigation Bar with active scroll-spy indicator, primary CTA, and accessible mobile menu drawer
  2. Three-Column Editorial Hero featuring `"Where Vision Becomes Digital"`, monochrome-and-teal visual centerpiece, floating capability telemetry cards, and discipline shortcuts
  3. Services Section showcasing all 8 services (`Graphic Designing`, `Video Editing`, `Digital Marketing`, `SEO`, `App Development`, `Software Testing`, `UI/UX Designing`, `Web Development`) with pill discipline filters and direct inquiry triggers
  4. Interactive 4-Phase Process Blueprint with connected progress stepper, animated radial completion ring, deliverables breakdown, and phase navigation
  5. Detailed Contact / CTA Section featuring a consultation desk, one-click email copy, quick service chips, timeline selector, and validated project brief builder
  6. 4-Tier Super Mega Footer with pre-footer CTA banner, newsletter signup, categorized service links, architectural wordmark strip, and back-to-top anchor
- **Responsive & Accessible**: Semantic HTML5 landmarks, keyboard navigation (`Skip to main content`, `Escape` drawer dismissal), `prefers-reduced-motion` support, and fluid layouts across mobile, tablet, and desktop.

## Tech Stack

- [React](https://react.dev/) (`^19.3.1`)
- [Vite](https://vite.dev/) (`^8.4.0`)
- [Tailwind CSS](https://tailwindcss.com/) (`^4.3.5`)
- [Lucide React](https://lucide.dev/)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint code
npm run lint

# Build production bundle (outputs to dist/)
npm run build
```

## Deployment

Run `npm run build` and deploy the generated `dist/` folder to **Vercel**, **Netlify**, or **GitHub Pages**.
