import { SITE, sitemapRoutes, xml } from '../lib/sitemap';

export async function get() {
	const urls = sitemapRoutes()
		.map((route) => `<url><loc>${SITE}${route}</loc></url>`)
		.join('');
	return {
		body: xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`),
	};
}
