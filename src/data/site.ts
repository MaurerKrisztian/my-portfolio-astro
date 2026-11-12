export const site = {
	name: 'Maurer Krisztián',
	role: 'Full-stack developer',
	location: 'Hungary',
	email: 'maurerkrisztian@gmail.com',
	phone: '+36 30 663 2363',
	phoneHref: 'tel:+36306632363',
	cv: '/assets/cv.pdf',
	url: 'https://maurerkrisztian.com',
	description:
		'Maurer Krisztián is a full-stack TypeScript developer from Hungary who builds web applications (Node.js and NestJS APIs, Angular and React front-ends) and AI agents with tool calling, MCP servers and open-source models.',
};

export const socials = [
	{ name: 'GitHub', href: 'https://github.com/MaurerKrisztian', icon: 'github' },
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/kriszti%C3%A1n-maurer-7681a6192/',
		icon: 'linkedin',
	},
	{ name: 'DEV.to', href: 'https://dev.to/maurerkrisztian', icon: 'devto' },
] as const;

export const navLinks = [
	{ href: '/#projects', label: 'Projects' },
	{ href: '/#experience', label: 'Experience' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/contact', label: 'Contact' },
];
