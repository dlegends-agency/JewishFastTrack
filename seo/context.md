# Jewish FastTrack — SEO Context (`seo/context.md`)

## 1. Product Overview
- **Product / Brand Name:** Jewish FastTrack (Source: input brief; `dlegends-agency/JewishFastTrack`)
- **App Store / Play Store Title:** "Jewish Fasting Tracker" (Source: `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532`, `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy`)
- **Tagline:** "Faith first. Science clear." (Source: input brief; reflected in route `https://jewishfast.com/blog/faith-first-science-clear`)
- **Primary Website:** `https://jewishfast.com` (Source: live site / input brief)
- **Repository & Tech Stack:** `dlegends-agency/JewishFastTrack` — Vite 8 + React 19 + TypeScript 6 + `react-router-dom` 7, hosted on Vercel with Cloudflare DNS/Analytics (Source: `dlegends-agency/JewishFastTrack`)
- **Contact Email (Verified Active):** `team@digitallegendsagency.com` (Source: `src/data/site.ts`, `src/pages/ContactPage.tsx`)
- **Contact Email (Broken / Erroneous):** `support@jewishfasttrack.com` is listed in `src/components/AppDataDisclosure.tsx`, but that domain has no MX/DNS records (Source: `src/components/AppDataDisclosure.tsx`, verified 2026-12-30)
- **Social & App Store Presence:**
  - Facebook: `https://www.facebook.com/jewishfasttrack` (Source: input brief)
  - Apple App Store: `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532` — Developer: Vincent Cancemi (Source: live `/us/` App Store listing). Note: `src/data/site.ts` and `src/components/StoreBadges.tsx` currently hardcode the `/ph/` storefront URL (Source: `src/data/site.ts`, `src/components/StoreBadges.tsx`).
  - Google Play Store: `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy` — Developer: Digital Legends (Source: live Google Play listing).

### Live Routes (`https://jewishfast.com`, verified 2026-12-30)
All 11 public routes currently return a 3730-byte client-side SPA shell with `<div id="root"></div>`, identical homepage `<title>`, identical meta tags, and `canonical=/`:
1. `https://jewishfast.com/` (`HomePage`)
2. `https://jewishfast.com/blog` (`BlogPage`)
3. `https://jewishfast.com/blog/yom-kippur-autophagy`
4. `https://jewishfast.com/blog/minor-fasts-calendar`
5. `https://jewishfast.com/blog/faith-first-science-clear`
6. `https://jewishfast.com/blog/traveling-on-fast-days`
7. `https://jewishfast.com/blog/autophagy-explained`
8. `https://jewishfast.com/blog/preparing-for-dawn-fasts`
9. `https://jewishfast.com/contact` (`ContactPage`)
10. `https://jewishfast.com/privacy-policy` (`PrivacyPolicyPage`)
11. `https://jewishfast.com/terms-and-conditions` (`TermsConditionsPage`)

Non-indexable internal route:
- `https://jewishfast.com/report-audit` — internal audit route, disallowed in `robots.txt` and marked with client `noindex` (Source: live site / `robots.txt`, verified 2026-12-30).

---

## 2. Target Buyer / User Profile
Based strictly on the app's documented functionality and store listings (Source: `src/components/*`, `src/components/AppDataDisclosure.tsx`, `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532`, `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy`):
- **Primary Users:** Individuals observing Jewish fast days — including 25-hour fasts (Yom Kippur, Tisha B'Av) and minor dawn-to-nightfall fasts (Tzom Gedaliah, Asara B'Tevet, Ta'anit Esther, 17 Tammuz) — on iOS or Android.
- **Jobs-to-Be-Done:**
  - Tracking location-based start (dawn) and end (nightfall) times, break-fast countdowns, and reminders, including when traveling on fast days (`src/components/*`, `https://jewishfast.com/blog/traveling-on-fast-days`).
  - Combining spiritual observance (reflection/teshuvah journal, study tracker, tzedakah log, calendar sync) with science-based metabolic phase estimates (autophagy tracker/timeline) (`src/components/*`, `src/components/AppDataDisclosure.tsx`).
- **Source Gap:** No buyer persona demographics, conversion funnel data, or survey metrics exist in the provided sources.

---

## 3. Pricing & In-App Purchases (IAP)
- **Apple App Store (`/us/` live):** Free to download with **In-App Purchases (subscription)** (Source: `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532`).
- **Google Play Store (live):** Free to download with **In-App Purchases (subscription)** (Source: `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy`).
- **Structured Data Discrepancy:** `schema.ts` (`SoftwareApplication`) declares `price: "0"` without noting the optional in-app subscription (Source: `schema.ts`, verified 2026-12-30).
- **Source Gap:** Exact subscription tier prices, billing intervals, and free-vs-paid feature boundaries are not specified in the provided sources.

---

## 4. Product Features
Verified from `src/components/*`, `src/components/AppDataDisclosure.tsx`, `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532`, and `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy`:
1. **Jewish Fasting Tracker:** Supports major 25-hour fasts — **Yom Kippur (25h)** and **Tisha B'Av (25h)** — and minor dawn-to-nightfall fasts (**Tzom Gedaliah**, **Asara B'Tevet**, **Ta'anit Esther**, **17 Tammuz**).
2. **Location-Based Times & Reminders:** Calculates location-based start and end times (nightfall / dawn) alongside break-fast countdowns and reminders.
3. **Autophagy Tracker & Timeline:** Estimates metabolic phases — **glucose/glycogen (0–12h)**, **fat burning (12–16h)**, and **autophagy (16–18h+)** — personalized using age, weight, height, gender, activity level, and fasting experience.
4. **AI Features (Google Gemini 2.5 Flash):** Provides AI fasting insights and AI tips inside the fasting calculator.
5. **Spiritual & Wellness Companion Tools:** Includes hydration guidance, a reflection/teshuvah journal, a study tracker, a tzedakah log, and calendar sync.

---

## 5. Limits, Disclaimers & Environment Constraints
- **Medical Disclaimer:** All metabolic/autophagy tracking and insights are **educational estimates only, not medical advice** (Source: `src/components/*`, `src/components/AppDataDisclosure.tsx`, App Store / Google Play listings).
- **Religious / Halachic Disclaimer:** Positioned as a **personal companion, not a halachic/religious authority**; users are advised to **follow their local community or rabbi** (Source: `src/components/*`, `src/components/AppDataDisclosure.tsx`, App Store / Google Play listings).
- **Analytics / Search Data Limit:** **No Google Search Console (GSC) access** is available in this environment (Source: verified 2026-12-30).

---

## 6. Verified Claims vs. Audit Discrepancies & Known Issues (Verified 2026-12-30)

### Verified Live Store & Site Facts
- **App Store Rating (live `/us/`):** **4.0/5 from 1 review** (Source: `https://apps.apple.com/app/jewish-fasting-tracker/id6757437532`).
- **Google Play Rating (live):** **2.3 stars** (Source: `https://play.google.com/store/apps/details?id=com.digitallegends.jewishautophagy`).
- **Developers Listed:** Vincent Cancemi on Apple App Store; Digital Legends on Google Play (Source: respective live store URLs).

### Unverified Claims & Technical / Content Issues
1. **Build Failure on `main`:** `tsc -b` fails because `Navigate` is used without an import in `src/App.tsx` (Source: `src/App.tsx`, verified 2026-12-30).
2. **Client-Only SPA Shell (Zero SSR/Prerendering):** All 11 public URLs return an empty `<div id="root"></div>` in the 3730-byte SPA shell with identical homepage `<title>`, meta tags, and `canonical=/`, and zero server-side JSON-LD (Source: live HTTP responses on `https://jewishfast.com/*`, verified 2026-12-30).
3. **Soft 404s:** Unknown URLs return HTTP 200 instead of HTTP 404 (Source: `https://jewishfast.com`, verified 2026-12-30).
4. **Broken `www` Redirect:** `https://www.jewishfast.com/` returns **HTTP 522** (Cloudflare origin timeout) instead of a 301 redirect to apex `https://jewishfast.com` (Source: live HTTP check, verified 2026-12-30).
5. **Missing `/llms.txt`:** `https://jewishfast.com/llms.txt` is missing and returns HTML HTTP 200 (Source: live HTTP check, verified 2026-12-30).
6. **Hardcoded Storefront & Dead Support Email:** `src/data/site.ts` and `src/components/StoreBadges.tsx` hardcode the `/ph/` App Store URL; `src/components/AppDataDisclosure.tsx` uses dead `support@jewishfasttrack.com` (no MX/DNS) instead of `team@digitallegendsagency.com` (Source: `src/data/site.ts`, `src/components/StoreBadges.tsx`, `src/components/AppDataDisclosure.tsx`, `src/pages/ContactPage.tsx`).
7. **Unverified Review Claims:** `src/components/Testimonials.tsx` claims `"99% Positive Reviews"` and 5x `5.0` reviews, which is unverified and contradicts live App Store (`4.0/5` from 1 review) and Google Play (`2.3 stars`) data (Source: `src/components/Testimonials.tsx` vs. live store URLs).
8. **Incomplete Schema Offer:** `schema.ts` `SoftwareApplication` declares `price: "0"` without noting optional in-app subscription (Source: `schema.ts` vs. live store URLs).
9. **Thin Blog Content & Missing On-Page SEO:** All 6 blog posts (`/blog/*`) are ~120 words across 4 paragraphs, with no H2 headings, no internal links, and `alt=""` on images (Source: `https://jewishfast.com/blog/*`, verified 2026-12-30).
10. **Unoptimized Assets & OG Image Mismatch:** Public images total ~15 MB (blog JPGs 1.6–3.0 MB each; `jewish-hero-bg.png` 1.9 MB; `jewish-hero-phones.png` is 1024x826 while `og:image:width`/`height` declares 1200x630) (Source: repo public assets & OG tags, verified 2026-12-30).
11. **Missing High-Value Web Assets:** No free interactive web tool (e.g., Jewish Fast & Autophagy Calculator) and no 2027 fast-days calendar page exist on `https://jewishfast.com` (Source: `https://jewishfast.com` route inventory, verified 2026-12-30).
12. **No Search Console Access:** No GSC data is available in this environment (Source: verified 2026-12-30).

---

## 7. Competitors Summary (Live Search, 2026-12-30)
| Competitor | URL / Listing | Positioning / Coverage |
|---|---|---|
| **Keter** | `https://keterapp.com` | Zmanim, Jewish holidays, and fast times by city (5,000+ English pages) |
| **Luach by Marci** | `https://getmarci.ai/use-cases/apps/luach` | Hebrew date, candle-lighting, and holiday/fast countdowns |
| **Daven** | `https://davenapp.com` | Siddur, Tehillim, and Zmanim for iPhone |
| **CoFast** | App Store `id6759816143` | Faith-based fasting & prayer timer |
| **Profast** | `https://profastapp.com` | Multi-tradition fasting app |
| **Autophagy FastTrack** | `https://autophagytools.com` | Sister Digital Legends app for general autophagy |
| **Chabad.org & MyJewishLearning.com** | `chabad.org` / `myjewishlearning.com` | Editorial authority for Jewish fast day dates, laws, and meanings |
