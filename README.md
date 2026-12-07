# Christadelphian Bible Mission Sierra Leone: Website + Dashboard

## Folder layout

```
server.js            Express server (website, dashboard, API)
lib/auth.js          Dashboard login (password + signed session token)
routes/photos.js     Gallery API: list, upload, caption, delete
routes/payment.js    Orange Money payments (optional, same logic as before)
public/              Everything the browser loads
  index.html           The website
  dashboard.html       Admin photo dashboard  ->  /dashboard
  css/ js/ assets/     Styles, scripts, logo (the logo is now a real file)
data/photos.json     Gallery list (created automatically)
uploads/             Uploaded photos (created automatically)
.env                 Your private settings (copy from .env.example)
```

## How the dashboard and website connect

1. Log in at `/dashboard` with `ADMIN_PASSWORD`.
2. Photos are shrunk in the browser, sent to the server, saved in `uploads/` and listed in `data/photos.json`.
3. The website gallery loads `/api/photos`, so new photos appear for every visitor immediately. No exporting or editing HTML.

## Run it

```bash
npm install
copy .env.example .env      # Windows   (Mac/Linux: cp .env.example .env)
# edit .env: set ADMIN_PASSWORD and SESSION_SECRET
npm start
```

- Website:   http://localhost:3000
- Dashboard: http://localhost:3000/dashboard

Open the site through the server, not by double-clicking index.html, or the gallery cannot load photos.

## Putting it online

- Use a host that runs Node.js and keeps files between restarts (a VPS, or Render/Railway with a persistent disk). Hosts that wipe the disk will lose uploaded photos.
- Set NODE_ENV=production, a strong ADMIN_PASSWORD and a random SESSION_SECRET. In production the server refuses to start without a password.
- Use HTTPS, because the login password is sent to the server.
- Back up `data/` and `uploads/` regularly.

## Free hosting with cloud photo storage (recommended)

Photos are kept in Cloudinary (free plan), so they survive restarts on free hosts like Render.

1. Sign up at cloudinary.com. On the dashboard open "API Keys" and note the Cloud name, API Key and API Secret.
2. Put the `cbm` folder on GitHub (the `.gitignore` already keeps `.env` out).
3. On render.com create a Web Service from the repo: build command `npm install`, start command `npm start`.
4. Under Environment add: `NODE_ENV=production`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
5. Open the site's `/dashboard`, log in and upload photos.

If the three `CLOUDINARY_*` values are empty the site stores photos on the local disk instead (fine on your own computer, but lost on free hosts). Note: the free Render service sleeps after ~15 minutes idle, so the first visit can be slow.

## Still to fill in on the website

index.html still has placeholders: meeting times, location, phone/WhatsApp and email (search for `[`).

## Orange Money (optional)

Kept in `routes/payment.js` at `/api/payment/*`. The payment pages (payment.html, payment-success.html, payment-cancel.html) were not in your upload and the site does not link to payments, so their page routes were removed. `/api/payment/status/:reference` now needs the admin login because it holds phone numbers. Before real use: verify webhook signatures and replace the in-memory Map with a database.
