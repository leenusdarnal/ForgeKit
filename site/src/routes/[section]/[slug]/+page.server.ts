import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { getArticleRouteEntries, loadArticle, loadArticles } from '../../../lib/server/content';

export const prerender = true;
export const entries: EntryGenerator = () => getArticleRouteEntries();

export const load: PageServerLoad = async ({ params }) => {
  const article = await loadArticle(params.section, params.slug);
  if (!article) error(404, 'Article not found');

  const articles = await loadArticles();
  const relatedArticles = article.related
    .map((route) => articles.find((item) => item.section + '/' + item.slug === route))
    .filter((item) => item !== undefined);

  return { article, relatedArticles };
};
