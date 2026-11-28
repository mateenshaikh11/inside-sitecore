// Excerpt for sitecore.config.ts
api: {
  edge: {
    contextId:
      process.env.SITECORE_EDGE_CONTEXT_ID ||
      process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID ||
      '',
    clientContextId: process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID,
    edgeUrl:
      process.env.NEXT_PUBLIC_SITECORE_EDGE_PLATFORM_HOSTNAME ||
      process.env.SITECORE_EDGE_PLATFORM_HOSTNAME,
  },
},
