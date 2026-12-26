# Veloline MD website

The website of Veloline MD, a medical billing company: [velolinemd.com](https://www.velolinemd.com).

It has 76 pages (services, specialties, articles, FAQ and company pages), three forms, and
interactive billing tools such as the denial cost calculator and the 8-minute rule counter.

Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it on your computer

You need Node.js 24.

```bash
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:3000. Forms sent while developing are saved in `.data/forms.jsonl`.

## Settings

Set these in `.env` on your computer, and in the project's environment variables on Vercel.

| Name                   | Needed   | What it does                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------- |
| `FORM_WEBHOOK_URL`     | Live     | Where form submissions are sent, as JSON (a CRM, Zapier, Make, n8n) |
| `FORM_WEBHOOK_SECRET`  | Optional | Sent with each submission as `Authorization: Bearer <secret>`       |
| `FORM_STORE_DIR`       | Optional | Also saves submissions to a file in this folder                     |
| `NEXT_PUBLIC_SITE_URL` | Optional | The live address. Without it, `https://www.velolinemd.com` is used  |

Until `FORM_WEBHOOK_URL` is set, the live forms ask visitors to call or email instead.

## Commands

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Starts the site for development               |
| `npm run build`        | Builds the site for production                |
| `npm start`            | Serves the production build                   |
| `npm run lint`         | Checks the code with ESLint                   |
| `npm run typecheck`    | Checks the types                              |
| `npm run format`       | Formats the code                              |
| `npm run format:check` | Checks the formatting                         |
| `npm test`             | Runs the unit tests                           |
| `npm run test:e2e`     | Runs the browser tests against the last build |

Before the first browser test run, install the browser with `npx playwright install chromium`, or
set `PW_CHANNEL=chrome` to use the Chrome you already have.

## Where to change things

| What                                | Where                                                      |
| ----------------------------------- | ---------------------------------------------------------- |
| Phone, email, address, social links | `src/lib/contact.ts`                                       |
| Services, specialties and menus     | `src/lib/site.ts`, `src/lib/navigation.ts`                 |
| Page text                           | `src/app/**/page.tsx`                                      |
| Articles                            | `src/content/posts`, listed in `src/content/post-index.ts` |
| FAQ                                 | `src/content/faq.ts`                                       |
| Interactive tools                   | `src/components`                                           |
| Form checks and delivery            | `src/lib/actions.ts`, `src/lib/deliver.ts`                 |
| Colours, type and animations        | `src/app/globals.css`                                      |
| Redirects and security headers      | `next.config.ts`                                           |

To add an article, add its file in `src/content/posts`, its entry in `post-index.ts`, its share
image in `public/og/posts`, and its date in `src/content/sitemap.ts`.

## Deployment

Vercel deploys every push to `main`. GitHub Actions checks the same push: formatting, lint, types,
unit tests, dependency audit, and browser tests in Chromium, Firefox and WebKit.

## Author

Mujtaba Haider, 
Syed Muhammad Taqi Kazmi
