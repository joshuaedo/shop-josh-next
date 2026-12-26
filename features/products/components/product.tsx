import { siteConfig } from '@/config/site';
import { Product as ProductType } from '@/lib/catalogue';
import { formatPrice } from '@/lib/utils';
import useProductCart, { useCartItems } from '../hooks/use-product-cart';
import { ProductImageGallery } from './product-image-gallery';

export const Product = ({ product }: { product: ProductType }) => {
  const { id, name, price, description, images, category } = product;
  const { addItem, setIsOpen } = useProductCart();
  const isInCart = useCartItems().some((item) => item.id === id);

  return (
    <section className='border-b border-black py-6 grid gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]'>
      <header className='space-y-1 text-lg lg:text-xl lg:col-start-2'>
        <h1 className='uppercase'>{name}</h1>
        <p className='text-sm lg:text-base'>{category.name}</p>
        <p>{formatPrice(price)}</p>
      </header>
      <div className='min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2'>
        <ProductImageGallery images={images} alt={name} />
      </div>
      <div className='min-w-0 self-end divide-y divide-black border-t border-black text-sm lg:text-base lg:col-start-2'>
        {description && (
          <p className='py-6 leading-6 whitespace-pre-line'>{description}</p>
        )}
        <details className='py-6'>
          <summary className='cursor-pointer w-fit underline list-none [&::-webkit-details-marker]:hidden'>
            Disclaimer
          </summary>
          <p className='pt-4 leading-6'>{siteConfig.disclaimer}</p>
        </details>
        <button
          type='button'
          onClick={() => (isInCart ? setIsOpen(true) : addItem(product))}
          className='group flex h-20 w-full items-center justify-between px-6 transition duration-300 hover:bg-black hover:text-white'
        >
          {isInCart ? 'View cart' : 'Add to cart'}
          <span className='size-3 lg:size-4 rounded-full bg-black group-hover:bg-white' />
        </button>
      </div>
    </section>
  );
};
