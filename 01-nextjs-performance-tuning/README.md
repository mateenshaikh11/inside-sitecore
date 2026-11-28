# Performance Tuning a SitecoreAI Next.js Site: Core Web Vitals, Data Fetching, GraphQL, and Images

Companion code for the Inside Sitecore post **[Performance Tuning a SitecoreAI Next.js Site: Core Web Vitals, Data Fetching, GraphQL, and Images](https://insidesitecore.wordpress.com/2026/11/14/performance-tuning-a-sitecoreai-next-js-site-core-web-vitals-data-fetching-graphql-and-images/)** (November 14, 2026).

Static generation, tag-based revalidation, a cheaper personalize proxy, cached GraphQL reads through `SitecoreClient`, build retries and image tuning for a SitecoreAI site on the Content SDK.

## Files

- `src/app/[site]/[locale]/[[...path]]/generate-static-params.ts`: `generateStaticParams` for the App Router starter
- `cache-tag-format.txt`: the route, item and dictionary cache tag formats
- `src/proxy.personalize.ts`: skipping personalization for sections without variants
- `src/components/RelatedArticles.tsx`: a server component that fetches through `SitecoreClient` and tags each item
- `sitecore.config.retries.ts`: retries to absorb 429s during builds
- `src/components/next-image-usage.tsx`: preloading the LCP image and lazy-loading the rest
- `next.config.images.ts`: `remotePatterns` for Sitecore media hosts
- `sitecore.config.rewrite-media.ts`: serving media from your own hostname

> These are the snippets used in the post, organised by where they live in a project. Excerpts (marked in the first line of the file) are meant to be merged into your existing files rather than run on their own. Read the post for the full context.
