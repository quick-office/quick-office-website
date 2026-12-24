# 03: Pages before launch

Add the pages Quick Office needs before the first customers sign up. The legal pages are in [plan 02](02-legal-pages-plan.md). Pages for later are in [plan 04](04-pages-after-customers.md).

## 1. Website pages

### Page not found: `/404`

- The site has none, so a wrong link shows a bare error.
- Short message, with links to Home, Getting started and Contact.

### Getting started: `/help`

- One page that takes a new company from sign-up to its first report:
    1. Add company details, logo and letterhead.
    2. Add accounts and cost centers.
    3. Add customers, suppliers and products.
    4. Create an invoice and receive a payment.
    5. Record a supplier bill and pay it.
    6. Receive stock into a store.
    7. Add members and set permissions.
    8. Read the Trial Balance and Profit & Loss.
- Real screenshots, using the ones we have first. Each step can link to its video when the video exists.
- The same section list beside the text as the legal pages.

### Security: `/security`

- Only what the app really does: each company's records kept separate, permissions per member, payment approval, activity logs, protected passwords, daily database backups kept for 7 days.
- How to report a security problem.
- No certificates, "bank-level" claims or uptime promises.

### About: `/about`

- Who is behind Quick Office, why it was made and where the team is.
- Needs your real story, names and address. It stays out of the site until you send them.

## 2. Application pages

These are changes in the application project, on its own branch.

- **Sign-up links:** point Terms and Privacy in `Policy.vue` to the website. Smallest job, so it comes first.
- **Help and contact:** links in the profile menu. I found no way to reach support from inside the app.
- **First steps checklist:** on Overview, for a new company with no records yet. It disappears when done or closed.
- **Close account request:** in Company Settings, for the account owner. It sends a request and deletes nothing by itself, so a wrong click cannot lose data.

## 3. Files on the website

- `src/pages/404.astro`, `help.astro`, `security.astro` and `about.astro`
- `src/content/pages/`: the text of Getting started, Security and About, in Markdown
- `src/data/navigation.ts`: Getting started, Security and About in the footer's Company column. The header stays short.

## 4. Build phases

### Phase 1: Quick fixes

- [ ] Page not found
- [ ] Terms and Privacy links on the app's sign-up page
- [ ] A wrong address and the sign-up links both lead somewhere useful.

### Phase 2: Website pages

- [ ] Getting started
- [ ] Security
- [ ] About, once the details are here
- [ ] Footer links
- [ ] Every page works from 360px to 1440px, by keyboard, and has no broken links.

### Phase 3: Application

- [ ] Help and contact links in the profile menu
- [ ] First steps checklist
- [ ] Close account request
- [ ] A new owner can find help, finish setup and ask to close the account without calling anyone.

## 5. Decisions for you

1. **About page:** what story, names and address should it show?
2. **Close account request:** which email should receive it?
3. **Language:** I suggest English only for these pages, with Bangla for Getting started later. Is that right?

## Not in this plan

The legal pages, the videos, a contact form, live chat, and everything in plan 04.
