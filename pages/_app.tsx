import '@/styles/globals.css';
import Providers from '@/providers';
import type { AppProps } from 'next/app';
import { GeistSans } from 'geist/font/sans';
import { PageLoader } from '@/components/common/loader';
import usePageLoader from '@/hooks/use-page-loader';
import { useRememberScroll } from '@/hooks/use-scroll-position';

export default function App({ Component: Page, pageProps, router }: AppProps) {
  const { isPageLoading } = usePageLoader();

  useRememberScroll();

  return (
    <>
      <style jsx global>{`
        html {
          font-family: ${GeistSans.style.fontFamily};
        }
      `}</style>
      <Providers categories={pageProps.categories}>
        {isPageLoading ? (
          <PageLoader key='loader' />
        ) : (
          <Page key={router.asPath.split(/[?#]/)[0]} {...pageProps} />
        )}
      </Providers>
    </>
  );
}
