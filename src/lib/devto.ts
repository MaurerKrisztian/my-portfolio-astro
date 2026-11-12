import snapshot from '../data/articles-snapshot.json';

export interface Article {
	id: number | string;
	title: string;
	description: string;
	url: string;
	cover: string | null;
	/** Unknown for posts from the offline snapshot. */
	publishedAt: string | null;
	readingTime: number;
	reactions: number;
	tags: string[];
}

const USERNAME = 'maurerkrisztian';
/** Shown first: the article pinned on the DEV profile. */
const PINNED_ID = 1178705;

let cache: Promise<Article[]> | undefined;

/**
 * Posts as they were on the blog in July 2023, used only when the DEV API can't be reached at build
 * time, so the blog never renders empty. The snapshot lists the pinned post first.
 */
function fromSnapshot(): Article[] {
	return snapshot.map((post) => ({
		id: post.url,
		title: post.title,
		description: post.description,
		url: post.url,
		cover: post.cover,
		publishedAt: null,
		readingTime: 0,
		reactions: post.reactions,
		tags: [],
	}));
}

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
			url: post.canonical_url || post.url,
			cover: post.cover_image || post.social_image || null,
			publishedAt: post.published_at ?? null,
			readingTime: post.reading_time_minutes ?? 0,
			reactions: post.positive_reactions_count ?? post.public_reactions_count ?? 0,
			tags: post.tag_list ?? [],
		}));

		const pinned = articles.filter((article) => article.id === PINNED_ID);
		return [...pinned, ...articles.filter((article) => article.id !== PINNED_ID)];
	} catch (error) {
		// The site must still build when DEV is unreachable: fall back to the saved snapshot.
		console.warn(
			`[devto] Could not load articles (${error instanceof Error ? error.message : error}); using the saved snapshot.`
		);
		return fromSnapshot();
	} finally {
		clearTimeout(timeout);
	}
}

export function getArticles(): Promise<Article[]> {
	cache ??= load();
	return cache;
}

/** Always shown on the home page, after the pinned post and the newest one. */
const HOME_FEATURED_SLUG = 'what-happens-when-you-reach-the-max-score-in-chrome-dino-game-53kl';

/** The home page's three posts: the pinned one, the newest other post, and the featured one. */
export async function getHomeArticles(): Promise<Article[]> {
	const articles = await getArticles();
	const isFeatured = (article: Article) => article.url.endsWith(`/${HOME_FEATURED_SLUG}`);
	const [pinned, ...rest] = articles;
	const featured = rest.find(isFeatured);
	const others = rest.filter((article) => !isFeatured(article));
	return [pinned, ...others.slice(0, featured ? 1 : 2), featured].filter(
		(article): article is Article => article !== undefined
	);
}

export function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const DEVTO_PROFILE = `https://dev.to/${USERNAME}`;
