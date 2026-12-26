import React from 'react';
import { motion } from 'framer-motion';
import { opacity, perspective, anim } from '@/lib/anim';
import { cn } from '@/lib/utils';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import Toaster from '@/components/layout/toaster';
import useMenu from '@/hooks/use-menu';
import useLenisSmoothScroll from '@/hooks/use-lenis-smooth-scroll';
import { useReturnToPlace } from '@/hooks/use-scroll-position';
import { AnimatedPageLoader } from './loader';

interface PageProps {
  children: React.ReactNode;
  /** The bedroom fills the screen, with white text over it and no footer. */
  isRoom?: boolean;
}

export const Page = ({ children, isRoom = false }: PageProps) => {
  const { blurOnOpen } = useMenu();

  useReturnToPlace();
  useLenisSmoothScroll(!isRoom);

  return (
    <div
      className={cn(
        'font-medium tracking-tight',
        isRoom ? 'bg-black' : 'bg-white'
      )}
    >
      {isRoom && (
        // iPhone Safari colours its bars from the page behind
        <style jsx global>{`
          html,
          body {
            background: #000;
          }
        `}</style>
      )}
      <AnimatedPageLoader />
      <motion.div className={isRoom ? 'bg-black' : 'bg-white'} {...anim(perspective)}>
        <motion.div className='min-h-[100svh]' {...anim(opacity)}>
          <Navbar isRoom={isRoom} />
          <main
            style={blurOnOpen}
            className={cn(
              'min-h-[100svh]',
              !isRoom && 'px-4 md:px-8 lg:px-12 pt-[69px] lg:pt-[73px] pb-12'
            )}
          >
            {children}
          </main>
          {!isRoom && <Footer />}
          <Toaster />
        </motion.div>
      </motion.div>
    </div>
  );
};
