export const site = {
	name: 'Maurer Krisztián',
	role: 'Full-Stack Software Engineer',
	location: 'Hungary',
	email: 'maurerkrisztian@gmail.com',
	phone: '+36 30 663 2363',
	phoneHref: 'tel:+36306632363',
	cv: '/assets/cv.pdf',
	url: 'https://maurerkrisztian.com',
	description:
		'Full-stack software engineer in Hungary with three years of remote experience. I build Node.js and NestJS services, AI assistants and tools for testing 100+ apps.',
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
	{ href: '/project/perfboard-designer/', label: 'Perfboard Designer' },
	{ href: '/#open-source', label: 'Projects' },
	{ href: '/#experience', label: 'Experience' },
	{ href: '/#blog', label: 'Writing' },
	{ href: '/contact', label: 'Contact' },
];
