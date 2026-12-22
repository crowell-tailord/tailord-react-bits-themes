import Link from 'next/link';
import { ArrowUpRight, Layers, Palette, Terminal } from 'lucide-react';
import { THEMES } from '@/themes/registry';

export default function ThemesGalleryPage() {
	return (
		<div className='min-h-screen bg-neutral-950 text-neutral-100 selection:bg-neutral-100 selection:text-neutral-950'>
			<div className='mx-auto max-w-6xl px-6 py-16 md:py-24'>
				<header className='mb-14 flex flex-col gap-6 border-b border-neutral-800/80 pb-10 md:flex-row md:items-end md:justify-between'>
					<div className='space-y-3'>
						<div className='inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-3 py-1 text-xs font-mono text-neutral-400'>
							<Layers className='size-3.5 text-neutral-300' />
							<span>Monorepo Theme Showcase</span>
						</div>
						<h1 className='text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl'>
							Tailord React Bits Themes
						</h1>
						<p className='max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base'>
							Standalone one-page landing themes sharing a unified Next.js,
							Tailwind v4, and React Bits Pro workspace.
						</p>
					</div>

					<div className='flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-3.5 py-2.5 text-xs font-mono text-neutral-300'>
						<Terminal className='size-3.5 shrink-0 text-neutral-500' />
						<span>npm run new-theme &lt;slug&gt;</span>
					</div>
				</header>

				<section aria-label='Themes'>
					<div className='mb-6 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-500'>
						<span>
							{THEMES.length} {THEMES.length === 1 ? 'Theme' : 'Themes'}
						</span>
						<span>Route: /&lt;slug&gt;</span>
					</div>

					<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
						{THEMES.map((theme) => (
							<Link
								key={theme.slug}
								href={`/${theme.slug}`}
								className='group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800/90 bg-neutral-900/40 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-700 hover:bg-neutral-900/80'
							>
								<div>
									{/* Palette preview strip */}
									<div
										className='mb-5 flex h-24 items-end justify-between rounded-xl border border-white/10 p-3.5'
										style={{ backgroundColor: theme.palette.background }}
									>
										<div className='flex items-center gap-1.5'>
											{[
												theme.palette.background,
												theme.palette.surface,
												theme.palette.foreground,
												theme.palette.accent,
											].map((hex, idx) => (
												<span
													key={`${theme.slug}-swatch-${idx}`}
													title={hex}
													className='size-4 rounded-full border border-white/20 shadow-xs'
													style={{ backgroundColor: hex }}
												/>
											))}
										</div>
										<span
											className='rounded-md px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider'
											style={{
												backgroundColor: theme.palette.surface,
												color: theme.palette.accent,
											}}
										>
											{theme.mode}
										</span>
									</div>

									<div className='mb-2 flex items-start justify-between gap-3'>
										<div>
											<p className='text-xs font-mono text-neutral-500'>
												{theme.category}
											</p>
											<h2 className='mt-0.5 text-lg font-medium text-neutral-100 group-hover:text-white'>
												{theme.name}
											</h2>
										</div>
										<ArrowUpRight className='size-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-200' />
									</div>

									<p className='mb-4 text-sm leading-relaxed text-neutral-400'>
										{theme.description}
									</p>
								</div>

								<div className='flex flex-wrap items-center justify-between gap-2 border-t border-neutral-800/80 pt-4 text-xs text-neutral-500'>
									<span className='inline-flex items-center gap-1.5 font-mono'>
										<Palette className='size-3.5' />
										{theme.fonts.join(' · ')}
									</span>
									<span className='rounded-full border border-neutral-800 bg-neutral-950 px-2 py-0.5 font-mono text-[11px] text-neutral-400'>
										/{theme.slug}
									</span>
								</div>
							</Link>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
