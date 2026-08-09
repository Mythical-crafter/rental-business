# Kitlane — local tool hire website

Static rental site for **Cloudflare Pages** (free tier). People check pricing, then book by **WhatsApp** or **email**. Forms open the visitor’s email app with a filled message to you — no third-party form service.

Brand name is a placeholder — change “Kitlane” in the HTML and `js/config.js` anytime.

## What you get

| Page | Purpose |
|------|---------|
| `index.html` | Hero + featured pressure washer + how booking works |
| `equipment.html` | Pricing + WhatsApp / email / booking form |
| `refer.html` | Generate referral codes + register for R10 off |
| `recommend.html` | “Suggest an Item” |
| `notify.html` | “Notify Me” list signup |

**Contact (already wired):**

- Email: `wjbreytenbach01@gmail.com`
- WhatsApp: `072 851 1957` → `https://wa.me/27728511957`

Edit prices in `index.html` and `equipment.html` before you go live (current figures are starters).

---

## Recommended free stack

| Need | Choice | Why |
|------|--------|-----|
| Hosting | **Cloudflare Pages** | Free, fast, GitHub auto-deploy |
| Booking | **WhatsApp + email** (manual) | Works with zero backend |
| Forms | **mailto** (opens email app) | No accounts or monthly limits |
| Notify / referrals list | Emails you get → copy into **Google Sheets** | Free; automate later |
| Auto booking calendar | Skip for now | Needs paid APIs or custom Workers later |

Cloudflare Pages **can** run [Pages Functions](https://developers.cloudflare.com/pages/functions/) (Workers) later for automation. For a free MVP, WhatsApp + email is enough.

**Skip Airtable for now** unless you already use it — Google Sheets is free and fine while volume is low.

---

## 1. Preview locally

Open `index.html` in a browser, or from this folder:

```bash
npx --yes serve .
```

Then visit the local URL it prints.

---

## 2. Connect Cursor → GitHub → Cloudflare Pages

### A. Create a GitHub repo

1. Create a new empty repo on GitHub (e.g. `kitlane` or `rental-business`).
2. In Cursor’s terminal, from this project folder:

```bash
git init
git add .
git commit -m "Initial Kitlane rental site for Cloudflare Pages"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. In Cursor: **Settings → Accounts** (or the Account menu) and sign in with GitHub so pushes/PRs are easy from the editor.

### B. Deploy on Cloudflare Pages

1. Sign up / log in at [dash.cloudflare.com](https://dash.cloudflare.com).
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Authorize GitHub and select your repo.
4. Build settings for this static site:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (or `.`)
5. Save and deploy. Every push to `main` redeploys automatically.

Optional: add a custom domain under the Pages project **Custom domains** tab.

Your live repo: https://github.com/Mythical-crafter/rental-business

---

## 3. How forms work

Submitting a form opens the visitor’s email app addressed to `wjbreytenbach01@gmail.com`, with subject and body filled from the form fields. They hit send.

WhatsApp buttons work the same way with a prefilled chat — often easier on phones.

---

## 4. Notify list & referrals (manual → Sheets)

### Notify Me

1. People submit on `notify.html` (email app opens with their details).
2. You receive / copy that email.
3. Paste name + contact into a Google Sheet tab `Notify`.
4. When you add new equipment, message that list from WhatsApp/email yourself.

### Referrals

1. Site generates codes like `KL-AB12CD`.
2. Person registers the code via the form / WhatsApp.
3. Track in a Sheet: `code | referrer | friend booked? | credit given`.
4. When someone books and mentions a code, give the referrer **R10 off** next hire.

Fully automatic credits need a database + login — not worth it until you’re busy.

---

## 5. Optional later upgrades (still mostly free)

- **Google Apps Script** web app that receives form POSTs and appends rows to Sheets.
- **Cloudflare Pages Function** that validates a booking and writes to KV / Sheets.
- **Resend** or similar free email API from a Pages Function.
- More equipment pages copied from `equipment.html`.

---

## File map

```
index.html
equipment.html
refer.html
recommend.html
notify.html
css/styles.css
js/config.js      ← email, WhatsApp
js/main.js        ← WhatsApp/email links + form → mailto
Product Images and names/   ← put product photos here (detailed filenames)
README.md
```

### Product images

Drop photos in `Product Images and names/` with clear names, e.g.  
`Bennet Read XRT1800 High-Pressure Washer.jpg`  
Then tell Cursor the filename when you add a product and we’ll wire it into the page.

## Local SEO pages (Cullinan & Rayton)

ChatGPT’s idea is right: each **product × town** gets its own page so Google can match searches like “pressure washer rental Rayton”.

**Live now:**

- `pressure-washer-rental-cullinan.html`
- `pressure-washer-rental-rayton.html`
- `areas.html` (hub)
- `sitemap.xml` + `robots.txt`

**When you add a new product** (e.g. carpet cleaner):

1. Put the photo in `Product Images and names/` with a clear name.
2. Ask Cursor to add pages like:
   - `carpet-cleaner-rental-cullinan.html`
   - `carpet-cleaner-rental-rayton.html`
3. We’ll update `areas.html`, `sitemap.xml`, and home links.

Only create pages for kit you actually rent — empty “projector” pages won’t help Google.

After Cloudflare deploy, update the `https://rental-business.pages.dev` URLs in `sitemap.xml`, `robots.txt`, and canonical tags if your real domain differs. Then submit the sitemap in [Google Search Console](https://search.google.com/search-console).

## Facebook → website flow

1. Post the pressure washer on Facebook with a short price and your Pages URL (or the Cullinan/Rayton page).
2. Visitor lands on Kitlane → checks pricing → WhatsApp or email.
3. You confirm dates manually and arrange collection/delivery.
