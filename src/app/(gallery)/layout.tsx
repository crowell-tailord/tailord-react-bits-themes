import { Inter, JetBrains_Mono } from 'next/font/google';
import '../globals.css';

const inter = Inter({
	variable: '--font-sans',
	subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
	variable: '--font-mono',
	subsets: ['latin'],
});

export default function GalleryLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div
			className={`${inter.variable} ${jetbrainsMono.variable} dark min-h-screen flex flex-col bg-neutral-950 text-neutral-100 font-sans`}
		>
			{children}
		</div>
	);
}
