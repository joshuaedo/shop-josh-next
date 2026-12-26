import * as React from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { CategoryLink } from '@/lib/catalogue';
import { MenuProvider } from './menu';
import { SEOProvider } from './seo';

interface ProvidersProps {
  children: React.ReactNode;
  categories?: CategoryLink[];
}

const Providers = ({ children, categories }: ProvidersProps) => {
  return (
    <SEOProvider>
      <MenuProvider categories={categories}>
        <MotionConfig reducedMotion='user'>
          <AnimatePresence mode='wait' initial={false}>{children}</AnimatePresence>
        </MotionConfig>
      </MenuProvider>
    </SEOProvider>
  );
};

export default Providers;
