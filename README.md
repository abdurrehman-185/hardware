# BuildMate Hardware Website Template

A complete, ready-to-customize hardware store website template for hardware stores, tool shops, building material suppliers, paint stores, electrical/plumbing counters, home improvement retailers, and contractor-focused suppliers.

## Features

- Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React
- Mobile-first storefront with sticky search, cart, quote list, selected-store inventory, and bottom action bar
- 80+ mock products with category, department, SKU, specs, warranty, stock by location, badges, and related products
- Product listing filters, sorting, quick view, wishlist, compare, recently viewed, cart, and quote list
- Mock checkout with localStorage order confirmation
- Quote request system with generated quote IDs and material upload placeholder
- Tool rental request demo
- Contractor account application demo
- Project guides with checklist actions
- Deals and promo code UI
- Multi-location selector and branch cards
- Contact, support, about, wishlist, compare, and local demo admin pages
- Toast notifications and localStorage persistence for demo data

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React components
- Framer Motion
- Lucide React icons
- Local TypeScript data files
- localStorage for all demo commerce and form flows

## Local Setup

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Folder Structure

```text
src/app                  App Router pages
src/components           Reusable UI, layout, cards, commerce, forms, and admin components
src/data                 Site config, products, categories, locations, services, rentals, deals, FAQs
src/lib                  Formatting, validation, totals, and helper utilities
src/providers            localStorage-backed app state
src/types                Shared TypeScript types
```

## Pages Included

- `/`
- `/products`
- `/products/[slug]`
- `/cart`
- `/checkout`
- `/order-confirmation`
- `/quote`
- `/quote-confirmation`
- `/departments`
- `/departments/[slug]`
- `/services`
- `/rentals`
- `/contractors`
- `/project-guides`
- `/deals`
- `/locations`
- `/about`
- `/contact`
- `/support`
- `/wishlist`
- `/compare`
- `/admin`

## Customization Guide

Business details and brand colors live in:

```text
src/data/siteConfig.ts
```

Edit products in:

```text
src/data/products.ts
```

Edit departments and categories in:

```text
src/data/categories.ts
```

Edit locations, services, rentals, deals, FAQs, and guides in:

```text
src/data/locations.ts
src/data/services.ts
src/data/rentals.ts
src/data/deals.ts
src/data/faqs.ts
src/data/projectGuides.ts
```

## Product Images

Product photos are stored locally in:

```text
public/products
```

The current images were sourced from Pexels free stock photography and assigned by category in `src/data/products.ts`. Pexels allows use in websites and templates, but for a real store you should replace these with actual product photography or supplier-approved images.

Brand colors are exposed as CSS variables in:

```text
src/app/globals.css
```

## Environment Variables

Copy `.env.example` to `.env.local` when adding real integrations.

Included placeholders:

- Stripe payments
- Google Maps
- WhatsApp ordering
- Email sending
- Database URL
- Inventory API
- Google Reviews
- Order provider

## Future Integration Notes

- Payments: connect Stripe Checkout or Payment Intents and replace the mock payment method in `/checkout`.
- Inventory: replace local `stockByLocation` with a POS, ERP, or inventory API.
- Email: send quote, contact, rental, and contractor submissions through Resend, SendGrid, or another email service.
- Backend: move localStorage records into Supabase, Firebase, Prisma, or another database.
- Maps: add Google Maps or Mapbox using the environment variable placeholders.
- Reviews: connect Google Reviews or a review platform.
- Delivery: connect a delivery provider or internal route scheduling system.

## Demo Admin

The `/admin` page reads localStorage demo data for:

- Orders
- Quote requests
- Rental requests
- Contractor applications
- Contact messages
- Newsletter signups
- Cart and selected store data

It is not secure production admin. Connect it to a real backend before using it for a live business.

## Deployment

The app is ready for standard Next.js deployment. For Vercel:

```bash
npm run build
```

Then deploy through the Vercel dashboard or CLI.

## Troubleshooting

- If PowerShell blocks `npm`, run commands with `npm.cmd`.
- If dependencies are missing, run `npm install`.
- If localStorage demo data looks stale, open `/admin` and clear demo data.
- If port 3000 is in use, run `npm run dev -- -p 3001`.

## Production Recommendations

- Add real authentication for admin access.
- Persist orders, quotes, and forms in a database.
- Add payment processing only after server-side validation.
- Sync inventory from the store POS or ERP.
- Add transactional email for confirmations.
- Replace placeholder product visuals with real product photography.
- Add analytics, error monitoring, and accessibility testing before launch.
