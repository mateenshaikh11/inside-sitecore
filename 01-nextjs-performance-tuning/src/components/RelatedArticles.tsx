// src/components/RelatedArticles.tsx (server component, no 'use client')
import Link from 'next/link';
import { cacheLife, cacheTag } from 'next/cache';
import { buildSitecoreItemCacheTag } from '@sitecore-content-sdk/nextjs';
import client from 'src/lib/sitecore-client';
import { ComponentWithContextProps } from 'lib/component-props';
const RelatedArticlesQuery = /* GraphQL */ `
  query RelatedArticlesQuery($rootId: String!, $language: String!) {
    item(path: $rootId, language: $language) {
      id
      children(first: 6) {
        results {
          id
          url { path }
          title: field(name: "Title") { value }
        }
      }
    }
  }
`;
type RelatedArticlesResult = {
  item: {
    id: string;
    children: {
      results: { id: string; url: { path: string }; title: { value: string } }[];
    };
  } | null;
};
// Cached read, following src/lib/cache/. Tags the root and each child so a publish of any of them revalidates the list.
async function getRelatedArticles(rootId: string, language: string) {
  'use cache';
  cacheLife('default');
  const data = await client.getData<RelatedArticlesResult>(RelatedArticlesQuery, {
    rootId,
    language,
  });
  const articles = data.item?.children.results ?? [];
  if (data.item) {
    cacheTag(
      buildSitecoreItemCacheTag({ itemId: data.item.id, locale: language }),
      ...articles.map((a) => buildSitecoreItemCacheTag({ itemId: a.id, locale: language }))
    );
  }
  return articles;
}
const RelatedArticles = async ({ params, page }: ComponentWithContextProps) => {
  if (!params.RootItem) return null;
  const articles = await getRelatedArticles(params.RootItem, page.locale);
  return (
    <ul>
      {articles.map((a) => (
        <li key={a.id}>
          <Link href={a.url.path}>{a.title.value}</Link>
        </li>
      ))}
    </ul>
  );
};
export default RelatedArticles;
