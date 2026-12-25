# Veloline MD website: status

The Beeline Medical website design, rebranded as Veloline MD (Beeline agreed to its text and images
being used). Last updated 25 December 2026. All 76 public pages are rebranded and checked.

- [x] Existing site audited, all routes inventoried
- [x] Veloline repository and live site inspected, brand values extracted
- [x] Colours, logo, icons, names, contact details, metadata and structured data applied
- [x] Illustrations, hero animation, share images and PDF checklist rebranded
- [x] Pages, screen sizes, interactions, forms, links and contrast tested
- [x] Code audited, linted, fully typed, formatted; unit and browser tests and CI workflow added
- [ ] Pushed to GitHub, CI run seen passing, preview and production deployed and checked

## Run it

```
npm install
npm run dev        # http://localhost:3000, form submissions go to .data/forms.jsonl
npm run build && npm start

npm run format:check && npm run lint && npm run typecheck && npm test
npm run build && npm run test:e2e   # add PW_CHANNEL=chrome to use the installed Chrome
```

## Before going live

- [ ] Set `FORM_WEBHOOK_URL` (see `.env.example`). Until then a production form tells the visitor
      to call or email instead of pretending the message was sent.
- [ ] Confirm the governing law in `src/app/terms/page.tsx` (now Virginia) and Veloline MD's legal
      company name, ideally with a lawyer. "LLC" was left out because no source states it.
- [ ] Confirm the promises carried over from Beeline are true for Veloline MD: a US company with a
      dedicated billing team, no lock-in contracts, a small percentage of collections, one account
      manager per practice, enquiries deleted within 12 months.
- [ ] Decide whether the "Website by Gravixar" footer credit stays.
- [ ] If the site runs on several servers, replace the in-memory rate limit in `src/lib/actions.ts`
      (5 submissions an hour per connection) with a shared one.

## Release

- `.github/workflows/ci.yml` runs on pull requests and on `main`: clean install, formatting, lint,
  types, unit tests, dependency audit, then a build and the browser tests in Chromium, Firefox and
  WebKit. It holds no secrets.
- A workflow alone does not stop Vercel: Vercel deploys `main` as soon as it is pushed. To block
  failed changes, require the CI checks on `main` in GitHub and in Vercel's Deployment Checks.
- velolinemd.com is deployed by Vercel from `main` of taqikazm00/Veloline, a different (Vite) site
  that is still being worked on. That Vercel project belongs to its owner's account. `main` has no
  branch protection we can see. Replacing that site needs `FORM_WEBHOOK_URL` added in Vercel
  (`vercel.json` selects Next.js), and redirects for its old addresses.
- Pushed to `main` of that repository on 25 December 2026. The Vite site it replaced is commit
  `a11d89c`.
- There is no database and no migration.
- Tooling: TypeScript is held at 6.0.3 because typescript-eslint does not support 7 yet. oxlint and
  knip cannot run on this PC (its Application Control policy blocks them), so ESLint is used.
- Playwright's WebKit for Windows cannot load a page with a video (beelinemedicalllc.com stalls the
  same way), so the home page is only covered in WebKit by CI.
- Known gap kept from the original: the FAQ search box suggests "HIPAA", but no answer mentions it.

## Where things live

| What | Where |
|---|---|
| Phone, email, address, social links | `src/lib/contact.ts` |
| Services and specialties lists, menus | `src/lib/site.ts`, `src/lib/navigation.ts` |
| Page content | `src/app/**/page.tsx` |
| Articles | `src/content/posts/*.tsx`, listed in `src/content/post-index.ts` |
| FAQ (83 questions) | `src/content/faq.ts` |
| Interactive tools | `src/components/{services,specialties,tools,why,audit,home,about}` |
| Forms, validation, delivery | `src/components/forms`, `src/lib/actions.ts`, `src/lib/deliver.ts` |
| Colours, type, animations | `src/app/globals.css` |

To add an article: add its file, its entry in `post-index.ts`, its share image in
`public/og/posts`, and its date in `src/content/sitemap.ts`.

## Brand reference

Source: github.com/taqikazm00/Veloline (`src/index.css`, `public/`), confirmed on velolinemd.com.

| Brand element | Value | Source | Used for |
|---|---|---|---|
| Brand name | Veloline MD | `src/data/site.ts` | Always in full, as on Veloline's own site |
| Primary | `#17564c` | `--green` | Links, icons, labels, selected states |
| Secondary (dark) | `#0e2f2b` | `--ink` | Headings, dark bands, browser theme colour |
| Accent | `#c8371f`, hover `#a82a15` | `--red`, `.button:hover` | Buttons, focus ring, hovered links |
| Logo coral | `#f0654a` | logo files | Logo, illustration accents |
| Background | `#ffffff`, mint `#e2efe9` | page, `--mint` | Page and tinted bands |
| Body text | `#3f5751` | `--text` | Paragraphs |
| Supporting greens | `#6f9488`, `#b9d5ca`, `#cfe1d9` | `src/index.css` | Rules, labels on dark, borders |
| Error tint | `#fbe8e3` | `--red-tint` | Error messages |
| Logo | `src/assets/veloline-md-logo.svg` | `Veloline-MD-logo-white.svg` | Same vector, in the dark logo's colours |

`--surface` and `--indigo-wash` in `globals.css` are lighter mints made for this site, so sections
stay as distinct as they were. Older token names (`teal`, `indigo`, `band-navy`) are internal only.

## Decisions

- Only the brand changed. Fonts, sizes, spacing, layouts and behaviour are the Beeline design's.
- Removed because they belong to Beeline: BBB badge, Google reviews, social profiles, Missouri
  office. Add profiles to `SOCIAL` in `src/lib/contact.ts` and the links come back.
- `/why-beeline/` is now `/why-veloline/`, with a permanent redirect. No other address changed.
- Illustrations and the hero animation were recoloured from the originals. If an image is replaced
  under the same file name, delete `.next/cache/images` or the old one keeps showing.
- Both legal pages are dated 25 December 2026, because their company details changed.
- Next.js App Router, TypeScript and Tailwind v4: the stack the Beeline site uses. Content is in the
  code rather than a CMS, because Beeline's CMS is not public.
- Differences from the Beeline site, all on purpose: fixes for pages that scroll sideways on phones
  (the header, tool labels and number boxes shrink slightly below 360px, and long unbroken phrases
  in articles wrap), and article share images have plain file names.
- The brief says 82 FAQ questions; the live page has 83, and all are here.
- There are no separate revenue-cycle stage pages: the six stages are the service pages.
- The footer keeps the "Website by Gravixar" credit, as on the Beeline site.

## Test results

Compared with the Beeline build, page by page (76 pages and the 404 page, 57,182 elements):

- Layout with the same wording in both: no element moved at 320 to 2560px (13 sizes), except the
  number boxes below 340px, made narrower to stop one page scrolling sideways.
- Typography and spacing styles at 375 and 1280px: no differences.
- No sideways scrolling, broken images, console messages or low-contrast text.
- Interactions: 1,167 steps on 31 pages, same results apart from names and contact details.
- 91 internal addresses, none broken. No "Beeline" left in any served page, sitemap or `llms.txt`.
- Contact form, locally: too fast, empty and valid. The form code is otherwise unchanged.
- Not tested: Safari, Firefox, real phones.

Code quality pass, 25 December 2026:

- ESLint, TypeScript (with `noImplicitAny`, unused checks) and Prettier: no errors or warnings.
- 50 unit tests and 88 browser tests pass, including sending all three forms locally.
- Against the build before this pass: the HTML of all 78 pages is the same, and 1,786 clicks and
  inputs gave the same results.
- Firefox: all 76 pages. WebKit: 75 pages (not the home page, see Release).
- `npm ci` works from the lockfile; `npm audit` finds 0 vulnerabilities; no secrets in the code.

## Pages

Home: 1 · Page: 9 · Directory: 3 · Service: 9 · Specialty: 14 · Blog category: 6 · Article: 34 · plus the 404 page

| URL | Page Name | Page Type | Inspected | Screenshots | Implemented | Tested |
|---|---|---|---|---|---|---|
| / | Medical Billing Company for US Practices \| Veloline MD | Home | Yes | Yes | Yes | Yes |
| /why-veloline/ | Why Outsource Medical Billing? In-House vs Outsourced | Page | Yes | Yes | Yes | Yes |
| /denial-cost-calculator/ | Denial Cost Calculator \| Veloline MD | Page | Yes | Yes | Yes | Yes |
| /about/ | About Veloline MD \| Medical Billing Company | Page | Yes | Yes | Yes | Yes |
| /faq/ | Medical Billing FAQ: Costs, Contracts and HIPAA | Page | Yes | Yes | Yes | Yes |
| /free-billing-audit/ | Free Medical Billing Audit for Your Practice | Page | Yes | Yes | Yes | Yes |
| /contact/ | Contact Veloline MD \| Medical Billing Company | Page | Yes | Yes | Yes | Yes |
| /home-care-documentation-checklist/ | Home Care Documentation Checklist (Free PDF) | Page | Yes | Yes | Yes | Yes |
| /privacy-policy/ | Privacy Policy \| Veloline MD | Page | Yes | Yes | Yes | Yes |
| /terms/ | Terms of Use \| Veloline MD | Page | Yes | Yes | Yes | Yes |
| /specialties/ | Specialty Medical Billing Services \| Veloline MD | Directory | Yes | Yes | Yes | Yes |
| /services/ | Revenue Cycle Management Services \| Veloline MD | Directory | Yes | Yes | Yes | Yes |
| /blog/ | Medical Billing Blog \| Veloline MD | Directory | Yes | Yes | Yes | Yes |
| /services/claims-submission/ | Medical Claims Submission Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/medical-coding/ | Medical Coding Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/eligibility-verification/ | Insurance Eligibility Verification Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/ar-follow-up/ | AR Follow-Up Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/denial-management/ | Denial Management Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/payment-posting/ | Payment Posting Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/credentialing-and-enrollment/ | Medical Credentialing Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/reporting-and-analytics/ | Revenue Cycle Analytics & Reporting \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /services/auditing-and-compliance/ | Medical Billing Audit Services \| Veloline MD | Service | Yes | Yes | Yes | Yes |
| /specialties/behavioral-health-billing/ | Behavioral Health Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/acupuncture-billing/ | Acupuncture Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/dental-billing/ | Dental Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/dme-billing/ | DME Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/chiropractic-billing/ | Chiropractic Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/emergency-medicine-billing/ | Emergency Medicine Billing Services (EMS) \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/internal-medicine-billing/ | Internal Medicine Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/laboratory-billing/ | Laboratory Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/home-health-billing/ | Home Health Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/family-medicine-billing/ | Family Practice Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/surgery-billing/ | General Surgery Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/speech-therapy-billing/ | Speech Therapy Billing Services for SLPs \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/wound-care-billing/ | Wound Care Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /specialties/physical-therapy-billing/ | Physical Therapy Billing Services \| Veloline MD | Specialty | Yes | Yes | Yes | Yes |
| /blog/category/medical-billing/ | Medical billing articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /blog/category/medical-coding/ | Medical coding articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /blog/category/denials-and-ar/ | Denials & A/R articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /blog/category/credentialing/ | Credentialing articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /blog/category/compliance/ | Compliance articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /blog/category/specialty-billing/ | Specialty billing articles \| Veloline MD | Blog category | Yes | Yes | Yes | Yes |
| /90837-vs-90834/ | 90837 vs 90834: Billing Therapy Time Without Audits | Article | Yes | Yes | Yes | Yes |
| /how-to-choose-a-revenue-cycle-management-company/ | How to Choose a Revenue Cycle Management Company: 12 Questions to Ask | Article | Yes | Yes | Yes | Yes |
| /prior-authorization-rules-2026-2027/ | Prior Authorization Rules 2026–27: What Practices Must Know | Article | Yes | Yes | Yes | Yes |
| /medical-billing-company-cost/ | How Much Do Medical Billing Companies Charge? | Article | Yes | Yes | Yes | Yes |
| /hcfa-form-cms-1500-guide/ | HCFA Form (CMS-1500): Every Box, and Where to Get One | Article | Yes | Yes | Yes | Yes |
| /2027-medicare-physician-fee-schedule/ | 2027 Medicare Fee Schedule: The Pay Fix and What Changes | Article | Yes | Yes | Yes | Yes |
| /what-is-revenue-cycle-management-us-practice/ | What Is Revenue Cycle Management? A Guide for US Practices | Article | Yes | Yes | Yes | Yes |
| /cpt-90791-vs-cpt-90792/ | CPT 90791 vs 90792: Differences, Billing Rules and Mistakes | Article | Yes | Yes | Yes | Yes |
| /ub04-form-medical-billing/ | UB-04 Form (CMS-1450): All 81 Form Locators Explained | Article | Yes | Yes | Yes | Yes |
| /place-of-service-pos-11-in-medical-billing/ | POS 11 in Medical Billing: Definition and Billing Rules | Article | Yes | Yes | Yes | Yes |
| /medical-credentialing-services-why-slow-enrollment-is-costing-your-practice-money/ | What Credentialing Delays Cost a Practice, and How to Plan Ahead | Article | Yes | Yes | Yes | Yes |
| /top-reasons-medical-claims-denied-how-to-stop-it/ | Why Medical Claims Get Denied, and How to Stop Each One | Article | Yes | Yes | Yes | Yes |
| /medical-billing-compliance-checklist-2026-us-healthcare-providers/ | Medical Billing Compliance Checklist for US Practices | Article | Yes | Yes | Yes | Yes |
| /physical-therapy-billing-coding-mistakes/ | Physical Therapy Billing Mistakes: How to Spot and Fix Them | Article | Yes | Yes | Yes | Yes |
| /how-to-get-paid-faster-for-durable-medical-equipment/ | How to Get Paid Faster for DME: Why Claims Stall | Article | Yes | Yes | Yes | Yes |
| /medical-billing-vs-medical-coding-difference/ | Medical Billing vs Medical Coding: What’s the Difference? | Article | Yes | Yes | Yes | Yes |
| /how-outsourced-medical-billing-services-increase-revenue-for-us-practices-in-2026/ | Outsourced Medical Billing Services: When They Pay Off | Article | Yes | Yes | Yes | Yes |
| /how-to-reduce-accounts-receivable-days-in-medical-billing-services/ | How to Reduce AR Days in Medical Billing: A Practical Plan | Article | Yes | Yes | Yes | Yes |
| /what-is-medical-billing/ | What Is Medical Billing? A Step-by-Step Guide for Practices | Article | Yes | Yes | Yes | Yes |
| /behavioral-health-billing-stop-losing-30-to-denials/ | Behavioral Health Billing Denials: Causes and Fixes | Article | Yes | Yes | Yes | Yes |
| /what-is-medical-coding/ | What Is Medical Coding? A Guide for Healthcare Providers | Article | Yes | Yes | Yes | Yes |
| /what-is-internal-medicine-medical-billing/ | What Is Internal Medicine Billing? A Guide for Internists | Article | Yes | Yes | Yes | Yes |
| /medicare-8-minute-rule/ | Medicare 8-Minute Rule: How to Bill Timed Therapy Units | Article | Yes | Yes | Yes | Yes |
| /icd-10-codes-for-skin-tags/ | ICD-10 Codes for Skin Tags: L91.8, K64.4 and Removal Coding | Article | Yes | Yes | Yes | Yes |
| /what-is-point-of-care-cna-in-nursing-homes/ | Point of Care CNA: POC Login, Charting and Common Mistakes | Article | Yes | Yes | Yes | Yes |
| /anemia-icd-10-codes/ | Anemia ICD-10 Codes \| Veloline MD | Article | Yes | Yes | Yes | Yes |
| /5-essential-denial-management-tips-for-healthcare-providers/ | Denial Management Tips Your Practice Can Start This Week | Article | Yes | Yes | Yes | Yes |
| /icd-10-code-for-dizziness-and-giddiness/ | Understanding ICD-10 Code R42 for Dizziness and Giddiness | Article | Yes | Yes | Yes | Yes |
| /what-is-a-cpt-billing-code/ | What Is a CPT Code? How CPT Billing Codes Work | Article | Yes | Yes | Yes | Yes |
| /understanding-credentialing-in-medical-billing/ | What Is Credentialing in Medical Billing? Steps and Delays | Article | Yes | Yes | Yes | Yes |
| /what-is-allowed-amount-in-medical-billing/ | What Is the Allowed Amount in Medical Billing? | Article | Yes | Yes | Yes | Yes |
| /what-is-era-in-medical-billing/ | What Is ERA in Medical Billing? The 835 Remittance Explained | Article | Yes | Yes | Yes | Yes |
| /what-is-charge-entry-in-medical-billing/ | What Is Charge Entry in Medical Billing? \| Veloline MD | Article | Yes | Yes | Yes | Yes |
| /what-is-eob-in-medical-billing/ | What Is an EOB in Medical Billing? How to Read One | Article | Yes | Yes | Yes | Yes |
