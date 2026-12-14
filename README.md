# Command Center

A standalone Command Center marketing landing page built with Next.js 14, the App Router, TypeScript, and Tailwind CSS. It does not require a database.

## Setup

1. Install Node.js 20 or newer.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and fill in the contact email and SMTP settings.
4. Start the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000).

## Production

- Check code style: `npm run lint`
- Create a production build: `npm run build`
- Start the production server: `npm start`

Deploy to any Node.js hosting service that supports Next.js. Set the environment variables listed below in the hosting provider, then run `npm run build` and `npm start` (or use the provider's Next.js deployment integration). Configure the site's canonical URL in `app/sitemap.ts` and `app/layout.tsx` before launch.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `CONTACT_TO_EMAIL` | Recipient for demo requests |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password |
| `SMTP_FROM` | Sender address accepted by the SMTP server |

If SMTP settings or the recipient address are missing, the contact route responds with HTTP 503 and does not claim the request was delivered. Never commit `.env.local`.
