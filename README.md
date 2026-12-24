# SDLT Solutions Website

Static React marketing site for [SDLT Solutions](https://sdltsolutions.com). The public site currently presents services only: AI & Data, Forward Deployed Engineering, and Cloud.

## Branch model

- `dev`: application source
- `main`: production build served by GitHub Pages

Pushing to `dev` runs `.github/workflows/deploy.yml`, builds the Vite app, and publishes `dist/` to `main`.

## Local development

```bash
cp .env.example .env
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages and domain

1. In the repository settings, set Pages to deploy from branch `main` and folder `/`.
2. Keep `public/CNAME` set to `sdltsolutions.com`.
3. At the domain registrar:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` `CNAME`: `moasakthi.github.io`
4. Enable Enforce HTTPS after DNS resolves.

Deep links use `public/404.html` plus a restore script in `index.html`, because GitHub Pages cannot rewrite SPA routes.

## Contact placeholders

Update `.env` / `.env.example`:

- `VITE_CONTACT_EMAIL`
- `VITE_PHONE`
- `VITE_WHATSAPP`
