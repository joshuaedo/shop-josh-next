import { GetStaticProps } from 'next';
import { PageHead } from '@/components/layout/head';
import { Page } from '@/components/common/page';
import { siteConfig } from '@/config/site';
import { CategoryHeader } from '@/features/categories/components/category-header';
import { ProductGrid } from '@/features/products/components/product-grid';
import {
  CategoryLink,
  getCatalogue,
  ProductCard,
  REFRESH,
  toCard,
} from '@/lib/catalogue';

interface ShopAllPageProps {
  products: ProductCard[];
  categories: CategoryLink[];
}

const ShopAllPage = ({ products }: ShopAllPageProps) => (
  <>
    <PageHead title='Shop all' description={`Shop all on ${siteConfig.siteName}`} />
    <Page>
      <CategoryHeader
        title='Shop all'
        count={products.length}
        current='shop-all'
      />
      <ProductGrid products={products} isTopOfPage />
    </Page>
  </>
);

export default ShopAllPage;

export const getStaticProps: GetStaticProps<ShopAllPageProps> = async () => {
  const { products, categories } = await getCatalogue();
  return {
    props: { products: products.map(toCard), categories },
    revalidate: REFRESH,
  };
};
