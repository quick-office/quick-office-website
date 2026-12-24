# 01: Home page plan

Build a modern, light-only home page for Quick Office in `quick-office-website` (Astro 7, React 19, Tailwind 4, shadcn). The application repo is only a source of facts and stays untouched.

## 1. Goals

- **Main goal:** a visitor starts the 30-day free trial at `https://app.quick-office.com/register`.
- **Second goal:** a visitor who is not ready watches a video or compares plans.
- **Understood in five seconds:** accounts, sales, purchasing, stock and assets in one system, priced in Taka.
- **For every kind of customer:** an owner sees simplicity and price, an accountant sees real accounting, a manager sees control.
- **Honest:** every claim matches something the app does today.

## 2. What the app offers today

These facts come from the application code, and the page copy uses only these.

- **Accounts & Finance:** chart of accounts, vouchers, cost centers, cost analysis, trial balance, journal book, account book, profit and loss.
- **Sales & Invoicing:** customers, invoices with VAT, receiving payments, payment history, bank details.
- **Procurement & Payment:** suppliers, supplier invoices, supplier payments and their history.
- **Inventory:** products, categories, units, multiple stores, transfers, issues, delivery challans, stock ledger.
- **Assets:** asset register, allocation to people, disposals, sales, book value.
- **Reports:** finance by account type, expense detail, sales summary, customer dues by days overdue, bank and cash summary.
- **Control:** owner, admin and member roles, permissions per member, approval of received payments, activity logs.
- **Documents:** PDF and Excel export, company letterhead on documents.
- **Billing:** 30-day trial for 1 user, monthly renewal by hand through SSLCommerz, no automatic charges.

Do not claim: a mobile app, payroll, bank sync, automatic monthly depreciation, offline use, or security certificates. I found none of these in the app.

## 3. Visual design

### Color

- **Primary:** logo violet `#6D56E8`. White text on it measures 5.06:1, which passes the 4.5:1 accessibility minimum.
- **Primary hover:** `#5B45D1` (6.53:1 with white).
- **Violet tint:** `#F6F5FE` for soft section backgrounds, icon tiles and the recommended plan.
- **Text:** `#1F2937`, the dark color in the logo. Secondary text is `#71717B`, the app's muted grey.
- **Surfaces:** white and `#FAFAFA`, with the app's light grey borders.
- **Why not the app's blue buttons:** white on that blue measures 3.76:1, which fails at normal text size. Blue still appears inside product screens and as the Overview color.
- **Module colors, same as the app sidebar:** Accounts green, Inventory yellow, Assets purple, Sales cyan, Procurement red, Reports pink. Used on icons and small tints only.

### Font

- **Figtree** for everything, self-hosted through `@fontsource-variable/figtree`, replacing Geist. The app's theme already names it.
- It suits a finance product: open, clear shapes that stay readable in small labels and dense numbers.
- **Weights:** 400 body, 500 labels, 600 headings, 700 for prices and the hero.
- **Sizes:** hero 40px on phones to 64px on desktop, section headings 30 to 44px, body 16 to 18px, nothing below 13px.
- **Numbers:** `tabular-nums` on all prices and amounts; confirm the digits really line up in the browser.
- **Taka sign:** the Figtree package does not cover `৳`, so load a small Noto Sans Bengali subset for that character.

### Shape, space and motion

- Cards use the app's rounded corners and thin borders; soft shadows go only on product screens and the recommended plan.
- Content is 1200px wide at most. Sections have 96 to 128px of vertical space on desktop and 64px on phones.
- Subtle background: a faint violet glow and a thin ledger-style grid behind the hero only.
- Motion: short fade-and-rise as sections appear, small hover lifts. All of it switches off with the reduced-motion setting, and content is visible without JavaScript.
- No stock photos, 3D shapes or heavy gradients. The product screens are the artwork.

## 4. Page sections

### 4.1 Header

- Logo, Features, Videos, Pricing, FAQ, then Log in and Start free trial.
- Stays at the top while scrolling and gains a thin border after the first scroll.
- On phones, a menu button opens a slide-out panel; the trial button stays visible.

### 4.2 Hero

- Headline: **"Run your accounts, stock and sales in one place."**
- Text: "Quick Office brings invoicing, accounting, purchasing, inventory and assets together, so you always know where your business stands."
- Buttons: **Start free trial** and **Watch demo**, which opens the main video.
- Small line: "30 days free. All features. No automatic charges."
- Visual: the Overview screen in a clean browser frame, with two small overlapping cards: an invoice marked paid and a stock transfer.

### 4.3 Facts strip

- Four short facts: 30-day free trial, all features in every plan, prices in Taka, payment through SSLCommerz.
- This takes the place of a customer logo row until there are real logos to show.

### 4.4 Vouchers, the core

- Heading: "Every taka starts with a voucher." It comes right after the facts strip, before the modules.
- The flow: your daily work, one voucher, your books. Each action shows the voucher type it creates.
- Below it: the five voucher types, and the voucher screens to click through.
- Store transfers and asset allocations do not create vouchers, so the page must not say that everything does.

### 4.5 Modules

- Heading: "Everything your office runs on."
- Six cards in a mixed-size grid, with Accounts & Finance and Inventory larger. Each has its color, icon, one sentence and three features.
- On phones they become a single column.

### 4.6 Closer look

Three alternating rows, each with a product screen, a short heading and three points:

1. **From invoice to payment:** create the invoice, receive the payment, approve it, and the voucher is created for you.
2. **Stock across every store:** receive, transfer and issue goods, print the challan, follow every movement in the ledger.
3. **Reports you can act on:** profit and loss, trial balance, and customer dues by days overdue.

### 4.7 Videos

- Heading: "See Quick Office in action."
- One large main demo, then a grid of short guides: three across on desktop, two on tablets, one on phones.
- Filters by module, vouchers first: All, Vouchers, Getting started, Sales, Purchasing, Inventory, Reports.
- Each card shows a cover image, play button, title and length. Clicking opens the player in a dialog.
- First videos: product tour, how vouchers work, write a voucher, vouchers created for you, set up your company, create an invoice, receive a payment, pay a supplier, manage stock, read your reports.

### 4.8 Who it is for

- Tabs: Trading and distribution, Services and agencies, Retail and multi-store, Growing teams.
- Each tab has a one-line problem, the modules that help, and a matching screen.
- On phones the tabs become an accordion.

### 4.9 Control and trust

- Heading: "The right access for the right people."
- Four points: permissions per member, payment approval, activity logs, roles for owner, admin and member.
- Visual: the Permissions screen next to a few activity log rows.

### 4.10 Pricing

- Heading: "Simple plans that grow with your team."
- **Basic, ৳1,999 a month:** up to 3 users. "For small teams getting organised."
- **Professional, ৳4,999 a month:** up to 10 users, marked "Recommended". "For growing companies with several departments."
- **Enterprise, ৳9,999 a month:** unlimited users. "For larger teams with no user limit."
- The app gives every plan all features, so the cards differ only by team size. One shared "Every plan includes" list sits below them.
- Every card has the same **Start free trial** button, because each account begins with the trial.
- Note below: "Each payment covers 30 days. Renew when you are ready; we never charge you automatically."
- On phones, Professional stays in the middle so prices read in order.

### 4.11 FAQ

An accordion with eight questions:

- Is the trial really free, and how many users does it include?
- What happens when the trial ends?
- Do all plans have the same features?
- How do I pay, and will I be charged automatically?
- Can I change plans later?
- Can I control what each team member sees?
- Can I export to PDF and Excel?
- Does it support VAT on invoices?

### 4.12 Final call and footer

- A solid violet panel: "Start with a clearer view of your business", with the trial and demo buttons.
- Footer: logo, one-line description, product links, Log in, Register, contact, Terms, Privacy, copyright.

## 5. How videos are managed

- All videos sit in `src/data/videos.ts`. Each has an id, title, short description, module, length, cover image, source (YouTube id or file path) and a `featured` flag.
- Adding a video means adding one entry and one cover image, with no design work.
- The player loads only after a click, using YouTube's privacy-enhanced address. Nothing from YouTube loads before that.
- An entry with no source stays hidden. If there are no videos at all, the section, its menu link and the Watch demo buttons are hidden too.
- The dialog closes with Escape, returns focus to the card and stops playback. Captions are recommended on every video.

## 6. Files

**Change**

- `package.json`: add Figtree and the Bengali font, remove Geist.
- `src/styles/main.css`: brand colors, font, light theme only.
- `src/components/layouts/Layout.astro`: title, description, share tags, icons.
- `src/pages/index.astro`: assemble the sections.
- `src/components/ui/button.tsx`: add a larger marketing size.

**Add**

- `src/data/`: `site.ts` (links and contact), `plans.ts`, `modules.ts`, `audiences.ts`, `videos.ts`, `faq.ts`.
- `src/components/home/`: one Astro file per section.
- `src/components/home/`: React files only for the mobile menu, video gallery and audience tabs.
- `src/components/ui/`: dialog, sheet, tabs and accordion from shadcn.
- `src/assets/screens/` and `src/assets/videos/`: product screens and covers.
- `public/`: logo, favicons and share image, copied from the app's brand files.

**Remove**

- `Welcome.astro`, `hello.tsx`, `astro.svg`, `background.svg`: starter files that nothing will use.

The logo's text depends on the Urbanist font, which most visitors do not have. Convert it to outlines so it looks the same everywhere.

## 7. Build phases

### Phase 1: Foundation

- [x] Colors, font, Taka sign, light-only theme
- [x] Logo, favicons, page layout, larger button
- [x] Data files filled with the facts above
- [x] Brand, font and icons show correctly

### Phase 2: Top of the page

- [x] Header with mobile menu
- [x] Hero and facts strip
- [x] The first screen works from 360px to 1440px wide.

### Phase 3: Product story

- [x] Module grid, closer look, audience tabs, control section
- [x] Every feature named on the page is on the list in section 2.

### Phase 4: Videos and pricing

- [x] Video gallery, filters and player dialog
- [x] Three plan cards and the shared feature list (now on their own page, `/pricing`)
- [x] A new video appears by adding one entry, and prices match the app.

### Phase 5: Finish

- [x] FAQ, final call, footer
- [x] Motion and share image
- [x] Real product screens from the application, in `src/assets/screens/`
- [x] Starter files removed
- [x] All checks in section 8 pass

## 8. Checks before launch

- `bun run lint` and `bun run build` finish without errors.
- Layout is correct at 360, 768, 1024 and 1440px, with no sideways scrolling.
- The whole page works by keyboard with visible focus, and all text passes AA contrast.
- The page stays light when the visitor's device is in dark mode.
- Lighthouse on mobile: 95 or more in every category, main content visible within 2.5 seconds, almost no layout shift.
- Page title, description, share preview, sitemap and FAQ search data are in place.
- Log in, Register and every menu link go to the right place.

## 9. Needed from you

- **Screenshots** from the demo company (ABC Technologies), light mode, about 1440px wide: Overview, Invoice, Stock Ledger, Profit and Loss, Permissions, Activity Logs. Neutral frames hold their places until then.
- **Videos:** links or files, with a title for each.
- **Contact details:** phone, email, WhatsApp, address. I found none in the app.
- **Terms and Privacy pages:** the app's links to these are empty. They should exist before launch.
- **Real testimonials or customer logos,** if you have permission to use them. I will not invent any.

## 10. Risks

- **Prices in two places:** the site keeps its own copy, so a price change in the app's `SubscriptionPlan.php` must also be made in `plans.ts`.
- **Violet site, blue app buttons:** visitors will notice a small change after signing up. Moving the app to violet later would fix it, as a separate job.
- **Trial has 1 user:** the pricing and FAQ say this clearly so teams are not surprised.

## 11. Decisions for you

1. **Main color:** violet (planned, matches the logo) or the app's blue?
2. **Video hosting:** YouTube (planned, free to host) or your own files?
3. **Language:** English first (planned), or Bangla too? Bangla adds a second set of text and a full Bangla font.
4. **Enterprise button:** Start free trial like the others (planned), or Contact sales? Contact sales needs a phone or email.

## Not in this plan

Blog, separate feature pages, live chat, analytics, a contact form, and any change to the application.
