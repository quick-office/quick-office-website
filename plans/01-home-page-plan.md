# Quick Office home page plan

Build a light-only home page in `quick-office-website` (Astro, React, Tailwind) that gets business owners to start the 30-day free trial. The application repo stays untouched.

## Look

- **Main color:** the logo violet `#6D56E8` for buttons, links and highlights. The app's own buttons are blue, but white text on that blue is hard to read at small sizes (about 3.8:1, against 5:1 on violet).
- **Supporting colors:** white and soft grey backgrounds, dark text, and the app's sidebar colors for each module (green for accounts, cyan for sales, and so on).
- **Font:** Figtree, self-hosted, replacing Geist. The app's theme already names it, and it is clear at small sizes. Prices and amounts use equal-width digits so columns line up.
- **Style:** the app's rounded corners and thin borders, large headings, real product screens, light motion that respects reduced-motion settings. Dark styles are removed.

## Page, top to bottom

1. **Header:** logo, Features, Videos, Pricing, FAQ, Log in, Start free trial; a slide-out menu on mobile.
2. **Hero:** "Run your accounts, stock and sales in one place", a trial button, a "Watch demo" button, and the Overview screen.
3. **Facts strip:** 30-day free trial, all features in every plan, no automatic charges, payment through SSLCommerz.
4. **Modules:** Accounts & Finance, Sales & Invoicing, Procurement, Inventory, Assets, Reports.
5. **Closer look:** three screen-and-text rows: invoice to payment, stock across stores, profit and loss with trial balance.
6. **Videos:** one large demo plus a grid of short guides, filtered by module.
7. **Who it is for:** tabs for trading, services, retail and multi-store, and growing teams, each showing the modules they would use.
8. **Control:** member permissions, payment approval, activity logs.
9. **Pricing, FAQ, final trial button, footer.**

## Pricing

- **Basic** ৳1,999 a month, 3 users. **Professional** ৳4,999, 10 users, marked "Recommended". **Enterprise** ৳9,999, unlimited users.
- The app gives every plan all features, so the cards differ only by team size and never suggest locked features.

## Videos

- Each video is one entry in `src/data/videos.ts`: title, module, length, cover image, YouTube link or file. Adding one needs no layout change.
- The player loads only on click, so the page stays fast. Entries without a video stay hidden.

## Build order

1. Set colors, font, logo, favicon and page metadata in `main.css` and `Layout.astro`; remove the starter files.
2. Put plans, modules, videos and FAQ in `src/data/`, then build one component per section in `src/components/home/`.
3. Add screens from the demo company (ABC Technologies). I need these screenshots from you; neutral frames hold their place until then.
4. Check with `bun run lint` and `bun run build`, then phone, tablet and desktop widths, keyboard use, contrast and Lighthouse (target 95+).

No invented testimonials, customer logos or usage numbers; a space for real ones can come later.

## Questions for you

- Violet or the app's blue as the main color? I planned violet, to match the logo.
- Where will videos live? I planned YouTube, which costs nothing to host; self-hosted files also work.
- English only, or Bangla too? I planned English first; adding Bangla means a second set of text and a Bangla font.
- What phone, email or WhatsApp should the footer show? I found none in the app, and its Terms and Privacy links are empty. I would leave these out until you supply them.
