import snapshot from '../data/articles-snapshot.json';

export interface Article {
	id: number;
	title: string;
	description: string;
	url: string;
	cover: string | null;
	publishedAt: string | null;
	readingTime: number;
	reactions: number;
	tags: string[];
}

const USERNAME = 'maurerkrisztian';
// In homepage order. The full archive lives on DEV.
const featured = [
	{ id: 1245921, topic: 'TypeScript', title: 'How my dependency injection container resolves types' },
	{ id: 1453314, topic: 'AI tooling', title: 'A GitHub Action that finds related issues and suggests labels' },
	{ id: 1533349, topic: 'HTML Canvas', title: 'How the first Perfboard Designer turned clicks into wires' },
];

let cache: Promise<Article[]> | undefined;

async function load(): Promise<Article[]> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 10_000);
	try {
		const response = await fetch(`https://dev.to/api/articles?username=${USERNAME}&per_page=100`, {
			signal: controller.signal,
		});
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const data = await response.json();
		if (!Array.isArray(data) || data.length === 0) throw new Error('no articles in the response');

		const articles: Article[] = data.map((post) => ({
			id: post.id,
			title: post.title,
			description: post.description ?? '',
			url: post.url,
			cover: post.cover_image || post.social_image || null,
			publishedAt: post.published_at ?? null,
			readingTime: post.reading_time_minutes ?? 0,
			reactions: post.positive_reactions_count ?? post.public_reactions_count ?? 0,
			tags: post.tag_list ?? [],
		}));

		return articles;
	} catch (error) {
		// The site must still build when DEV is unreachable: fall back to the saved snapshot.
		console.warn(
			`[devto] Could not load articles (${error instanceof Error ? error.message : error}); using the saved snapshot.`
		);
		return snapshot;
	} finally {
		clearTimeout(timeout);
	}
}

export function getArticles(): Promise<Article[]> {
	cache ??= load();
	return cache;
}

export async function getHomeArticles() {
	const articles = await getArticles();
	return featured.flatMap(({ id, topic, title }) => {
		const article = articles.find((item) => item.id === id);
		return article ? [{ topic, title, url: article.url, readingTime: article.readingTime }] : [];
	});
}

export function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const DEVTO_PROFILE = `https://dev.to/${USERNAME}`;
