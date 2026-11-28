# Moving from JSS to the Content SDK: What Changes and What Breaks

Companion code for the Inside Sitecore post **[Moving from JSS to the Content SDK: What Changes and What Breaks](https://insidesitecore.wordpress.com/2026/10/19/moving-from-jss-to-the-content-sdk-what-changes-and-what-breaks/)** (October 19, 2026).

What the Content SDK starter generates and the code that replaces the JSS equivalents: providers, placeholders, App Router data fetching and build scripts.

## Files

- `create-app.sh`: scaffold the Content SDK App Router starter
- `starter-structure.txt`: what the starter generates
- `package.dependencies.jsonc`, `package.scripts.jsonc`: dependencies and build scripts
- `sitecore.config.redirects.ts`, `sitecore.config.api-edge.ts`: config excerpts
- `.env.remote.example`: environment variables for a SitecoreAI (Edge) connection
- `src/Providers.tsx`: the client `SitecoreProvider`
- `src/Layout.placeholder.tsx`: `AppPlaceholder` replacing JSS placeholders
- `src/page.data-fetching.ts`: replacing `getStaticProps` and `getStaticPaths`

> These are the snippets used in the post, organised by where they live in a project. Excerpts (marked in the first line of the file) are meant to be merged into your existing files rather than run on their own. Read the post for the full context.
