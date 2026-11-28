// Excerpt for src/app/[site]/[locale]/[[...path]]/page.tsx
// Replaces getStaticProps / getStaticPaths
const draft = await draftMode();

let page;
if (draft.isEnabled) {
  const headers = await nextHeaders();
  const previewData = client.getPreviewData(headers);

  if (isDesignLibraryPreviewData(previewData)) {
    page = await client.getDesignLibraryData(previewData);
  } else {
    page = await client.getPreview(previewData);
  }
} else {
  page = await client.getPage(path ?? [], { site, locale });
}

if (!page) {
  notFound();
}
