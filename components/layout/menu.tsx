import useMenu from '@/hooks/use-menu';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect } from 'react';
import { anim, height } from '@/lib/anim';
import { getChars } from '@/lib/utils';

const Menu = () => {
  const { isOpen, setIsOpen, toggleMenu, categories } = useMenu();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  const links = [{ name: 'Shop all', slug: 'shop-all' }, ...categories];

  return (
    <>
      <button type='button' aria-expanded={isOpen} onClick={toggleMenu}>
        {isOpen ? 'Close' : 'Menu'}
      </button>

      <AnimatePresence mode='wait'>
        {isOpen && (
          <motion.div
            {...anim(height)}
            className='fixed left-0 px-4 md:px-8 lg:px-12 top-20 overflow-hidden'
          >
            <div className='group flex flex-col max-h-[calc(100svh-6rem)] overflow-y-auto hide-scrollbar'>
              {links.map(({ name, slug }) => (
                <Link
                  key={slug}
                  href={`/categories/${slug}`}
                  onClick={toggleMenu}
                  aria-label={name}
                  className='py-1.5 lg:py-2 text-xl lg:text-2xl transition-opacity group-hover:opacity-60 hover:!opacity-100'
                >
                  {getChars(name)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Menu;
