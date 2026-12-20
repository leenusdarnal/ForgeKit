import { loadArticles } from '../../lib/server/content';
import { buildLlmsTxt } from '../../lib/server/discovery';

export const prerender = true;

export async function GET() {
  const articles = await loadArticles();
  return new Response(buildLlmsTxt(articles), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
