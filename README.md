# Recoveries.io

Recoveries.io is a premium account recovery SaaS experience for collecting and managing qualified recovery leads for Instagram, Facebook, WhatsApp, TikTok, YouTube, Meta Business Manager, disabled accounts, hacked accounts, and suspended accounts.

## Technology

- TanStack Start with React and TypeScript
- Tailwind CSS for the design system
- Framer Motion for animation and 3D-style interaction
- Netlify Functions for server-side APIs
- Netlify Database with Drizzle ORM for persistent lead and audit data
- HTTP-only signed admin sessions with hashed-password verification

## Local Development

Install dependencies with `npm install`, then run `npm run dev` for the Vite development server. On Netlify, the app builds with `vite build` and publishes `dist/client`.

Required production environment variables:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH`
- `ADMIN_SESSION_SECRET`
- `LEAD_ALERT_WEBHOOK_URL` for optional lead notifications
- `RESEND_API_KEY`, `FROM_EMAIL`, and `ADMIN_NOTIFICATION_EMAIL` for optional admin and lead emails
- `VITE_GA_ID`, `VITE_CLARITY_ID`, and `VITE_META_PIXEL_ID` for optional analytics pixels

Generate the admin password hash outside the frontend codebase and store only the hash in environment variables.
