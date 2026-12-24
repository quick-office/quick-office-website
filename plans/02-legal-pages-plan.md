# 02: Legal pages plan

Add the legal and business pages Quick Office needs before it takes customers and payments. I can draft the text from what the app really does, but **a Bangladeshi lawyer should approve it before launch**.

## 1. Why this is needed

- **The sign-up page already refers to them.** It says "you agree to our Terms of Service and Privacy Policy", but both links go nowhere.
- **The app holds sensitive data:** salaries, bank accounts, TIN and BIN numbers, and customer and supplier contacts.
- **Privacy law:** Bangladesh passed a Personal Data Protection Act in April 2026. My sources disagree on when it took effect, so treat it as applying now and have the lawyer confirm.
- **Online selling rules:** the Digital Commerce Operation Guidelines 2021 reportedly ask sellers to publish sales and refund terms in Bangla, and to show their trade licence and business ID (DBID). The lawyer should confirm whether they cover software subscriptions.
- **Payments:** payment companies commonly expect refund, privacy and contact pages. I could not find SSLCommerz's exact list, so ask your account contact.

## 2. Pages to add

### Terms of Service: `/terms`

- Who we are, who can open an account, and what the owner is responsible for.
- Trial: 30 days, all features, 1 user. Plans: 3, 10 or unlimited users.
- Payment: each one covers 30 days, renewed by hand through SSLCommerz, with no automatic charges.
- Expiry: the app allows one extra day, then blocks access until renewal.
- Your data belongs to you. You must have the right to enter other people's details.
- Acceptable use, suspension, service availability, limits on liability, governing law, changes to the terms.
- Quick Office is a tool, not an accountant or tax adviser. The customer checks their own VAT and tax figures.

### Privacy Policy: `/privacy`

- **What we collect:** account details, company details, business records, and IP address and browser type.
- **Two roles:** we decide how account data is used. For the employees, customers and suppliers a company enters, that company decides and we store it for them.
- **Who receives data:** SSLCommerz gets the name, email, phone, address and amount for payments. Also list the hosting, email and font services.
- **How long we keep it:** backups are kept for 7 days. Other periods are not decided yet (section 5).
- **Your rights:** see, correct, export or delete your data, and how to ask.
- **Cookies:** sign-in, appearance and sidebar settings in the app. The website has no analytics, and YouTube loads only after a visitor plays a video. A section here is enough; no separate cookie page or banner for now.

### Refund and Cancellation Policy: `/refund-policy`

- How to stop: do not renew. Nothing is charged automatically.
- When a refund is given, how to ask, and how long it takes.
- Duplicate or failed payments where money was taken.
- The app has no refund feature, so refunds would be handled by hand through SSLCommerz.

### Contact: `/contact`

- Legal business name, address, phone, email, support hours.
- Trade licence, BIN and DBID numbers, if the lawyer confirms they must be shown.
- Separate contacts for support, billing and privacy requests, if you want them.
- No contact form in this plan; email, phone and WhatsApp links are enough to start.

### Changelog: `/changelog`

- New features, improvements and fixes by date. Each date is the day the work was merged into the application's main branch.
- Public now, because it needs no legal approval. Each date has its own file in `src/content/changelog/`, such as `2026-12-22.md`. The page shows five dates at a time, with those dates and links to newer and older pages in the sidebar.

## 3. Design

- Same header, footer, Figtree font and violet links as the rest of the site, light only.
- One narrow reading column, about 70 characters wide, with clear headings and 16 to 18px text.
- "Last updated" date and a short plain-language summary at the top of each policy.
- A contents list beside the text on desktop, and above it on phones.
- Prints cleanly, so a customer can keep a copy.

## 4. Files

- `src/content/legal/en/` and `src/content/legal/bn/`: one Markdown file per policy and language, so you or a lawyer can edit the text without touching code. The title, summary and last updated date are at the top of each file.
- `src/content.config.ts`: checks that each file has those details.
- `src/pages/terms.astro`, `privacy.astro` and `refund-policy.astro`: choose the English and Bangla file for each page. `?lang=bn` or `?lang=en` decides which one shows.
- `src/components/legal/`: `PolicyArticle.astro` (the shared reading layout) and `ContactDetails.astro`.
- `src/pages/contact.astro` and `src/pages/changelog/[...page].astro`: the other two pages.
- `src/components/layouts/PolicyLayout.astro`: the page around each policy.
- `src/data/site.ts`: business details in one place, used by the footer, contact page and policies.
- `src/components/home/Footer.astro`: Legal and Contact links on every page.
- `src/pages/pricing.astro`: a small link to the refund policy near the prices.

## 5. Problems in the app to settle first

A policy must not promise what the app cannot do. I found these gaps in the application:

- **Deletion:** a "delete user" component exists, but nothing uses it, and I found no way to delete a company. Until that is built, the policy must say deletion is by email request, and someone must do it.
- **Activity logs:** they are kept forever. A cleanup command exists but is not scheduled.
- **Expired accounts:** there is no rule for how long their data is kept.
- **Fonts:** the app loads fonts from Google and Bunny, which sends them each visitor's IP address. Hosting the fonts yourself removes this.
- **Agreement record:** I saw no field that stores which version of the terms a person accepted, or when.

App changes are a separate job. The first one should be small: point the two empty links in `Policy.vue` to `/terms` and `/privacy`.

## 6. Build phases

### Phase 1: Decisions and facts

- [ ] Business details and the answers to section 8
- [ ] Hosting country, email service and other services that receive data
- [ ] No policy needs a guess.

### Phase 2: Pages

- [x] Legal layout, Markdown files and contact page
- [x] Footer and pricing links
- [x] Changelog page
- [x] All four pages work from 360px to 1440px, by keyboard, and in print.

### Phase 3: Text

- [x] First drafts, with every missing fact clearly marked
- [ ] Your review, then the lawyer's review
- [x] Bangla versions, opened with `?lang=bn`
- [ ] The lawyer approves the Bangla text too, and confirms which language counts if they differ. The Digital Commerce Guidelines 2021 reportedly ask for sales and refund terms in Bangla, and we don't know if that covers software subscriptions.
- [ ] The lawyer approves and no marker is left.

### Phase 4: Launch

- [ ] App sign-up links point to the live pages
- [ ] Lint, build, link check, Lighthouse, sitemap
- [ ] A new customer can read every policy before signing up.

The pages and their footer links are always part of the site. Until `policiesApproved` in `src/data/site.ts` is `true`, each policy shows a draft notice, so finish Phase 3 before publishing the site.

## 7. Risks

- **Copied policies:** text from another company would describe the wrong service. These are written from this app.
- **Policies going out of date:** adding analytics, a new email service or auto-renewal means updating the pages and their date.
- **Two languages:** every change must be made in both the English and the Bangla file.

## 8. Decisions for you

1. **Refunds:** my suggestion is a full refund within 7 days of a first payment, no refund for part-used periods after that, and always a refund for duplicate payments. Is that right for you?
2. **Data after expiry:** I suggest keeping it for 12 months so customers can return, then deleting it after an email warning. Ask the lawyer whether accounting records must be kept longer.
3. **Activity logs:** I suggest keeping them for 2 years.
4. **Language:** decided, English and Bangla. My suggestion is that the English version counts if they differ.
5. **Business details:** what are the legal name, address, phone, email, trade licence, BIN and DBID?

## Not in this plan

Data processing agreement for large customers, service level agreement, security page, cookie banner, About page, blog, and the application changes in section 5.

## Sources

These are secondary sources, not the official legal texts.

- [Personal Data Protection Act 2026 guide, BD Advocacy](https://bdadvocacy.com/guides/personal-data-protection-act-2026-compliance-bangladesh/)
- [Overview of the 2026 Act, Securiti](https://securiti.ai/bangladesh-personal-data-protection-act-overview/)
- [Is the law already in force?, Omnistra](https://www.omnistra.io/blog/bangladesh-data-protection-law-in-force)
- [Digital Commerce Operation Guidelines 2021, The Daily Star](https://www.thedailystar.net/law-our-rights/news/overview-the-digital-commerce-operation-guidelines-2021-2128871)
- [Seller responsibilities under the guidelines, The Daily Star](https://images.thedailystar.net/node/3171656)
- [Website checklist for card payments, Stripe](https://docs.stripe.com/get-started/checklist/website)
