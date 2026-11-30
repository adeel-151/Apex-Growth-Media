# Apex Growth Media — Landing Page

> **Where Vision Becomes Digital**

Responsive agency landing page built for **Apex Growth Media** using **React 19**, **Vite**, and **Tailwind CSS v4**.

## Features

- **Strict Brand Theme**: Uses exclusively the three official brand colours from the logo (`#37AB9C` Teal, `#231F20` Black, `#E9E9E9` Light Grey).
- **Exact Vector Brand Mark**: Geometric emblem extracted directly from the brand PDF (`src/assets/logo.pdf`) into scalable SVG components and favicon.
- **Complete Required Sections**:
  1. Sticky Navigation Bar with active section tracking and accessible mobile menu drawer
  2. Hero Section featuring `"Where Vision Becomes Digital"`, dual CTAs, and interactive pillar shortcuts
  3. Services Section showcasing all 8 services (`Graphic Designing`, `Video Editing`, `Digital Marketing`, `SEO`, `App Development`, `Software Testing`, `UI/UX Designing`, `Web Development`) with category filters
  4. Contact / CTA Section with copy-to-clipboard email, service pre-selection sync, and inline form validation
  5. Multi-column Footer with services quick directory and smooth back-to-top anchor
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
