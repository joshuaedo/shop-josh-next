import { GetStaticProps } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/layout/head';
import { Page } from '@/components/common/page';
import { siteConfig } from '@/config/site';
import { CategoryLink, getCatalogue, REFRESH } from '@/lib/catalogue';

const NotFoundPage = () => (
  <>
    <PageHead
      title={`404 on ${siteConfig.siteName}`}
      description='Page not found'
    />
    <Page>
      <div className='flex min-h-[70svh] flex-col items-center justify-center gap-6'>
        <h1 className='text-3xl lg:text-5xl tracking-tighter'>
          Page not found
        </h1>
        <div className='flex gap-3 text-sm'>
          <Link
            href='/categories/shop-all'
            className='rounded-full border border-black bg-black px-6 py-3 text-white'
          >
            Shop all
          </Link>
          <Link href='/' className='rounded-full border border-black px-6 py-3'>
            Go back to bedroom
          </Link>
        </div>
      </div>
    </Page>
  </>
);

export default NotFoundPage;

export const getStaticProps: GetStaticProps<{
  categories: CategoryLink[];
}> = async () => ({
  props: { categories: (await getCatalogue()).categories },
  revalidate: REFRESH,
});
