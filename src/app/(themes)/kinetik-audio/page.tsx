import Hero7 from '@/themes/kinetik-audio/components/blocks/hero-7';
import Hero34 from '@/themes/kinetik-audio/components/blocks/hero-34';
import SocialProof2 from '@/themes/kinetik-audio/components/blocks/social-proof-2';
import Features18 from '@/themes/kinetik-audio/components/blocks/features-18';
import Showcase2 from '@/themes/kinetik-audio/components/blocks/showcase-2';
import Pricing1 from '@/themes/kinetik-audio/components/blocks/pricing-1';
import FAQ1 from '@/themes/kinetik-audio/components/blocks/faq-1';
import CTA14 from '@/themes/kinetik-audio/components/blocks/cta-14';
import Footer9 from '@/themes/kinetik-audio/components/blocks/footer-9';
import Cta16 from '@/themes/kinetik-audio/components/blocks/cta-16';
import Navigation17 from '@/themes/kinetik-audio/components/blocks/navigation-17';

import BuyButton from '@/components/BuyButton';

export default function KinetikAudioPage() {
	return (
		<main
			style={{ '--rb-section-min-h': '0px' } as React.CSSProperties}
			className='min-h-screen w-full bg-[#08090A] text-[#F4F5F6]'
		>
			<Navigation17 />
			<Hero34 />
			<Hero7 />
			<CTA14 />
			<Cta16 />
			<SocialProof2 />
			<Features18 />
			<Showcase2 />
			<Pricing1 />
			<FAQ1 />
			<Footer9 />
			<BuyButton />
		</main>
	);
}
