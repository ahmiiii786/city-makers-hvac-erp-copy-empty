# City Makers — Complete Platform (Deployable ZIP)

One combined application: **public Website + one login → Customer, Admin, Manager,
Accountant, Salesman, Storekeeper, Technician and Driver portals + Mobile App
(Android/iOS frames)** — **240 modules** on one shared demo dataset.

Designed & Developed by **PosDevix**.

## Run it (no build step)

- **Quickest:** open `index.html` in a browser.
- **Local server:** `python3 -m http.server 8080` then open http://localhost:8080
- **Docker:** `docker compose up -d` then open http://localhost:8080
- **Hosting:** upload all files to any static host (Hostinger `public_html`, nginx, Apache). See `DEPLOY.md`.

## Login

Pick any role → pick a user → OTP **1234**. Full list in `LOGINS.md`.
Use **Switch Portal** in the top bar, or the **🔎 240 modules** launcher to jump anywhere.

## What is real in this prototype

- Website booking creates a ticket visible in Admin / Manager / Customer / Technician.
- Technician completion gate: checklist + after-photo + signature + parts (van stock only) → creates invoice with 15% VAT.
- Partial payment → receipt + tracked balance. Approvals: no self-approval; manager discount limit 10%.
- Quotation discount >10% escalates to Manager. Stock issue cannot exceed on-hand.
- Driver proof-of-delivery: receiver + signature + exact COD. Lead cannot go Won without quotation.
- Journals must balance. ZATCA resubmit only for rejected invoices.
- Arabic RTL toggle, responsive phone / tablet / desktop, CSV export.
- Data persists in the browser via LocalStorage (`cm-complete-v1`).

## Honest limits

Standalone **frontend prototype** — not the hosted server version. ZATCA, Mada /
HyperPay / Stripe / Apple Pay, WhatsApp, GPS, camera and OTP are **simulated and
labelled**. Production needs a real backend + database, real authentication,
ZATCA CSID onboarding, payment-gateway merchant keys, WhatsApp Business API,
backups and (for Saudi clients) possible data-residency review.

## Files

`index.html`, `style.css`, `app.js`, `img/` (photos), `README.md`, `LOGINS.md`,
`DEPLOY.md`, `MODULES.md`, `docker-compose.yml`, `nginx.conf`.
