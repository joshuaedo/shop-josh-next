import { motion } from 'framer-motion';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { anim, translate } from './anim';

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const formatPrice = (price: number | string) => formatter.format(Number(price));

/** Letters that slide in one after another. */
const getChars = (word: string) =>
  word.split('').map((char, i) => (
    <motion.span aria-hidden key={char + i} {...anim(translate)}>
      {char}
    </motion.span>
  ));

export { cn, formatPrice, getChars };
