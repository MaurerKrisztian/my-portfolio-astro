export interface Job {
	id: 'metrix' | 'exitgame';
	company: string;
	url?: string;
	urlLabel?: string;
	role: string;
	period: string;
	summary: string;
	highlights: string[];
	code?: string;
	videos?: { src: string; label: string }[];
}

export const jobs: Job[] = [
	{
		id: 'metrix',
		company: 'Metrix Hungary Kft.',
		url: 'https://www.metrix.co.hu/',
		urlLabel: 'metrix.co.hu',
		role: 'Full-stack developer',
		period: 'Jul 2020 – Present',
		summary:
			'My first professional programming role: production software end to end, from APIs and microservices to Angular front-ends, 3D in the browser and, more recently, AI agents and agentic workflows.',
		highlights: [
			"Build the company's AI agent on top of a local model and Claude, and create agentic workflows.",
			'Develop Node.js APIs and microservices in TypeScript (Express, NestJS) on MongoDB, with Redis job queues and Docker.',
			'Create an in-house testing framework.',
			"Work on the company's main product, a WebGL/three.js 3D ring configurator, and its geometry model tester.",
			'Build shared internal services for authentication, file uploads and reservations with video calls.',
			'Build Angular front-ends and internal tools, including a CMS, an info center and a bug-report Chrome extension.',
		],
	},
	{
		id: 'exitgame',
		company: 'a local escape room',
		role: 'IoT developer (Arduino & Raspberry Pi)',
		period: '2020',
		summary:
			'While studying computer engineering at the University of Szeged (SZTE TTIK), I built interactive puzzles for a local escape room with Arduino and Raspberry Pi: NFC card readers that turn servo locks, magnet puzzles, and a door that only unlocks when an apple sits in exactly the right position.',
		highlights: [],
		code: 'https://github.com/MaurerKrisztian/NFC_Servo',
	},
];
