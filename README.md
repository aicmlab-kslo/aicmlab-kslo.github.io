# AICMLAB — AI Coding Makers Lab Official Website

Official website for **AI Coding Makers Lab (AI 編程創科學會 / AICMLAB)** at **HKMA K. S. Lo College (香港管理專業協會羅桂祥中學)**.

- **Live Website:** https://aicmlab-kslo.github.io/
- **Slogan:** Code your Vibe, Make your Product.
- **Email:** aicmlab@apps.hkmakslo.edu.hk
- **Instagram:** [@KSLO_AICMLAB](https://www.instagram.com/kslo_aicmlab/)

## Updating Projects & Content

All bilingual (`zh` / `en`) copy, milestones, and project entries live in [`client/src/data/content.ts`](client/src/data/content.ts).

## Local Development & Build

```bash
pnpm install
pnpm dev:static
pnpm build:static
```

The production static build outputs to `dist/public` and is published via the `gh-pages` branch on GitHub Pages.
