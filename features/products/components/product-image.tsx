import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductImageProps {
  image?: { url: string };
  alt: string;
  /** How wide the picture is on screen, so nobody downloads more than they see. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Every picture sits on the same light grey, whatever background it came with. */
export const ProductImage = ({
  image,
  alt,
  sizes,
  priority,
  className,
}: ProductImageProps) => (
  <div
    className={cn('relative aspect-[4/5] bg-[#f4f4f4] overflow-hidden', className)}
  >
    {image && (
      <Image
        src={image.url}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        // Tall photos fill the tile. Square, wide and very narrow ones are shown whole.
        onLoad={({ currentTarget: img }) => {
          const shape = img.naturalWidth / img.naturalHeight;
          img.style.objectFit = shape > 0.6 && shape < 0.85 ? 'cover' : 'contain';
        }}
        className='object-contain mix-blend-multiply'
      />
    )}
  </div>
);
