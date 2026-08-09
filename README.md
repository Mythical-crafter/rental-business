# Kitlane — local tool hire website

Static rental site for **Cloudflare Pages** (free tier). People check pricing, then book by **WhatsApp** or **email**. Forms can also email you via **Formspree** (free).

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
| Forms → your inbox | **Formspree** free | 50 submissions/month; official CF Pages tutorial |
| Notify / referrals list | Formspree inbox → copy into **Google Sheets** | Free; automate later |
| Auto booking calendar | Skip for now | Needs paid APIs or custom Workers later |

Cloudflare Pages **can** run [Pages Functions](https://developers.cloudflare.com/pages/functions/) (Workers) later for automation. For a free MVP, Formspree + WhatsApp is simpler and enough.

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

---

## 3. Turn on Formspree (forms → your Gmail)

1. Sign up at [formspree.io](https://formspree.io) with `wjbreytenbach01@gmail.com`.
2. Create a form → copy the endpoint, e.g. `https://formspree.io/f/xxxxxx`.
3. Paste it into `js/config.js`:

```js
formspreeEndpoint: "https://formspree.io/f/xxxxxx",
```

4. Commit and push — Cloudflare will redeploy.

Until that field is set, forms **fall back to opening your email app** with a filled subject/body (still usable).

Free plan: about **50 submissions/month**. WhatsApp booking does not count against that.

---

## 4. Notify list & referrals (manual → Sheets)

### Notify Me

1. People submit on `notify.html`.
2. You get an email via Formspree.
3. Paste name + contact into a Google Sheet tab `Notify`.
4. When you add new equipment, message that list from WhatsApp/email yourself (or later use a mail-merge tool).

### Referrals

1. Site generates codes like `KL-AB12CD`.
2. Person registers the code via the form / WhatsApp.
3. Track in a Sheet: `code | referrer | friend booked? | credit given`.
4. When someone books and mentions a code, give the referrer **R10 off** next hire.

Fully automatic credits need a database + login — not worth it until you’re busy.

---

## 5. Optional later upgrades (still mostly free)

- **Google Apps Script** web app that receives form POSTs and appends rows to Sheets (no Formspree limit).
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
js/config.js      ← email, WhatsApp, Formspree endpoint
js/main.js        ← WhatsApp/email links + form submit
README.md
```

## Facebook → website flow

1. Post the pressure washer on Facebook with a short price and your Pages URL.
2. Visitor lands on Kitlane → checks pricing → WhatsApp or email.
3. You confirm dates manually and arrange collection/delivery.
