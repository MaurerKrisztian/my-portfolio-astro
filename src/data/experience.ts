export interface Job {
	id: 'metrix';
	company: string;
	url?: string;
	urlLabel?: string;
	role: string;
	period: string;
	summary: string;
	highlights: string[];
	caseStudy?: { href: string; label: string };
}

export const jobs: Job[] = [
	{
		id: 'metrix',
		company: 'Metrix Hungary Kft.',
		role: 'Full-stack developer',
		period: 'Jul 2020 – Present',
		summary:
			'I started on-site at Metrix as a student intern and have worked remotely for the past three years. Today I research technical options, present proposals to management and build tools for a platform serving 100+ jewelers and factories.',
		highlights: [
			'Our 3D configurators had separate CMS projects with many of the same features. I proposed a monorepo and worked with the lead developer on configurable NestJS modules now shared across 100+ projects.',
			'I designed and built most of an internal AI assistant for developers and client-facing staff. I also built an evaluation harness to compare agents on real questions about our code and GitLab issues.',
			'I built a custom end-to-end test framework and pipelines for 100+ applications. Automated checks reduced manual testing and caught bugs before release.',
			'I reduced memory use by processing MongoDB results with cursors and tuned slow queries with indexes and aggregation pipelines.',
			'I onboarded junior developers, assigned tasks and reviewed their code.',
		],
		caseStudy: {
			href: '/project/internal-ai-assistant/',
			label: 'How the AI assistant works and how we evaluate it',
		},
	},
];
