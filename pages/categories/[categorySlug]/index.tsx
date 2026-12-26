import { GetStaticPaths, GetStaticProps } from 'next';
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

interface CategoryPageProps {
  category: CategoryLink;
  products: ProductCard[];
  categories: CategoryLink[];
}

const CategoryPage = ({ category, products }: CategoryPageProps) => (
  <>
    <PageHead
      title={category.name}
      description={siteConfig.description}
      image={products[0]?.images[0]?.url}
    />
    <Page>
      <CategoryHeader
        title={category.name}
        count={products.length}
        current={category.slug}
      />
      <ProductGrid products={products} isTopOfPage />
    </Page>
  </>
);

export default CategoryPage;

export const getStaticPaths: GetStaticPaths = async () => {
  const { categories } = await getCatalogue();
  return {
    paths: categories.map(({ slug }) => ({ params: { categorySlug: slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({
  params,
}) => {
  const { products, categories } = await getCatalogue();
  const category = categories.find(({ slug }) => slug === params?.categorySlug);
  if (!category) return { notFound: true, revalidate: REFRESH };

  return {
    props: {
      category,
      products: products
        .filter((product) => product.category.slug === category.slug)
        .map(toCard),
      categories,
    },
    revalidate: REFRESH,
  };
};
