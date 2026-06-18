# Recoveries.io Agent Notes

This project is a TanStack Start app deployed on Netlify. It implements a premium lead-generation site, a multi-step assessment form, a lightweight Glocky assistant UI, legal pages, and a protected admin dashboard.

## Key Directories

- `src/routes/` contains file-based TanStack routes for the homepage, admin dashboard, FAQ, and legal pages.
- `src/lib/security.ts` contains shared input cleaning and response helpers used by server functions.
- `netlify/functions/` contains API endpoints for lead intake and admin authentication/dashboard operations.
- `db/schema.ts` defines the Netlify Database schema with Drizzle ORM.
- `netlify/database/migrations/` contains generated SQL migrations that Netlify applies on deploy.
- `public/` contains icons, Open Graph art, robots, and sitemap assets.

## Architecture Decisions

Persistent application data uses Netlify Database rather than browser storage or local JSON. Lead submissions go through server-side Netlify Functions so database access and admin data are not exposed to the browser.

Admin authentication uses environment-configured credentials, bcrypt password hash verification, signed JWT sessions, HTTP-only cookies, and a 30-minute expiry. Do not hardcode passwords or secrets in source files.

Lead notifications support either `LEAD_ALERT_WEBHOOK_URL` or environment-configured Resend delivery through `RESEND_API_KEY`, `FROM_EMAIL`, and `ADMIN_NOTIFICATION_EMAIL`; provider credentials stay out of the codebase.

## Conventions

- Keep user-facing UI polished, responsive, and conversion-focused.
- Keep security-sensitive logic in server functions.
- Add Drizzle migrations whenever `db/schema.ts` changes.
- Do not add CSV export or CRM-style features unless explicitly requested later.
- Avoid exposing environment variable values in logs, docs, or UI.
