Whatbytes - Frontend Assignment

Tech stack: Next.js App Router (JavaScript) + Tailwind + lucide-react.

Implemented pages
- `/` Home: Sidebar filters (category + price), search via header, responsive product grid with add-to-cart.
- `/product/[id]` Product Details: image, info, quantity, add to cart.
- `/cart` Cart: bonus page with update/remove and summary.

Features
- URL-based filters: `?q=query&category=electronics&priceMax=700`
- Client-side cart state using React Context with localStorage persistence.
- Conditional message when no products are found.

Getting started
```bash
npm install
npm run dev
```

Build
```bash
npm run build
npm start
```
