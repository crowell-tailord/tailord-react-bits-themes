export interface ThemePalette {
	background: string;
	foreground: string;
	accent: string;
	surface: string;
}

export interface ThemeDefinition {
	slug: string;
	name: string;
	tagline: string;
	description: string;
	category: string;
	mode: 'dark' | 'light';
	palette: ThemePalette;
	fonts: string[];
	status: 'live' | 'wip';
}

export const THEMES: ThemeDefinition[] = [
	{
		slug: 'kinetik-audio',
		name: 'Kinetik Audio',
		tagline: 'Spatial Sound & Hardware Synthesizers',
		description:
			'Dark precision hardware & acoustic telemetry landing page featuring Three.js wave fields, modular product showcases, and studio reference specs.',
		category: 'Hardware / Audio',
		mode: 'dark',
		palette: {
			background: '#08090A',
			surface: '#111315',
			foreground: '#F4F5F6',
			accent: '#F59E0B',
		},
		fonts: ['Google Sans', 'Share Tech Mono'],
		status: 'live',
	},
];
