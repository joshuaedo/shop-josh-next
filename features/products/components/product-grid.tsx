import Link from 'next/link';
import { Plus } from 'lucide-react';
import { ProductCard } from '@/lib/catalogue';
import { formatPrice } from '@/lib/utils';
import useProductCart from '../hooks/use-product-cart';
import { ProductImage } from './product-image';

const sizes = '(min-width: 1280px) 23vw, (min-width: 768px) 31vw, 46vw';

interface ProductGridProps {
  products: ProductCard[];
  /** Pictures at the top of the page load first, the rest as you scroll. */
  isTopOfPage?: boolean;
}

export const ProductGrid = ({ products, isTopOfPage }: ProductGridProps) => {
  const addItem = useProductCart((state) => state.addItem);

  return (
    <ul className='py-3 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 lg:gap-x-6 lg:gap-y-12'>
      {products.map((product, index) => {
        const { id, name, price, slug, images } = product;
        return (
          <li key={id} className='relative group'>
            <Link href={`/products/${slug}`} className='block'>
              <ProductImage
                image={images[0]}
                alt=''
                sizes={sizes}
                priority={isTopOfPage && index < 4}
                className='mb-3 [&>img]:transition-transform [&>img]:duration-500 lg:group-hover:[&>img]:scale-105'
              />
              <p className='text-sm leading-snug line-clamp-2'>{name}</p>
              <p className='mt-1 text-sm text-neutral-500'>
                {formatPrice(price)}
              </p>
            </Link>
            <div className='absolute top-0 inset-x-0 aspect-[4/5] pointer-events-none'>
              <button
                type='button'
                aria-label={`Add ${name} to cart`}
                onClick={() => addItem(product)}
                className='pointer-events-auto absolute bottom-0 right-0 p-2'
              >
                <span className='flex size-9 items-center justify-center rounded-full bg-white transition-colors hover:bg-black hover:text-white'>
                  <Plus className='size-4' />
                </span>
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
