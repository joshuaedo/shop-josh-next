import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site';
import { BedroomHotspotType, blurDataUrl } from '../lib/db';
import { BedroomHotspot } from './bedroom-hotspot';

// The room picture lives in public/bedroom, one file for each width
const srcSet = (type: 'avif' | 'webp', widths: number[]) =>
  widths.map((width) => `/bedroom/${width}.${type} ${width}w`).join(', ');

export const Bedroom = ({ hotspots }: { hotspots: BedroomHotspotType[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // An ordinary mouse wheel only goes up and down, so turn that into sideways
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };
    container.addEventListener('wheel', onWheel, { passive: false });
    return () => container.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <section className='relative h-[100svh] overflow-hidden bg-black'>
      <h1 className='sr-only'>{siteConfig.title}</h1>
      <div
        ref={containerRef}
        className='h-full overflow-x-auto overflow-y-hidden overscroll-x-contain hide-scrollbar'
      >
        {/* Always covers the screen. When it is taller, more is cut from the top than the bottom. */}
        <div
          className='relative aspect-[16/10] w-[max(100vw,160svh)] bg-cover mt-[calc((100svh-max(62.5vw,100svh))*0.67)]'
          style={{ backgroundImage: `url(${blurDataUrl})` }}
        >
          <picture>
            <source
              media='(min-width: 1024px)'
              type='image/avif'
              srcSet={srcSet('avif', [1280, 1920, 2560, 3200, 4000])}
              sizes='max(100vw, 160vh)'
            />
            <source
              type='image/avif'
              srcSet={srcSet('avif', [1280, 1920, 2560])}
              sizes='160vh'
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src='/bedroom/1920.webp'
              srcSet={srcSet('webp', [1280, 1920, 2560])}
              sizes='max(100vw, 160vh)'
              alt=''
              width={4000}
              height={2500}
              fetchPriority='high'
              className='absolute inset-0 size-full'
            />
          </picture>
          {hotspots.map((hotspot) => (
            <BedroomHotspot key={hotspot.href} hotspot={hotspot} />
          ))}
        </div>
      </div>
      <Link
        href='/categories/shop-all'
        className='absolute left-1/2 -translate-x-1/2 bottom-[max(1.5rem,env(safe-area-inset-bottom))] lg:bottom-10 rounded-full bg-white px-8 py-4 text-base text-black shadow-lg transition-colors hover:bg-black hover:text-white'
      >
        Shop all
      </Link>
    </section>
  );
};
