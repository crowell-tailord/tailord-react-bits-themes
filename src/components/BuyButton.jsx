import CipherReveal from '@/components/react-bits/cipher-reveal';
import GrainMass from './react-bits/grain-mass';

export default () => (
	<a
		href='https://pro.reactbits.dev/?atp=eaGrb1'
		target='_blank'
		className='fixed bottom-10 left-10 md:left-auto right-10 z-100 bg-[#070707] p-6 rounded-full cursor-pointer overflow-hidden drop-shadow-xl'
	>
		<CipherReveal
			text='Purchase React Bits Pro ↗'
			loop={true}
			lockTint={0.9}
			scrambleOpacity={0.65}
			// charset={'01'}
			duration={1.6}
			scramble={0.3}
			rate={22}
			fontWeight={500}
			color={'#90FFAD'}
			scrambleColor={'#4FEA9B'}
			lockColor={'#E5FF87'}
			fontSize={'min(20px, 11cqw)'}
			letterSpacing={'-0.02em'}
		/>
		<GrainMass className='absolute inset-0' size={2} />
	</a>
);
