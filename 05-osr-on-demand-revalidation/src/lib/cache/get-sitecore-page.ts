import { collectSitecorePageCacheTags, Page } from '@sitecore-content-sdk/nextjs';
import { cacheLife, cacheTag } from 'next/cache';
import client from 'src/lib/sitecore-client';
type GetSitecorePageParams = {
  site: string;
  locale: string;
  path: string[]; // from the [[...path]] route segment
};
export async function getSitecorePage(params: GetSitecorePageParams): Promise<Page | null> {
  'use cache';
  const { site, locale, path } = params;
  const page = await client.getPage(path, { site, locale });
  cacheLife('default');
  const tags = collectSitecorePageCacheTags({
    site,
    locale,
    path: client.parsePath(path),
    route: page?.layout?.sitecore?.route,
  });
  for (const tag of tags) {
    cacheTag(tag);
  }
  return page;
}
