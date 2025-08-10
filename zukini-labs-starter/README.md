# Zukini Labs — Hub (Starter)

A lightweight hub for **zukinilabs.com** that lists all Zukini brands from `brands.json`, includes light/dark theme, and a contact form placeholder.

## Local dev
```bash
python3 -m http.server 5174
# open http://localhost:5174
```

## Deploy
Use Netlify or Vercel (no build step). Publish directory is the project root `/`.

## Customize
- Edit `brands.json` to add/remove brands.
- Replace `/assets/logo.svg` with your final logo.
- Wire `/contact` to a real inbox later via Netlify Forms or a serverless function.
