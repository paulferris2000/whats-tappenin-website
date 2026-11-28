# What's Tappenin'? website: setup guide

This is a fast, static marketing website: plain HTML, CSS and a little JavaScript. There is no build step, no framework and no server to maintain. It can be hosted free on Netlify, Cloudflare Pages, GitHub Pages or any web host.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | The whole homepage: hero, how it works, products, solutions, about, register interest, FAQ, contact |
| `privacy.html` | Privacy policy and cookie information (UK GDPR / Northern Ireland) |
| `terms.html` | Website terms of use (law of Northern Ireland) |
| `legal.js`, `legal.css` | Fill your legal details into every page automatically. No need to edit |
| `config.js` | **The only file you need to edit to go live**: form endpoint, email and social links |
| `assets/` | Your logo, icons and the social sharing image |
| `robots.txt`, `sitemap.xml`, `site.webmanifest` | SEO and home-screen files |

## Before you launch: checklist

1. Connect the forms (step 1 below). **Until you do, both forms show a "Setup needed" notice and refuse to pretend they've sent anything.**
2. Add your business email and social links in `config.js`.
3. Fill in the `legal` section of `config.js` and complete the **Northern Ireland legal checklist** below.
4. Replace `https://www.YOUR-DOMAIN.co.uk` in `robots.txt` and `sitemap.xml` with your real domain.
5. Send a test submission through each form and check it arrives.

---

## Northern Ireland legal checklist

The site is built to meet the main legal requirements for a Northern Ireland business website that collects enquiries. This is guidance, not legal advice: if in doubt, ask a solicitor or contact nibusinessinfo.co.uk.

**On the website (handled for you once `config.js` is filled in)**

- [ ] **Business identity in the footer of every page** (Electronic Commerce Regulations 2002, Companies Act 2006): your legal name, a geographic address (not a PO Box) and an email address.
  - *Sole trader:* your own name, because "What's Tappenin'?" is a trading name.
  - *Limited company:* the full registered name, "registered in Northern Ireland", the company number (starts NI) and the registered office address.
- [ ] **VAT number**, only if you're VAT registered.
- [ ] **Privacy policy** (UK GDPR Articles 13 and 14): who you are, what you collect, why, your lawful basis, who you share it with, how long you keep it, people's rights, the right to object, and how to complain, including the internal complaints route required since 19 June 2026 by the Data (Use and Access) Act 2025.
- [ ] **Marketing consent** (PECR): a separate, unticked, optional box. Only email people whose submission says `marketing_consent: yes`, and include an unsubscribe link in every marketing email.
- [ ] **Cookies** (PECR): the site sets no cookies and uses no tracking, so no cookie banner is needed. If you add Google Analytics, a Meta pixel or similar later, you'll need a consent banner first.
- [ ] **Website terms**, governed by Northern Ireland law.
- [ ] **No misleading claims** (Digital Markets, Competition and Consumers Act 2024): products are clearly labelled pre-launch, and there are no fake reviews, testimonials or statistics. Keep it that way.

**Things only you can do**

- [ ] **Pay the ICO data protection fee** (£40–£60 a year for most small businesses), or confirm you're exempt, using the self-assessment at ico.org.uk/fee. Then add your registration number to `config.js`.
- [ ] Set `policyDate` in `config.js` to the date you finalise the policy.
- [ ] Turn on two-factor authentication on your Formspree/Netlify and email accounts.
- [ ] Use a **data processing agreement** with your form and email providers (Formspree and Netlify include one in their terms).
- [ ] Delete old enquiries in line with the retention periods in the privacy policy (24 months).
- [ ] Reply to data protection requests within one month, and acknowledge complaints within 30 days.
- [ ] **Before you start selling online:** you'll need sales terms, delivery and returns information, the 14-day cancellation rights under the Consumer Contracts Regulations 2013, and VAT-inclusive prices. Ask us to add these when you're ready.

## 1. Connect the forms

Both forms (Register Interest and Contact) send to the same place, labelled so you can tell them apart. Each submission includes name, email, business name, business type, products, message, enquiry consent, **marketing consent (yes/no)** and a timestamp.

### Option A: Formspree (recommended, works on any host)

Formspree saves every submission in a dashboard, emails it to you, filters spam and lets you export to CSV. The free plan covers a small number of submissions a month; check formspree.io for current limits.

1. Sign up at **formspree.io**.
2. Click **New Form**, name it "What's Tappenin' website", and enter the email address where leads should go.
3. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
4. Open `config.js` and paste it in:
   ```js
   formEndpoint: "https://formspree.io/f/abcdwxyz",
   ```
5. Upload the site, submit a test enquiry, and confirm the email Formspree sends you (first time only).
6. In Formspree's settings, add your domain under **Allowed domains** so nobody else can post to your form.

### Option B: Netlify Forms (if you host on Netlify)

The forms already include the attributes Netlify needs.

1. Deploy the folder to Netlify (drag and drop it at app.netlify.com/drop, or connect a Git repo).
2. In `config.js` set:
   ```js
   formEndpoint: "/",
   ```
3. Redeploy. In Netlify go to **Site configuration → Forms**, enable form detection, then redeploy once more. You'll see `register-interest` and `contact` listed.
4. Under **Forms → Form notifications**, add an email notification so new leads are emailed to you.

### Marketing emails

The marketing checkbox is separate and unticked by default. Only add people to your newsletter tool (Mailchimp, MailerLite, etc.) when their submission shows `marketing_consent: yes`. Formspree and Netlify can both export to CSV, and both connect to newsletter tools through Zapier or Make if you want it automatic.

---

## 2. Customer "Sign in" button

Once your customer portal (the What's Tappenin'? platform) is live, put its sign-in address in `config.js`:

```js
portalUrl: "https://app.yourdomain.co.uk/login",
```

A **Sign in** button then appears in the top menu, the mobile menu and the footer. While it's empty, the button stays hidden, so visitors never see a broken link.

## 2b. Email and social links

In `config.js`:

```js
contactEmail: "hello@yourdomain.co.uk",
social: {
  instagram: "https://www.instagram.com/yourhandle",
  facebook:  "https://www.facebook.com/yourpage",
  tiktok:    "",
  linkedin:  "",
  x:         ""
}
```

Empty links are hidden automatically. Links must start with `https://`.

## 3. Hosting and your domain

**Netlify (easiest):** go to app.netlify.com/drop and drag the whole folder in. Then under **Domain management**, add your domain and follow the DNS instructions. HTTPS is set up automatically.

**Cloudflare Pages:** Workers & Pages → Create → Pages → Upload assets → upload the folder.

After your domain is live, add this line to the `<head>` of `index.html` (with your domain) to help SEO:

```html
<link rel="canonical" href="https://www.YOUR-DOMAIN.co.uk/">
```

and change the `og:image` to the full URL, e.g. `https://www.YOUR-DOMAIN.co.uk/assets/og-image.png`.

## 4. Editing text

All the words live in `index.html` as normal HTML. Search for the sentence you want to change and edit it. Each section is marked with a comment like `<!-- PRODUCTS -->`.

- **Change a product's status:** edit the small label inside `<span class="tag">`, e.g. `Pre-launch` to `Available now`.
- **Brand colours:** at the top of the `<style>` block: `--y` (yellow), `--k` (black), `--coral` (accent).

## 5. Fonts

The Archivo typeface is self-hosted in `assets/fonts/` (SIL Open Font License, included), so the site makes no requests to Google or other third parties, and loads quickly.

## Security notes

- Forms include a hidden honeypot field to catch spam bots, plus client-side validation. Formspree and Netlify add their own spam filtering.
- No passwords, payment details or databases are handled by the site itself.
- Values from `config.js` are escaped before being shown, and social links must be `https://`.

## Run it on your own computer (Windows)

1. Unzip the folder somewhere, e.g. `Documents\whats-tappenin-website`.
2. Double-click **`start-site.bat`**.
3. Your browser opens at `http://localhost:8080` (or the next free port). Leave the black window open while you browse; close it to stop.

No installs are needed: it uses PowerShell, which is built into Windows. If you edit `index.html` or `config.js`, just refresh the browser.

On Mac/Linux, or if you have Python installed: open a terminal in the folder and run `python -m http.server 8080`, then visit `http://localhost:8080`.
