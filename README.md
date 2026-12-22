# Chowdhury Designer — Website

Production-ready, responsive multi-page interior design and execution website for **Chowdhury Designer** (Tinsukia, Assam, India), built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP, React Hook Form + Zod, Supabase, and Resend.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Media & Asset Pipeline

Original 51+ local assets are preserved untouched in `assets/originals/`:
- `assets/originals/images/`
- `assets/originals/videos/`
- `assets/originals/brand/logo.jpg`

Derived web-optimised files live in `public/media/` (`images/`, `videos/`, `posters/`, `brand/`) and are indexed in `src/data/asset-manifest.json`.

- Re-run inventory & reconciliation: `npm run assets:inventory`
- Re-optimise media & regenerate manifest: `npm run assets:optimise`
- Verify all public asset paths exist: `npm run assets:verify`

## Editing Content

- Business details & process steps: `src/data/business.ts`
- Seven confirmed services: `src/data/services.ts`
- Curated project collections: `src/data/projects.ts`
- FAQs: `src/data/faqs.ts`

## Enquiry Backend & Live Launch Checklist

By default, `ENQUIRY_MODE=demo` validates submissions on the server without storing or emailing data. To enable live lead capture:

1. Create a Supabase project and run `supabase/migrations/0001_create_enquiries.sql`.
2. Configure Cloudflare Turnstile keys (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`).
3. Configure Resend (`RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL=chowdhurydesigners@gmail.com`).
4. Set confirmed phone/WhatsApp E.164 numbers (`NEXT_PUBLIC_BUSINESS_PHONE_E164`, `NEXT_PUBLIC_BUSINESS_WHATSAPP_E164`) only after owner verification.
5. Set `NEXT_PUBLIC_SITE_URL` to the production domain and `ENQUIRY_MODE=live`.

## Verification Commands

```bash
npm run assets:verify
npm run typecheck
npm run lint
npm run build
```
