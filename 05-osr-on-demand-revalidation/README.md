# SitecoreAI OSR: Keeping Next.js Content in Sync with Sitecore

Companion code for the Inside Sitecore post **[SitecoreAI OSR: Keeping Next.js Content in Sync with Sitecore](https://insidesitecore.wordpress.com/2026/09/14/sitecoreai-osr-keeping-next-js-content-in-sync-with-sitecore/)** (September 14, 2026).

On-Demand Static Revalidation: cache-tagged page and dictionary reads, a `/api/revalidate` route and the Experience Edge webhook that calls it.

## Files

- `next.config.ts`: enable Cache Components
- `src/lib/cache/get-sitecore-page.ts`: cached page reads with Sitecore cache tags
- `src/lib/cache/get-sitecore-dictionary.ts`: cached dictionary reads
- `src/app/api/revalidate/route.ts`: the revalidation route handler
- `edge-webhook.http`: register the Experience Edge webhook (`OnUpdate`)
- `sample-onupdate-payload.json`: the payload Edge sends

> These are the snippets used in the post, organised by where they live in a project. Excerpts (marked in the first line of the file) are meant to be merged into your existing files rather than run on their own. Read the post for the full context.
