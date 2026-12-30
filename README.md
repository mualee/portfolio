# Mua Lee portfolio

Next.js (App Router) portfolio in English and Lao, with a three.js anaglyph scene.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
pnpm lint && pnpm typecheck
```

## Where things are

| What | Where |
| --- | --- |
| Text in both languages | `messages/en.json`, `messages/lo.json` |
| Site facts used by SEO (contact, employer, keywords, last update) | `src/seo/site.ts` |
| Page metadata and hreflang | `src/seo/metadata.ts` |
| Structured data | `src/seo/JsonLd.tsx` |
| Answers and facts for search and AI engines | `src/seo/content.ts`, `src/seo/llms.ts` |
| Hero particles (snow in December and January) | `src/components/Particles.tsx` |
| Sitemap, robots, manifest, llms.txt, social image | `src/app/` |
| Pages | `src/app/[locale]/` |
| Skills and photos | `src/constants/` |

English is served at `/`, Lao at `/lo`. To add a language, add it to `src/i18n/routing.ts`,
create its file in `messages/`, and add its Open Graph code in `src/seo/metadata.ts`.

To add a public page, add it to `pages` in `src/seo/site.ts` so it reaches the sitemap and llms.txt.

`NEXT_PUBLIC_SITE_URL` overrides the default `https://jarnmua.com`, set in `src/seo/site.ts`.

`/login`, `/dashboard` and `/posts` are a front-end demo without real authentication.

Particle textures in `public/textures/sprites` come from three.js (MIT).
