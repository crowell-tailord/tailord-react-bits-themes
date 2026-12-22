#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const rawSlug = process.argv[2];

if (!rawSlug) {
	console.error('Usage: npm run new-theme <theme-slug>');
	process.exit(1);
}

const slug = rawSlug.toLowerCase().trim();
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
	console.error(
		`Invalid slug "${rawSlug}". Use lowercase letters, numbers, and hyphens (e.g. "solaris-studio").`,
	);
	process.exit(1);
}

const rootDir = process.cwd();
const routeDir = path.join(rootDir, 'src', 'app', '(themes)', slug);
const themeDir = path.join(rootDir, 'src', 'themes', slug);
const registryPath = path.join(rootDir, 'src', 'themes', 'registry.ts');

if (fs.existsSync(routeDir) || fs.existsSync(themeDir)) {
	console.error(`Theme "${slug}" already exists.`);
	process.exit(1);
}

const titleName = slug
	.split('-')
	.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
	.join(' ');

const pascalName = slug
	.split('-')
	.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
	.join('');

fs.mkdirSync(routeDir, { recursive: true });
fs.mkdirSync(path.join(themeDir, 'components', 'blocks'), { recursive: true });
fs.writeFileSync(
	path.join(themeDir, 'components', 'blocks', '.gitkeep'),
	'',
	'utf8',
);

const layoutContent = `import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './theme.css';

const sans = Inter({
\tvariable: '--font-sans',
\tsubsets: ['latin'],
});

const mono = JetBrains_Mono({
\tvariable: '--font-mono',
\tsubsets: ['latin'],
});

export const metadata: Metadata = {
\ttitle: '${titleName} — Landing Theme',
\tdescription: 'One-page landing theme for ${titleName}.',
};

export default function ${pascalName}Layout({
\tchildren,
}: {
\tchildren: React.ReactNode;
}) {
\treturn (
\t\t<div
\t\t\tdata-theme='${slug}'
\t\t\tclassName={\`\${sans.variable} \${mono.variable} dark min-h-screen flex flex-col bg-neutral-950 text-neutral-50 font-sans\`}
\t\t>
\t\t\t{children}
\t\t</div>
\t);
}
`;

const pageContent = `export default function ${pascalName}Page() {
\treturn (
\t\t<main
\t\t\tstyle={{ '--rb-section-min-h': '0px' } as React.CSSProperties}
\t\t\tclassName='min-h-screen w-full bg-neutral-950 text-neutral-50 flex items-center justify-center px-6'
\t\t>
\t\t\t<div className='max-w-xl text-center space-y-4'>
\t\t\t\t<p className='text-xs font-mono uppercase tracking-widest text-neutral-400'>
\t\t\t\t\t/${slug}
\t\t\t\t</p>
\t\t\t\t<h1 className='text-4xl font-semibold tracking-tight'>
\t\t\t\t\t${titleName}
\t\t\t\t</h1>
\t\t\t\t<p className='text-sm text-neutral-400'>
\t\t\t\t\tAdd blocks to{' '}
\t\t\t\t\t<code className='font-mono text-neutral-200'>
\t\t\t\t\t\tsrc/themes/${slug}/components/blocks/
\t\t\t\t\t</code>{' '}
\t\t\t\t\tand compose them here.
\t\t\t\t</p>
\t\t\t</div>
\t\t</main>
\t);
}
`;

const themeCssContent = `@import 'tailwindcss';
@source "../../../themes/${slug}/components/blocks";
@source "../../../themes/${slug}/components/react-bits";
@source "../../../components/react-bits";
@import 'tw-animate-css';
@import 'shadcn/tailwind.css';

@custom-variant dark (&:is(.dark *));

@theme inline {
\t--color-background: var(--background);
\t--color-foreground: var(--foreground);
\t--color-primary: var(--primary);
\t--color-primary-foreground: var(--primary-foreground);
\t--color-secondary: var(--secondary);
\t--color-secondary-foreground: var(--secondary-foreground);
\t--color-muted: var(--muted);
\t--color-muted-foreground: var(--muted-foreground);
\t--color-accent: var(--accent);
\t--color-accent-foreground: var(--accent-foreground);
\t--color-destructive: var(--destructive);
\t--color-border: var(--border);
\t--color-input: var(--input);
\t--color-ring: var(--ring);
\t--color-card: var(--card);
\t--color-card-foreground: var(--card-foreground);
\t--color-popover: var(--popover);
\t--color-popover-foreground: var(--popover-foreground);
\t--radius-sm: calc(var(--radius) * 0.6);
\t--radius-md: calc(var(--radius) * 0.8);
\t--radius-lg: var(--radius);
\t--radius-xl: calc(var(--radius) * 1.4);
}

:root {
\t--background: oklch(1 0 0);
\t--foreground: oklch(0.145 0 0);
\t--card: oklch(1 0 0);
\t--card-foreground: oklch(0.145 0 0);
\t--popover: oklch(1 0 0);
\t--popover-foreground: oklch(0.145 0 0);
\t--primary: oklch(0.205 0 0);
\t--primary-foreground: oklch(0.985 0 0);
\t--secondary: oklch(0.97 0 0);
\t--secondary-foreground: oklch(0.205 0 0);
\t--muted: oklch(0.97 0 0);
\t--muted-foreground: oklch(0.556 0 0);
\t--accent: oklch(0.97 0 0);
\t--accent-foreground: oklch(0.205 0 0);
\t--destructive: oklch(0.577 0.245 27.325);
\t--border: oklch(0.922 0 0);
\t--input: oklch(0.922 0 0);
\t--ring: oklch(0.708 0 0);
\t--radius: 0.625rem;
}

.dark {
\t--background: oklch(0.145 0 0);
\t--foreground: oklch(0.985 0 0);
\t--card: oklch(0.205 0 0);
\t--card-foreground: oklch(0.985 0 0);
\t--popover: oklch(0.205 0 0);
\t--popover-foreground: oklch(0.985 0 0);
\t--primary: oklch(0.922 0 0);
\t--primary-foreground: oklch(0.205 0 0);
\t--secondary: oklch(0.269 0 0);
\t--secondary-foreground: oklch(0.985 0 0);
\t--muted: oklch(0.269 0 0);
\t--muted-foreground: oklch(0.708 0 0);
\t--accent: oklch(0.269 0 0);
\t--accent-foreground: oklch(0.985 0 0);
\t--destructive: oklch(0.704 0.191 22.216);
\t--border: oklch(1 0 0 / 10%);
\t--input: oklch(1 0 0 / 15%);
\t--ring: oklch(0.556 0 0);
}

@layer base {
\t* {
\t\t@apply border-border outline-ring/50;
\t}
\tbody {
\t\t@apply bg-background text-foreground;
\t}
}
`;

fs.writeFileSync(path.join(routeDir, 'theme.css'), themeCssContent, 'utf8');
fs.writeFileSync(path.join(routeDir, 'layout.tsx'), layoutContent, 'utf8');
fs.writeFileSync(path.join(routeDir, 'page.tsx'), pageContent, 'utf8');

// Register in src/themes/registry.ts
const registryContent = fs.readFileSync(registryPath, 'utf8');
const newEntry = `\t{
\t\tslug: '${slug}',
\t\tname: '${titleName}',
\t\ttagline: 'Custom One-Page Landing Theme',
\t\tdescription: 'Bespoke one-page landing theme mounted at /${slug}.',
\t\tcategory: 'Landing Page',
\t\tmode: 'dark',
\t\tpalette: {
\t\t\tbackground: '#0A0A0A',
\t\t\tsurface: '#171717',
\t\t\tforeground: '#FAFAFA',
\t\t\taccent: '#38BDF8',
\t\t},
\t\tfonts: ['Inter', 'JetBrains Mono'],
\t\tstatus: 'wip',
\t},
];`;

const updatedRegistry = registryContent.replace(/\n\];\s*$/, `\n${newEntry}\n`);
if (updatedRegistry === registryContent) {
	console.warn(
		'Could not auto-append to src/themes/registry.ts; please add the theme entry manually.',
	);
} else {
	fs.writeFileSync(registryPath, updatedRegistry, 'utf8');
}

console.log(`Created theme "${titleName}" at:`);
console.log(`  - Route:  src/app/(themes)/${slug}/page.tsx`);
console.log(`  - Layout: src/app/(themes)/${slug}/layout.tsx`);
console.log(`  - Blocks: src/themes/${slug}/components/blocks/`);
console.log(`  - URL:    http://localhost:3000/${slug}`);
