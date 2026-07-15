# Security Fixes Applied

All security issues from the audit have been addressed. This reflects the final
merged state (the parallel `security-hardening` branch and master were unified;
the stronger implementation of each fix was kept).

---

## ✅ Completed Fixes

### 1. Contact Form Security (HIGH)
- ✅ `/api/contact` route with server-side EmailJS handling (private key never ships to the browser)
- ✅ Zod validation with field length caps (name ≤ 100, email ≤ 200, message ≤ 5000)
- ✅ IP-based rate limiting (5 requests / 10 minutes)
- ✅ Honeypot field checked client- and server-side — bots get a fake success and no email is sent
- ✅ `contact.tsx` posts to the API route; `@emailjs/browser` and `@emailjs/nodejs` removed

### 2. Next.js CVEs (HIGH)
- ✅ Upgraded from Next.js 16.0.7 → 16.2.10
- ✅ Fixes all published advisories including CSRF, XSS, cache poisoning, and DoS vulnerabilities

### 3. Security Headers (MEDIUM)
- ✅ `Content-Security-Policy` (default-src 'self'; connect-src 'self'; frame-ancestors 'none'; …)
- ✅ `X-Content-Type-Options: nosniff`
- ✅ `X-Frame-Options: DENY`
- ✅ `Referrer-Policy: strict-origin-when-cross-origin`
- ✅ `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### 4. Dependencies (MEDIUM)
- ✅ `npm audit fix` applied; remaining advisories are dev-only tooling plus one
  moderate postcss advisory vendored inside Next itself (build-time only, accepted)

### 5. Housekeeping (LOW)
- ✅ Deleted `extract-pdf.cjs`, `extract-pdf.js`, `create-pr.ps1`, stray resume text files
- ✅ `.gitattributes` added to stop CRLF/LF churn on Windows checkouts
- ✅ Resume PDF route caches the file in memory and serves `Cache-Control: public, max-age=3600`

---

## Environment Variables (Vercel + `.env.local`)

Server-side only — no `NEXT_PUBLIC_` prefix:

- `EMAILJS_PUBLIC_KEY`
- `EMAILJS_SERVICE_ID`
- `EMAILJS_TEMPLATE_ID`
- `EMAILJS_PRIVATE_KEY` (from EmailJS dashboard → Account → General → API Keys)

EmailJS dashboard requirements (Account → Security): "Allow EmailJS API for
non-browser applications" and "Use Private Key" must both be enabled.

---

## Verification

- `npm run build`, `npm test`, and `npm run lint` pass
- `/api/contact` exercised live: honeypot → fake 200, invalid input → 400,
  burst → 429, EmailJS failure → 502 with details in server logs
- Headers verified with curl against a production build
- After deploy: submit the live form once and check
  https://securityheaders.com/ against the production URL
