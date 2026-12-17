# Deploy Guide

Static site — no build step, no database server. Deploy only with the owner's approval.

## Option A — Hostinger (e.g. demo subdomain)
1. hPanel → Domains → create subdomain, e.g. `demo.yourdomain.com`.
2. File Manager → open the subdomain folder (`public_html/demo` or similar).
3. Upload `City-Makers-Complete-Platform.zip`, extract it there.
4. Make sure `index.html` sits in the subdomain root (move files up one level if needed).
5. Enable free SSL (hPanel → SSL) and open https://demo.yourdomain.com

## Option B — Docker (included)
```bash
docker compose up -d
# open http://localhost:8080
```
Uses `nginx:alpine` with the included `nginx.conf`.

## Option C — Any nginx / Apache / static host
Copy all files to the web root. No rewrites needed (single-page app, hash-free
client routing). Serve `index.html` at `/`.

## Notes
- Data is per-browser LocalStorage — each visitor gets their own demo dataset.
- For a real client system: add backend API + PostgreSQL, real auth (replace OTP 1234),
  ZATCA CSID, Mada/HyperPay/Stripe merchant accounts, WhatsApp Business API, backups.
- Do not present simulated ZATCA/payments as certified or live.

## Option D — Vercel
Static deployment, no build command, output = project root.
- Dashboard: vercel.com/new → import the Git repo or drag-and-drop this folder.
- CLI: `vercel deploy --prod` from this folder (requires Vercel login/token).
- `vercel.json` is included (clean URLs, security + image cache headers).
- Note: data is per-browser LocalStorage; this deploys the frontend prototype only.
