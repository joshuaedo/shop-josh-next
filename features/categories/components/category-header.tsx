import Link from 'next/link';
import { useEffect, useRef } from 'react';
import useMenu from '@/hooks/use-menu';
import { cn } from '@/lib/utils';

interface CategoryHeaderProps {
  title: string;
  count: number;
  /** The category being shown, or 'shop-all'. */
  current: string;
}

/** The page's name, and a row of categories that stays in reach while you scroll. */
export const CategoryHeader = ({
  title,
  count,
  current,
}: CategoryHeaderProps) => {
  const { categories } = useMenu();
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const active = row?.querySelector<HTMLElement>('[aria-current]');
    if (row && active)
      row.scrollLeft =
        active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <>
      <header className='flex items-baseline justify-between pt-6 lg:pt-10 pb-2'>
        <h1 className='text-3xl lg:text-5xl tracking-tighter'>{title}</h1>
        <p className='text-sm lg:text-base text-neutral-500'>
          {count} {count === 1 ? 'item' : 'items'}
        </p>
      </header>
      <div
        ref={rowRef}
        className='sticky top-[69px] lg:top-[73px] z-10 -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-3 bg-white flex gap-2 overflow-x-auto hide-scrollbar'
      >
        {[{ name: 'All', slug: 'shop-all' }, ...categories].map(
          ({ name, slug }) => (
            <Link
              key={slug}
              href={`/categories/${slug}`}
              aria-current={slug === current ? 'page' : undefined}
              className={cn(
                'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors',
                slug === current
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 hover:border-black'
              )}
            >
              {name}
            </Link>
          )
        )}
      </div>
    </>
  );
};
