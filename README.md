# Decoration – Furniture Shop (React + Vite + Tailwind + React Router)

## Pages

- `/` — Home (hero slider, categories, products, promo, newsletter)
- `/shop` — Shop (sidebar filters: search, category, price range, pagination)
- `/about` — About Us (mission/vision, why choose us, testimonials, clients)
- `/contact` — Contact Us (map placeholder, info card, validated form)

Header and Footer are shared across every page via `components/Layout.jsx`,
which wraps each route's content with React Router's `<Outlet />`.

## Folder Structure

```
decor-shop/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                 # BrowserRouter + AppProvider + App
    ├── App.jsx                  # route definitions
    ├── index.css
    ├── context/
    │   └── AppContext.jsx       # shared cart / toast / search / menu state
    ├── data/
    │   ├── products.js          # products + hero slides (with category field)
    │   ├── testimonials.js
    │   └── clients.js
    ├── components/
    │   ├── Layout.jsx            # Header + <Outlet/> + Footer + toasts
    │   ├── Header.jsx             # sticky header, real nav links, active state
    │   ├── SectionHeading.jsx     # reusable eyebrow/title/divider block
    │   ├── Hero.jsx, Categories.jsx, ProductSection.jsx, ProductCard.jsx,
    │   │   Banner.jsx, Features.jsx, Newsletter.jsx, Footer.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Shop.jsx
    │   ├── About.jsx
    │   └── Contact.jsx
    └── assets/images/{hero,products,categories,banners,logo}/
```

## Setup

```bash
npm install
npm run dev
```

## Notes

- All page components pull cart/toast/search/menu state from
  `useAppContext()` — no prop drilling needed when adding new pages.
- The Contact page map is a plain placeholder (dark grid + pin icon);
  swap it for a real Google Maps `<iframe>` embed when you have an API key.
- Shop page filters (search, category, price) and pagination all run
  client-side against `src/data/products.js` — no backend required.
- Testimonials and client names in `src/data/` are placeholder content —
  replace with your real ones.
