import { siteConfig } from '@/config/site';
import useMenu from '@/hooks/use-menu';

const { title } = siteConfig;

const FixedFooter = () => {
  const { blurOnOpen } = useMenu();

  return (
    <footer
      className='relative h-[75px] md:h-[150px] lg:h-[225px] xl:h-[300px] bg-[#242424]'
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <div
        style={blurOnOpen}
        className='fixed h-[75px] md:h-[150px] lg:h-[225px] xl:h-[300px] w-full bottom-0 p-4 md:p-8 lg:p-12 xl:p-16 flex flex-col'
      >
        <p className='text-white text-[18.5vw] leading-[0.8] mt-[15px] md:mt-[30px] lg:mt-[45px] xl:mt-[60px] whitespace-nowrap'>
          {title}
        </p>
      </div>
    </footer>
  );
};

export default FixedFooter;
