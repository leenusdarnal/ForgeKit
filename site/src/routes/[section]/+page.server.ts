import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { getSectionRouteEntries, loadArticles, toArticleSummary } from '../../lib/server/content';

export const prerender = true;
export const entries: EntryGenerator = () => getSectionRouteEntries();

export const load: PageServerLoad = async ({ params }) => {
  const articles = (await loadArticles())
    .filter((article) => article.section === params.section)
    .map(toArticleSummary);
  if (articles.length === 0) error(404, 'Section not found');
  return { section: params.section, articles };
};
