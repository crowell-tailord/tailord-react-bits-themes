import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Tailord React Bits Themes — Landing Page Monorepo',
	description:
		'A collection of bespoke one-page landing themes built with React Bits Pro, Tailwind CSS, and shadcn/ui.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className='h-full antialiased'>
			<body className='min-h-full flex flex-col'>{children}</body>
		</html>
	);
}
