import Link from 'next/link';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/common/popover';
import { BedroomHotspotType } from '../lib/db';

export const BedroomHotspot = ({ hotspot }: { hotspot: BedroomHotspotType }) => {
  const { name, href, position } = hotspot;

  return (
    <div className='absolute size-0' style={position}>
      <Popover>
        <PopoverTrigger
          aria-label={name}
          className='absolute -translate-x-1/2 -translate-y-1/2 size-12 flex items-center justify-center'
        >
          <span className='absolute size-6 md:size-8 lg:size-10 animate-slow-ping motion-reduce:animate-none rounded-full bg-white opacity-65' />
          <span className='size-2 md:size-2.5 lg:size-3 animate-ping-with-scale motion-reduce:animate-none rounded-full bg-white shadow' />
        </PopoverTrigger>
        <PopoverContent
          sideOffset={24}
          collisionPadding={16}
          className='rounded-full p-0 capitalize text-sm lg:text-base font-medium tracking-tight'
        >
          <Link href={href} className='block px-4 py-1.5'>
            {name}
          </Link>
        </PopoverContent>
      </Popover>
    </div>
  );
};
