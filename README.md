# Eco Bread — Artisan Sourdough Bakery

A modern, production-ready marketing site for Eco Bread, built with React + Vite.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/   Reusable UI: Navbar, Footer, cards, modals, the bubble/stamp motifs
  data/         Product and master class content (edit these to update the menu)
  pages/        Home, Products, About, MasterClasses, Contacts
  index.css     Design tokens (colors, type, spacing) + all component styles
```

## Notes

- Routing uses `react-router-dom` (5 real routes, not tab-switching).
- Pre-order and class booking forms are front-end only (no backend wired up) —
  they simulate a confirmation. Connect the `onSubmit` handlers in
  `OrderModal.jsx`, `BookingModal.jsx`, and `Contacts.jsx` to your API,
  form service (e.g. Formspree), or messaging webhook of choice.
- Photography is pulled from Unsplash by direct URL for placeholder purposes —
  swap the `image` fields in `src/data/products.js` / `src/data/classes.js`
  and the `<img src>` calls in the pages with your own bakery photography
  before launch.
- Update the phone number and owner name in `Contacts.jsx`, `Navbar.jsx`,
  and `Footer.jsx` if they ever change — they're currently hard-coded per
  the brief (Жылдыз Болотбековна, +996 709 000 757).
- Colors, type, and spacing all live as CSS custom properties at the top of
  `src/index.css` — change the palette there and it cascades everywhere.
# eco-bread
