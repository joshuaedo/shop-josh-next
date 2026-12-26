import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { ProductCart } from '@/features/products/components/product-cart';
import { cn } from '@/lib/utils';
import useMenu from '@/hooks/use-menu';
import Menu from './menu';

const { title } = siteConfig;

const routes = [
  { href: '/categories/shop-all', label: 'Shop all' },
  { href: '/categories/topwear', label: 'Topwear' },
  {
    href: '/products/maison-margiela-tabi-ankle-boots',
    label: 'Tabi Ankle Boots',
  },
];

const Navbar = ({ isRoom }: { isRoom: boolean }) => {
  const { blurOnOpen } = useMenu();

  return (
    <nav
      className={cn(
        'fixed top-0 z-[100] text-sm lg:text-base w-full px-4 md:px-8 lg:px-12',
        isRoom
          ? 'text-white bg-gradient-to-b from-black/50 to-transparent'
          : 'text-black bg-white'
      )}
    >
      <div
        className={cn(
          'relative flex justify-between py-6',
          !isRoom && 'border-b border-black'
        )}
      >
        <div className='flex items-center gap-4 lg:gap-8'>
          <Menu />
          <div style={blurOnOpen} className='flex items-center gap-8'>
            {routes.map(({ href, label }, index) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'whitespace-nowrap hover:underline underline-offset-4',
                  // On a phone there is room for Shop all only, and the bedroom has its own button
                  index === 0 && !isRoom ? '' : 'hidden lg:block'
                )}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        <Link
          href='/'
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap'
        >
          {title}
        </Link>
        <div style={blurOnOpen} className='flex items-center'>
          <ProductCart />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
