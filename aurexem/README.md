# Aurexem — Web Agency Website

Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Deploy

**Vercel (recommended, made by the same team as Next.js):**
1. Push this folder to a GitHub repository.
2. Go to vercel.com → New Project → import your repo.
3. Vercel auto-detects Next.js — just click Deploy.

**Netlify:**
1. Push to GitHub.
2. In Netlify: New site from Git → select repo.
3. Build command: `npm run build`, Publish directory: `.next`
   (Netlify's Next.js plugin handles the rest automatically.)

## Before going live — things to update

1. **WhatsApp number** — in `src/app/contact/components/ContactContent.tsx`,
   replace `91XXXXXXXXXX` with your real WhatsApp number.
2. **Contact form** — the form currently only shows a success message on
   submit; it doesn't send an email yet. Connect it to a service like
   Formspree, Resend, or EmailJS (all have free tiers) so messages actually
   reach your inbox.
3. **OG image** — add a real `og-image.png` (1200x630px) inside the `public/`
   folder for social media link previews.
4. **Favicon** — replace `public/favicon.ico` with your own icon.
5. **Domain** — once you buy aurexem.com, connect it in your Vercel/Netlify
   project settings.

## Project structure

```
src/
  app/
    layout.tsx          → root layout, SEO metadata, fonts
    page.tsx            → homepage
    globals.css         → Tailwind + custom styles
    sitemap.ts          → auto-generated sitemap
    robots.ts           → robots.txt rules
    components/         → homepage sections
    services/           → /services route
    contact/            → /contact route
  components/
    Header.tsx
    Footer.tsx
```
