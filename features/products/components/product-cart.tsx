import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site';
import useMenu from '@/hooks/use-menu';
import { toast } from '@/hooks/use-toast';
import { formatPrice } from '@/lib/utils';
import useProductCart, { useCartItems } from '../hooks/use-product-cart';
import { checkout } from '../lib/mutations';
import { ProductImage } from './product-image';

export const ProductCart = () => {
  const items = useCartItems();
  const { isOpen, setIsOpen, changeQuantity, removeItem, removeAll } =
    useProductCart();
  const { setIsOpen: setMenuOpen } = useMenu();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const router = useRouter();

  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  // Back from Stripe
  useEffect(() => {
    if (!router.isReady) return;
    const { 'checkout-success': success, 'checkout-canceled': canceled } =
      router.query;
    if (success) {
      toast({ title: 'Order completed' });
      removeAll();
    } else if (canceled) {
      toast({ title: 'Checkout canceled' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  const close = () => setIsOpen(false);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (open) setMenuOpen(false);
      }}
    >
      <Dialog.Trigger className='whitespace-nowrap'>
        Cart ( {count} )
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay
          data-lenis-prevent
          className='fixed inset-0 z-[110] bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-300'
        />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className='fixed inset-y-0 right-0 z-[111] flex h-[100dvh] w-full max-w-[460px] flex-col bg-white px-4 md:px-8 text-black font-medium tracking-tight outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right duration-500 ease-out'
        >
          <div className='flex justify-between border-b border-black py-6 text-sm lg:text-base'>
            <Dialog.Title>Cart ( {count} )</Dialog.Title>
            <Dialog.Close>Close</Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className='flex flex-1 flex-col items-center justify-center gap-6'>
              <p>Your cart is empty.</p>
              <Link
                href='/categories/shop-all'
                onClick={close}
                className='rounded-full bg-black px-6 py-3 text-sm text-white'
              >
                Shop all
              </Link>
            </div>
          ) : (
            <>
              <ul className='flex-1 overflow-y-auto overscroll-contain hide-scrollbar divide-y divide-neutral-200'>
                {items.map(({ id, name, slug, price, images, quantity }) => (
                  <li key={id} className='flex gap-4 py-4'>
                    <Link
                      href={`/products/${slug}`}
                      onClick={close}
                      className='w-24 shrink-0'
                    >
                      <ProductImage image={images[0]} alt='' sizes='96px' />
                    </Link>
                    <div className='flex min-w-0 flex-1 flex-col text-sm'>
                      <p className='line-clamp-2'>{name}</p>
                      <p className='mt-1 text-neutral-500'>
                        {formatPrice(price)}
                      </p>
                      <div className='mt-auto flex items-center justify-between'>
                        <div className='flex items-center border border-black'>
                          <button
                            type='button'
                            aria-label={`One fewer ${name}`}
                            disabled={quantity === 1}
                            onClick={() => changeQuantity(id, -1)}
                            className='size-10 disabled:opacity-30'
                          >
                            −
                          </button>
                          <span className='w-6 text-center'>{quantity}</span>
                          <button
                            type='button'
                            aria-label={`One more ${name}`}
                            onClick={() => changeQuantity(id, 1)}
                            className='size-10'
                          >
                            +
                          </button>
                        </div>
                        <button
                          type='button'
                          aria-label={`Remove ${name}`}
                          onClick={() => removeItem(id)}
                          className='py-2 text-neutral-500 underline underline-offset-4 hover:text-black'
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className='space-y-4 border-t border-black pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]'>
                <div className='flex justify-between'>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className='text-xs leading-relaxed text-neutral-500'>
                  {siteConfig.disclaimer}
                </p>
                <button
                  type='button'
                  disabled={isCheckingOut}
                  onClick={async () => {
                    setIsCheckingOut(true);
                    await checkout(items, subtotal);
                    setIsCheckingOut(false);
                  }}
                  className='h-14 w-full border border-black bg-black text-white transition-colors hover:bg-white hover:text-black disabled:opacity-50'
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
