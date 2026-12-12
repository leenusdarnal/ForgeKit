import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { buildSearchIndex, loadArticles } from '../../lib/server/content';

export const prerender = true;

export const GET: RequestHandler = async () => {
  const articles = await loadArticles();
  return json(buildSearchIndex(articles));
};
