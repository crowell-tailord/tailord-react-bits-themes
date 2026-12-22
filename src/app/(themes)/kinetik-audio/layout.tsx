import type { Metadata } from 'next';
import { Google_Sans, Share_Tech_Mono } from 'next/font/google';
import './theme.css';

const googleSans = Google_Sans({
	variable: '--font-sans',
	subsets: ['latin'],
	adjustFontFallback: false,
});

const shareMono = Share_Tech_Mono({
	variable: '--font-mono',
	weight: '400',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Kinetik Audio — Spatial Sound & Hardware Synthesizers',
	description:
		'Precision spatial synthesis hardware, acoustic field processors, and studio reference systems engineered for dimensional sound design.',
};

export default function KinetikAudioLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div
			data-theme='kinetik-audio'
			className={`${googleSans.variable} ${shareMono.variable} dark min-h-screen flex flex-col bg-[#08090A] text-[#F4F5F6] font-sans selection:bg-amber-500/25 selection:text-amber-200`}
		>
			{children}
		</div>
	);
}
