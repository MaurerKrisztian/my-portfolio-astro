// A tiny sitemap generator. It replaces the @astrojs/sitemap integration, whose
// build hook silently does nothing with Astro 1.0.3 on current Node versions.
export const SITE = 'https://maurerkrisztian.com';

const EXCLUDED = new Set(['/404/', '/about/', '/blog/']);

export function sitemapRoutes(): string[] {
	const files = Object.keys(import.meta.glob('../pages/**/*.{astro,md}'));
	return files
		.map((file) =>
			file
				.replace(/^\.\.\/pages/, '')
				.replace(/\.(astro|md)$/, '')
				.replace(/\/index$/, '/')
		)
		.filter((route) => !route.includes('['))
		.map((route) => (route.endsWith('/') ? route : `${route}/`))
		.filter((route) => !EXCLUDED.has(route))
		.sort();
}

export function xml(body: string): string {
	return `<?xml version="1.0" encoding="UTF-8"?>${body}`;
}
