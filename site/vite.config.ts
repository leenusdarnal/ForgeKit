import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

const isDev = process.argv.some((argument) => argument === 'dev');
const configuredBase = process.env.BASE_PATH?.replace(/^\/+|\/+$/g, '');
type BasePath = '' | `/${string}`;
const base = (isDev || !configuredBase ? '' : '/' + configuredBase) as BasePath;

export default defineConfig({
  base: base ? base + '/' : '/',
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter({ fallback: '404.html' }),
      paths: { base }
    })
  ],
  test: { include: ['src/**/*.test.ts'], environment: 'node' }
});
