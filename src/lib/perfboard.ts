import { deflateRawSync } from 'node:zlib';
import stereoAmplifier from '../data/perfboard-examples/stereo-amplifier.json';
import stripboardBlinker from '../data/perfboard-examples/stripboard-555-blinker.json';

export const PERFBOARD_URL = 'https://perfboarddesigner.com/';
export const PERFBOARD_APP_URL = 'https://perfboarddesigner.com/app/';
export const PERFBOARD_REPO_URL = 'https://github.com/MaurerKrisztian/perfboard-designer';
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

export const exampleBoards = [
	{
		name: 'Stereo TDA2030A amplifier',
		description: 'Two TDA2030A power amps, RCA inputs, a dual volume pot and a fused DC input on a 62 × 27 perfboard.',
		image: '/assets/project/perfboard-designer/hero-amp-3d.webp',
		href: shareLink(stereoAmplifier, 'Stereo TDA2030A amplifier'),
	},
	{
		name: '555 LED blinker on stripboard',
		description: 'The classic NE555 astable, laid out on stripboard with the strips cut under the chip.',
		image: '/assets/project/perfboard-designer/stripboard-copper-side.webp',
		href: shareLink(stripboardBlinker, '555 LED blinker (stripboard)'),
	},
];
