# Plan: Improve the First Choice site

## 1. Mobile navigation
- Replace the absolute-positioned nav with a responsive layout.
- Below 768px: show a hamburger button that toggles a full-width dropdown panel containing Services / About / Reviews and the phone CTA.
- Keep the desktop layout untouched.

## 2. Real Google reviews
The Google Places API is the only official way to pull reviews. It needs a Google Maps Platform API key (yours, restricted to Places + your domain). I'll:
- Add a server function that calls `places:searchText` to find First Choice QL&CC, then `places/{id}?fields=reviews,rating,userRatingCount` to fetch up to 5 most recent reviews.
- Cache the response in memory for 6h to stay well under the free tier.
- Render real reviews in the existing scrolling carousel; fall back to the hardcoded ones if the API call fails so the section is never empty.
- Trust bar's "4.9★ Customer Rating" becomes live (pulled from `rating` / `userRatingCount`).

**You'll need to:** create a Google Cloud project, enable "Places API (New)", create an API key, and I'll store it as `GOOGLE_PLACES_API_KEY` via secrets after you confirm. If you'd rather skip this for now, I can build the rest and we add reviews later.

## 3. Booking form (emails to firstchoiceqlcc@gmail.com)
- Enable Lovable Cloud (required for the email backend).
- Add a new `#book` section with a styled form: Name, Phone, Email, Vehicle (year/make/model), Service (dropdown of the 6 services + "Other"), Preferred date, Notes.
- Client + server validation with Zod (name 1–100, valid phone, valid email, etc.).
- On submit:
  - Insert the request into a `booking_requests` table (so you have a record even if email fails).
  - Send an app email to **firstchoiceqlcc@gmail.com** with the full request details via Lovable's built-in email system.
  - Send a confirmation email back to the customer ("We got your request, we'll call you shortly").
- Replace the hero "Book Service Now" button to scroll to the form (phone CTA stays in the nav for instant calls).
- This step will prompt you to set up an email sending domain (a one-click flow inside Lovable). Until that's done, requests still save to the database — only the email sending waits on domain verification.

## 4. Local SEO & per-service pages
- Add **LocalBusiness / AutoRepair** JSON-LD to the home route: name, address, phone, hours, geo coords, aggregate rating (pulled from Google reviews when available).
- Embed a Google Maps iframe in the "Why Us" location box pointing to `5960 SW 23rd St, West Park, FL 33023`.
- Add 6 dedicated service routes (`/services/oil-change`, `/tire-service`, `/brake-service`, `/air-filter`, `/battery-service`, `/fluid-flushes`) — each with its own H1, longer descriptive copy targeting "<service> West Park FL", unique meta title/description/OG, JSON-LD `Service` schema linked to the LocalBusiness, and a CTA to the booking form.
- The 6 service cards on the home page become links to these pages.
- Add `sitemap.xml` and `robots.txt` listing all routes.

## Order of operations
1. Mobile nav + scroll-to-book hero button (no backend needed).
2. Per-service routes + JSON-LD + map embed + sitemap (no backend needed).
3. Enable Lovable Cloud → booking table + form + emails (will trigger email-domain setup).
4. Google reviews (after you provide a Places API key).

## Technical notes
- All new routes use TanStack Start file routing (`src/routes/services.oil-change.tsx`, etc.) with unique `head()` meta.
- Booking emails use React Email templates so they look branded, not plain.
- Reviews response is cached server-side; no Google API key is ever exposed to the browser.
- Form is protected by a simple honeypot field + server-side rate limit per IP (5/hour) to deter spam.

Confirm and I'll start with steps 1–3 immediately. For step 4, let me know if you have a Google Cloud account ready or want to skip Google reviews for now.