import { buildSitecoreDictionaryCacheTag, DictionaryPhrases } from '@sitecore-content-sdk/nextjs';
import { cacheLife, cacheTag } from 'next/cache';
import client from 'src/lib/sitecore-client';
type GetSitecoreDictionaryParams = {
  site: string;
  locale: string;
};
export async function getSitecoreDictionary(params: GetSitecoreDictionaryParams): Promise<DictionaryPhrases> {
  'use cache';
  cacheLife('default');
  const { site, locale } = params;
  cacheTag(buildSitecoreDictionaryCacheTag({ site, locale }));
  return client.getDictionary({ site, locale });
}
