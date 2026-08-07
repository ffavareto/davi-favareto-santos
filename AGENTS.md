# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
npm run start    # Start production server
```

No test suite is configured.

## Architecture

Single-page marketing site (Next.js 14, TypeScript) for a free-range egg producer ("Ovos do Davi"). The entire site lives in `app/page.tsx`, which composes six section components in order: `Header → Hero → Diferenciais → Produtos → CTA → Footer`.

**WhatsApp conversion flow**: All CTAs route through `app/hooks/usePedirNoZap.ts`, which opens `wa.me/5511956506867` with a pre-filled message. The phone number is hardcoded in that hook. Components that trigger WhatsApp must be Client Components (`'use client'`).

**Styling**: Plain CSS only (`app/globals.css`) with CSS custom properties defined in `:root`. No CSS modules, no Tailwind. Design tokens: `--cor-primaria` (green), `--cor-secundaria` (yellow), `--cor-fundo` (off-white). Button variants are `.btn-primario` and `.btn-secundario`.

**Images**: Hosted on GitHub (`github.com/ffavareto/images`). Allowed via `remotePatterns` in `next.config.js` alongside `placehold.co` for placeholders.

**Metadata/SEO**: Configured in `app/layout.tsx` using Next.js `Metadata` API with OpenGraph and Twitter card fields. The canonical URL and `siteName` still contain placeholder values (`TODO` comment in `layout.tsx`) that should be updated before going live.

## Key placeholder values to update before launch

- `app/layout.tsx`: `siteName: 'Ovos do [Nome]'` and canonical URL
- `app/components/Header.tsx`: `"Ovos do [Nome]"` in the logo div
