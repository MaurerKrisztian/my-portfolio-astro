import { deflateRawSync } from 'node:zlib';
import arduinoGadget from '../data/perfboard-examples/arduino-desk-gadget.json';
import stripboardBlinker from '../data/perfboard-examples/stripboard-555-blinker.json';

export const PERFBOARD_URL = 'https://perfboarddesigner.com/';
export const PERFBOARD_APP_URL = 'https://perfboarddesigner.com/app/';
export const PERFBOARD_REPO_URL = 'https://github.com/MaurerKrisztian/perfboard-designer';
export const PERFBOARD_CONTRIBUTORS_URL = 'https://perfboarddesigner.com/contributors/';
export const PERFBOARD_MCP_URL = 'https://perfboarddesigner.com/mcp-server/';
export const PERFBOARD_GUIDE_URL = 'https://perfboarddesigner.com/guide/';

/**
 * A Perfboard Designer share link: the whole project travels in the URL fragment as raw
 * DEFLATE + base64url (see docs/share-links.md in the perfboard-designer repo), so the
 * link opens the board without any server. Generated at build time.
 */
export function shareLink(project: unknown, name?: string): string {
	const z = deflateRawSync(Buffer.from(JSON.stringify(project)), { level: 9 }).toString('base64url');
	const nameParam = name ? `name=${encodeURIComponent(name)}&` : '';
	return `${PERFBOARD_APP_URL}#${nameParam}z=${z}`;
}

export const mediaBase = '/assets/project/perfboard-designer';

// Both views come from one paused simulation of the included Arduino sketch.
export const deskGadget = {
	href: shareLink(arduinoGadget, 'Arduino desk gadget'),
	layout: {
		src: `${mediaBase}/hero-board.webp`, width: 1197, height: 752,
		alt: 'Arduino Nano wiring in the simulator with an OLED face, a servo and five RGB LEDs',
	},
	preview: {
		src: `${mediaBase}/hero-3d.webp`, width: 1200, height: 720,
		alt: '3D view of the Arduino Nano board with the OLED eyes looking left and five LEDs lit',
	},
};

export const stripboardDemoUrl = shareLink(stripboardBlinker, '555 LED blinker (stripboard)');

// These IDs match the editor's built-in examples. Each link opens a fresh copy.
export const exampleBoards = [
	{
		id: 'perfboard-555-blinker',
		name: '555 timer on perfboard',
		description: 'Watch the red LED blink about once a second, then compare the perfboard wiring with the schematic.',
	},
	{
		id: 'night-light',
		name: 'Night light',
		description: 'Lower the light level to 5 lux to switch on three LEDs. Turn RV1 to adjust the threshold.',
	},
	{
		id: 'music-box-full',
		name: 'Music box (full song)',
		description: 'Turn on sound to hear the opening line of Ode to Joy. Watch the LEDs follow all 15 notes.',
	},
].map((board) => ({
	...board,
	image: `${mediaBase}/examples/${board.id}.svg`,
	href: `${PERFBOARD_APP_URL}#example=${board.id}`,
}));

// Dated snapshot from the account dashboard and the public contributor credits.
// Count distinct authors of merged PRs, excluding the owner, bots and issue-only reporters.
export const usage = {
	date: '31 Dec 2026',
	accounts: '717',
	projects: '2,358',
	contributors: '5',
	communityPRs: '16',
};
