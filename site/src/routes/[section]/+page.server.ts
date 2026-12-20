import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { getSectionRouteEntries, loadArticles } from '../../lib/server/content';

export const prerender = true;
export const entries: EntryGenerator = () => getSectionRouteEntries();

export const load: PageServerLoad = async ({ params }) => {
  const articles = (await loadArticles()).filter((article) => article.section === params.section);
  if (articles.length === 0) error(404, 'Section not found');
  return { section: params.section, articles };
};
