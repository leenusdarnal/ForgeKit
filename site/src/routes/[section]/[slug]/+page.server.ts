import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { getArticleRouteEntries, loadArticle, loadArticles, toArticlePage, toArticleSummary } from '../../../lib/server/content';

export const prerender = true;
export const entries: EntryGenerator = () => getArticleRouteEntries();

export const load: PageServerLoad = async ({ params }) => {
  const article = await loadArticle(params.section, params.slug);
  if (!article) error(404, 'Article not found');

  const articles = await loadArticles();
  const summaries = articles.map(toArticleSummary);
  const relatedArticles = article.related
    .map((route) => summaries.find((item) => item.section + '/' + item.slug === route))
    .filter((item) => item !== undefined);
  const sectionArticles = summaries.filter((item) => item.section === article.section);
  const currentIndex = sectionArticles.findIndex((item) => item.slug === article.slug);
  const previousArticle = currentIndex > 0 ? sectionArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex >= 0 && currentIndex < sectionArticles.length - 1
    ? sectionArticles[currentIndex + 1]
    : null;

  return { article: toArticlePage(article), relatedArticles, previousArticle, nextArticle };
};
