# Nalanda International School — Premium School Website Template

A production-ready, fully responsive **multi-page** school / educational-institution website built with a modern, performance-first stack. Designed to look like a premium agency build while staying effortless to rebrand for any school, college or coaching institute.

![Nalanda International School](public/favicon.svg)

## ✨ Highlights

- **Multi-page business website** — Home, About, Academics, Admissions, Gallery & Contact, each with its own unique layout, hero and content hierarchy.
- **100% frontend-only** — no backend, no database, no email service. Every admission enquiry, prospectus request and campus visit is handled through **WhatsApp**.
- **One-file rebranding** — edit `src/config/site.ts` to change the whole site.
- **Fully responsive & accessible** — mobile-first, keyboard-friendly, reduced-motion aware, active-route highlighting.
- **SEO ready** — per-page metadata, Open Graph, Twitter cards, schema.org JSON-LD (School + FAQ), `robots.txt`, `sitemap.xml`, web manifest and a dynamic OG image.
- **Optimised images** via `next/image` (AVIF/WebP, lazy loading).
- **Smooth, tasteful motion** with Framer Motion — never distracting.

## 🧱 Tech Stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | Next.js 15 (App Router)         |
| UI library     | React 19 + TypeScript           |
| Styling        | Tailwind CSS + CSS variables    |
| Components     | shadcn/ui pattern (Radix UI)    |
| Animation      | Framer Motion                   |
| Icons          | Lucide React                    |
| Enquiries      | WhatsApp deep links (no forms)  |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build && npm run start
```

## 📄 Pages

| Route         | Purpose                                                              |
| ------------- | ------------------------------------------------------------------- |
| `/`           | Home — hero, welcome, programs, why-us, stats, reviews, CTA.        |
| `/about`      | Story, values, vision & mission, principal's message.              |
| `/academics`  | Senior-school highlight, programs, tabbed curriculum, facilities.   |
| `/admissions` | 4-step process, key dates, instant WhatsApp actions, FAQ.           |
| `/gallery`    | Masonry campus-life grid + "step inside" campus section.            |
| `/contact`    | WhatsApp-first contact, map, hours, social links & FAQ.             |

## 💬 WhatsApp — how enquiries work

There are **no forms** and **no email integrations**. Every "Apply / Enquire / Visit" button opens WhatsApp with a pre-filled message, and a floating WhatsApp button is present on every page.

Configure it in one place — `src/config/site.ts`:

```ts
contact: {
  whatsapp: "919876543210",        // international format, digits only
  whatsappMessage: "Hello! ...",    // default floating-button message
},
whatsappMessages: {
  admission:  "Hello! I'd like to enquire about admissions...",
  visit:      "Hello! I'd like to schedule a campus visit...",
  prospectus: "Hello! Please share the prospectus & fee structure...",
  enquiry:    "Hello! I have a quick enquiry:",
  callback:   "Hello! Please arrange a callback...",
},
```

CTAs use the `<WhatsAppButton topic="admission">` component or the `getWhatsAppLink(topic)` helper, so links are generated from a single source.

## ⚙️ Configuration

Copy the example environment file (only the site URL is needed):

```bash
cp .env.example .env.local
```

| Variable                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Canonical site URL (SEO, sitemap, Open Graph). |

## 🎨 Rebranding for a new client

Almost everything lives in two files:

1. **`src/config/site.ts`** — school name, tagline, phone, **WhatsApp number & messages**, email, address, hours, social links, navigation, board/grades and SEO copy.
2. **`src/config/content.ts`** — academic programs, curriculum streams, why-us highlights, facilities, principal, testimonials, gallery, FAQs and admission steps/dates.

To change the **color palette**, edit the HSL CSS variables in `src/app/globals.css` (`:root`) — it currently uses an academic-navy + achievement-gold scheme. To change **fonts**, swap the `next/font` imports in `src/app/layout.tsx`. Replace `public/favicon.svg` with the client's logo and update `src/components/layout/logo.tsx`.

## 📁 Project Structure

```text
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, nav, footer, JSON-LD
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── academics/page.tsx  # Academics page
│   ├── admissions/page.tsx # Admissions page
│   ├── gallery/page.tsx    # Gallery page
│   ├── contact/page.tsx    # Contact page (WhatsApp + map + FAQ)
│   ├── globals.css         # Design tokens + base styles
│   ├── opengraph-image.tsx # Dynamic social share image
│   ├── robots.ts / sitemap.ts / manifest.ts
│   └── not-found.tsx       # Custom 404
├── components/
│   ├── ui/                 # Primitives (button, badge, accordion, whatsapp-button…)
│   ├── layout/             # Navbar, footer, page-hero, floating actions, logo
│   ├── sections/           # Reusable page sections (hero, programs, curriculum…)
│   ├── animations/         # Framer Motion reveal helpers
│   └── seo/                # JSON-LD structured data
├── config/                 # site.ts + content.ts (edit these!)
└── lib/                    # utils
```

## 📈 Performance & Accessibility

- All pages statically rendered for a fast first load.
- Optimised, lazy-loaded imagery and `next/font` self-hosted fonts.
- Semantic HTML, ARIA labels, breadcrumbs, a skip link and active-route indication.
- `prefers-reduced-motion` respected throughout.

## 📝 License

This template is provided for use in client projects. Replace all placeholder content, images and branding before going live. Unsplash images are used as royalty-free placeholders — confirm licensing or swap for the client's own assets in production.
