export interface ProjectLink {
	label: string;
	href: string;
	icon?: string;
}

export interface Project {
	title: string;
	summary: string;
	/** A one-line version for the compact cards on the home page. */
	short?: string;
	category: string;
	icon: string;
	tags: string[];
	/** Where the card's title goes: a write-up on this site, or the main external link. */
	href: string;
	links: ProjectLink[];
	/** Shown in the "Selected projects" section of the home page. */
	selected?: boolean;
}

const gh = (repo: string) => `https://github.com/MaurerKrisztian/${repo}`;

export const projects: Project[] = [
	{
		title: 'Perfboard Designer',
		summary:
			'An open-source browser editor for perfboard and stripboard circuits, with a 3D preview and an MCP server so AI assistants can lay out boards.',
		category: 'Open source · Electronics',
		icon: 'cpu',
		tags: ['TypeScript', 'React', 'Canvas', 'three.js', 'MCP'],
		href: '/project/perfboard-designer',
		links: [
			{ label: 'Case study', href: '/project/perfboard-designer', icon: 'file' },
			{ label: 'Live app', href: 'https://perfboarddesigner.com/app/', icon: 'external' },
			{ label: 'Code', href: gh('perfboard-designer'), icon: 'github' },
		],
	},
	{
		title: 'Ollama Agent Studio',
		summary:
			'I built a coding agent harness for local models with a React UI and CLI. It keeps project memory, asks before running commands and verifies each benchmark task in a fresh Docker container.',
		short: 'A coding agent that runs entirely on local Ollama models, with file, search, web and terminal tools, approval gates and project memory.',
		category: 'Agent harness',
		icon: 'bot',
		tags: ['TypeScript', 'React', 'Node.js', 'Ollama', 'Docker'],
		href: gh('ollama-agent'),
		links: [{ label: 'Code', href: gh('ollama-agent'), icon: 'github' }],
		selected: true,
	},
	{
		title: 'Two-step LLM tool calling',
		summary:
			'I tested whether sending fewer tool definitions helps. Across eight cases with 11 tools, both approaches passed every case. Two-step used 42% fewer tokens but took 13% longer.',
		short: 'Sends full tool schemas only for the tools the model picks, cutting tokens by up to 92% on large tool registries in its benchmark.',
		category: 'LLM evaluation',
		icon: 'zap',
		tags: ['TypeScript', 'OpenAI API', 'Ollama', 'Benchmarks'],
		href: '/project/tool-calling/',
		links: [
			{ label: 'Results', href: '/project/tool-calling/', icon: 'file' },
			{ label: 'Code', href: gh('two-step-llm-tool-call'), icon: 'github' },
			{
				label: 'Article',
				href: 'https://dev.to/maurerkrisztian/make-the-openai-function-calling-work-better-and-cheaper-with-a-two-step-function-call-1p96',
				icon: 'file',
			},
		],
		selected: true,
	},
	{
		title: 'Framelumo',
		summary:
			'I built a browser toolkit for editing video, audio, images and PDFs. Files stay on the device. A Playwright test trims a clip, exports it and checks the actual MP4 video and audio tracks.',
		category: 'In-browser media',
		icon: 'video',
		tags: ['TypeScript', 'React', 'WebCodecs', 'Playwright'],
		href: 'https://framelumo.com/',
		links: [
			{ label: 'Live app', href: 'https://framelumo.com/', icon: 'external' },
			{ label: 'Code', href: gh('framelumo'), icon: 'github' },
			{ label: 'Test', href: gh('framelumo/blob/main/e2e/tests/video-editor.spec.ts'), icon: 'check' },
		],
		selected: true,
	},
	{
		title: 'AI Issue Improver',
		summary:
			'A GitHub Action that uses OpenAI GPT to summarise issues, find related ones, suggest labels and digest long comment threads. Built for the GitHub + DEV 2023 hackathon and published on the GitHub Marketplace.',
		category: 'AI · GitHub Action',
		icon: 'git',
		tags: ['GitHub Actions', 'OpenAI', 'TypeScript'],
		href: '/project/featured/1_issue-improver-AI',
		links: [
			{ label: 'Write-up', href: '/project/featured/1_issue-improver-AI', icon: 'file' },
			{ label: 'Code', href: gh('issue-improver-action'), icon: 'github' },
			{
				label: 'Marketplace',
				href: 'https://github.com/marketplace/actions/clarify-and-improve-issues-with-openai-gpt',
				icon: 'external',
			},
		],
	},
	{
		title: 'Image similarity search',
		summary:
			'Turns images into embeddings with the open CLIP model and finds visually similar ones through a Qdrant vector database, behind a small FastAPI service and web UI.',
		category: 'AI · Vector search',
		icon: 'image',
		tags: ['Python', 'CLIP', 'Qdrant', 'FastAPI'],
		href: gh('image-similarity-search-with-vector-db-example'),
		links: [{ label: 'Code', href: gh('image-similarity-search-with-vector-db-example'), icon: 'github' }],
	},
	{
		title: 'type-chef-di',
		summary:
			'A general-purpose dependency injection container for TypeScript, published on npm: automatic type resolution, decorator-based injection, singleton or new-instance scopes, and method wrappers.',
		category: 'Open-source library',
		icon: 'package',
		tags: ['TypeScript', 'Decorators', 'npm'],
		href: '/project/featured/2_ioc-container',
		links: [
			{ label: 'Write-up', href: '/project/featured/2_ioc-container', icon: 'file' },
			{ label: 'Code', href: 'https://github.com/OpenZer0/type-chef-di', icon: 'github' },
			{ label: 'npm', href: 'https://www.npmjs.com/package/type-chef-di', icon: 'external' },
		],
	},
	{
		title: 'YouTube downloader',
		summary:
			'A Node.js wrapper around the yt-dlp CLI that turns its output into events and streams download progress to a Vue front-end over Socket.IO in real time.',
		category: 'Full-stack app',
		icon: 'download',
		tags: ['Node.js', 'TypeScript', 'Socket.IO', 'Vue'],
		href: '/project/yt-downloader',
		links: [
			{ label: 'Write-up', href: '/project/yt-downloader', icon: 'file' },
			{ label: 'API code', href: gh('youtube-downloader-api'), icon: 'github' },
			{ label: 'UI code', href: gh('youtube-downloader-ui-vue'), icon: 'github' },
		],
	},
	{
		title: 'Neural network visualizer',
		summary:
			'An interactive React app that shows how a neuron weighs its inputs and applies an activation function, with sliders to experiment in real time.',
		category: 'Machine learning · Education',
		icon: 'activity',
		tags: ['React', 'TypeScript', 'Machine learning'],
		href: 'https://maurerkrisztian.github.io/ml-visualizer/',
		links: [
			{ label: 'Live demo', href: 'https://maurerkrisztian.github.io/ml-visualizer/', icon: 'external' },
			{ label: 'Code', href: gh('ml-visualizer'), icon: 'github' },
		],
	},
	{
		title: 'VRChat text-to-speech & AI bot',
		summary:
			'A Python app that speaks typed text through a virtual microphone in VRChat (OpenAI or ElevenLabs voices), shows it in the chatbox over OSC with a typing effect, and can hold a voice chat with an AI bot.',
		category: 'AI · Voice',
		icon: 'mic',
		tags: ['Python', 'OSC', 'OpenAI', 'ElevenLabs'],
		href: gh('vrc-tts-osc'),
		links: [{ label: 'Code', href: gh('vrc-tts-osc'), icon: 'github' }],
	},
	{
		title: 'Canvas shapes background',
		summary:
			'A configurable animated background of bouncing shapes on HTML Canvas, embeddable with one script tag, plus a live configurator that exports your settings.',
		category: 'Front-end · Animation',
		icon: 'layers',
		tags: ['TypeScript', 'HTML Canvas', 'Animation'],
		href: '/project/featured/canvas-background',
		links: [
			{ label: 'Write-up', href: '/project/featured/canvas-background', icon: 'file' },
			{ label: 'Demo', href: 'https://canvas-shapes-background.netlify.app/', icon: 'external' },
			{ label: 'Code', href: gh('CanvasShapesBackground'), icon: 'github' },
		],
	},
	{
		title: 'Real-time chat',
		summary: 'A real-time chat with rooms, built on Express and Socket.IO.',
		category: 'Full-stack app',
		icon: 'message',
		tags: ['Node.js', 'Express', 'Socket.IO', 'TypeScript'],
		href: '/project/featured/chat',
		links: [
			{ label: 'Write-up', href: '/project/featured/chat', icon: 'file' },
			{ label: 'Code', href: gh('SimpleChatApi'), icon: 'github' },
		],
	},
];

export const selectedProjects = projects.filter((project) => project.selected);
