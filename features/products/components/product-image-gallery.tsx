import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/lib/catalogue';
import { cn } from '@/lib/utils';

interface ProductImageGalleryProps {
  alt: string;
  images: Product['images'];
}

export const ProductImageGallery = ({
  images,
  alt,
}: ProductImageGalleryProps) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className='flex flex-col lg:flex-row-reverse min-w-0 gap-6 lg:justify-center'>
      <div className='min-w-0 lg:flex-1 lg:max-w-[calc((100svh-102px)*0.75)]'>
        <div className='relative aspect-[3/4] w-full'>
          {images.map(
            ({ id, url }, index) =>
              // The next picture waits, ready, behind the one on show
              Math.abs(index - current) <= 1 && (
                <Image
                  key={id}
                  src={url}
                  alt={index === current ? alt : ''}
                  fill
                  sizes='(min-width: 1024px) 45vw, 100vw'
                  priority={index === 0}
                  className={cn(
                    'object-contain',
                    index !== current && 'invisible'
                  )}
                />
              )
          )}
        </div>
      </div>
      <div className='flex shrink-0 justify-evenly lg:flex-col lg:justify-start gap-3 lg:gap-6'>
        {images.map(({ id, url }, index) => (
          <button
            key={id}
            type='button'
            aria-label={`Show picture ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            onMouseOver={() => setCurrent(index)}
            className={cn(
              'relative aspect-[3/4] h-[calc((100svh-102px)/10)] border',
              index === current ? 'border-black' : 'border-transparent'
            )}
          >
            <Image
              src={url}
              alt=''
              fill
              sizes='80px'
              className='object-cover'
            />
          </button>
        ))}
      </div>
    </div>
  );
};
