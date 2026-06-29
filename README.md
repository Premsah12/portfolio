# Prem Kumar Sah Portfolio

Premium React + Vite portfolio for Prem Kumar Sah, built as a light-theme, editorial, scroll-driven experience for recruiters, freelance clients, and collaborators.

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion for entrance states and magnetic CTAs
- GSAP + ScrollTrigger for scroll choreography
- Lenis for smooth scrolling
- React Icons
- React Helmet Async for SEO and analytics-ready metadata

## Run Locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The generated production files are written to `dist/`.

## Asset Placement

- Profile image: `src/assets/profile.jpeg`
- Resume PDF: `src/assets/resume.pdf`
- Project video: `public/videos/solar.mp4`
- Favicon: `public/favicon.svg`

Replace assets using the same filenames to avoid code changes. If you rename them, update the imports and URLs in `src/App.jsx`.

## Animation System

- `Lenis` drives smooth scrolling and sends scroll updates to `ScrollTrigger`.
- `GSAP ScrollTrigger` controls project card reveals, stacked-card fading, section text reveals, and portrait parallax.
- `Framer Motion` handles the branded loader, hero reveal, magnetic buttons, and tactile CTA motion.
- CSS handles the custom cursor, skill marquee, responsive editorial layout, reduced-motion fallback, and project mockup visuals.

## SEO and Analytics

SEO metadata is defined with `Helmet` in `src/App.jsx`.

Google Analytics support is already wired with a placeholder ID:

```jsx
G-XXXXXXXXXX
```

Replace it with your real GA measurement ID before deployment.

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Use these settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

### Netlify

1. Push the project to GitHub.
2. Add a new site from Git in Netlify.
3. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

## Notes

The project intentionally avoids template-style portfolio patterns such as generic avatar cards, typing text, heavy glassmorphism, and cluttered skill grids. The experience focuses on oversized typography, negative space, layered portrait treatment, sticky case-study cards, practical resume access, and recruiter-friendly contact paths.
