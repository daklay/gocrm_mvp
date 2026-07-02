# GoCRM — Landing Page

Mintlify-inspired, dark-first marketing page for **GoCRM** (Manage. Grow. Succeed.).

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS + custom design tokens
- Framer Motion + lucide-react
- Deployable to Netlify / Vercel

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Brand tokens

- **Accent**: `#FD5320`
- **Navy**: `#011134`
- **Ink**: `#F5F5F5`
- **Canvas**: `#05060B` (deep near-black)

All colors flow through Tailwind config + CSS variables in `app/globals.css`.

## Structure

- `app/` — routes, layout, global CSS
- `components/` — every section is a discrete component
- `lib/content.ts` — single source of truth for copy & module data
- `public/` — logo, favicon
