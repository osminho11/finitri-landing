# Finitri Landing Page — V4 Accessibility Polish

Spec SaaS landing page built with Next.js, React, TypeScript, and Tailwind CSS.

## What changed in V4

- Semantic site structure: header, main, footer
- Skip-to-content link for keyboard users
- Visible keyboard focus states on navigation and CTAs
- Sticky-nav anchor offset (`scroll-mt`)
- Modal focus trap and Escape-to-close behavior
- Focus is restored to the modal trigger after closing
- Submitted modal state receives focus so the change is announced clearly
- Dialog is labelled and described for assistive technology
- Non-functional Focus Mode “Pause” control is no longer exposed as an interactive button
- Coarse-pointer targets receive a 44px minimum touch height
- Existing reduced-motion behavior retained

## Run locally

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

## Production check

```bash
npm run build
```
