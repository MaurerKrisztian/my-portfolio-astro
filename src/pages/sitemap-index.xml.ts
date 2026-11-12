import { SITE, xml } from '../lib/sitemap';

export async function get() {
	return {
		body: xml(
			`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${SITE}/sitemap-0.xml</loc></sitemap></sitemapindex>`
		),
	};
}
