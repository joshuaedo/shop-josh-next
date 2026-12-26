import Router from 'next/router';
import { useEffect, useLayoutEffect } from 'react';

// Pages slide away before the next one appears, so the browser puts the scroll
// back too early, on the old page. This remembers each place and returns to it
// once the page is really there.
const places = new Map<string, number>();
let currentKey: string | undefined;
let isGoingBack = false;

const historyKey = (): string | undefined => window.history.state?.key;

/** Used once, in the app: notes where each page was left. */
export const useRememberScroll = () => {
  useEffect(() => {
    const onLeave = () => {
      if (currentKey) places.set(currentKey, window.scrollY);
    };
    Router.beforePopState(() => {
      isGoingBack = true;
      return true;
    });
    Router.events.on('routeChangeStart', onLeave);
    return () => Router.events.off('routeChangeStart', onLeave);
  }, []);
};

const useBrowserLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Used by each page as it appears: back to the old place, or to the top. */
export const useReturnToPlace = () => {
  useBrowserLayoutEffect(() => {
    const isFirstPage = currentKey === undefined;
    currentKey = historyKey() ?? 'first';
    if (!isFirstPage) {
      const place = isGoingBack ? places.get(currentKey) : 0;
      window.scrollTo(0, place ?? 0);
    }
    isGoingBack = false;
  }, []);
};
