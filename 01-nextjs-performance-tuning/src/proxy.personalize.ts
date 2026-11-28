// Excerpt for src/proxy.ts
const personalize = new PersonalizeProxy({
  sites,
  ...scConfig.api.edge,
  ...scConfig.personalize,
  // Example: skip personalization for a section with no personalized variants
  skip: (req) => req.nextUrl.pathname.startsWith('/blog'),
});
