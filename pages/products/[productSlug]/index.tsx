import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/layout/head';
import { Page } from '@/components/common/page';
import { Product } from '@/features/products/components/product';
import { ProductGrid } from '@/features/products/components/product-grid';
import {
  CategoryLink,
  getCatalogue,
  Product as ProductType,
  ProductCard,
  REFRESH,
  toCard,
} from '@/lib/catalogue';

interface ProductPageProps {
  product: ProductType;
  relatedProducts: ProductCard[];
  categories: CategoryLink[];
}

const ProductPage = ({ product, relatedProducts }: ProductPageProps) => (
  <>
    <PageHead
      title={product.name}
      description={product.description}
      image={product.images[0]?.url}
    />
    <Page>
      <Product product={product} />
      {relatedProducts.length > 0 && (
        <>
          <div className='flex items-baseline justify-between pt-10 pb-3'>
            <h2 className='text-xl lg:text-3xl tracking-tighter'>
              Related products
            </h2>
            <Link
              href='/categories/shop-all'
              className='text-sm lg:text-base underline underline-offset-4'
            >
              Shop all
            </Link>
          </div>
          <ProductGrid products={relatedProducts} />
        </>
      )}
    </Page>
  </>
);

export default ProductPage;

export const getStaticPaths: GetStaticPaths = async () => {
  const { products } = await getCatalogue();
  return {
    paths: products.map(({ slug }) => ({ params: { productSlug: slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<ProductPageProps> = async ({
  params,
}) => {
  const { products, categories } = await getCatalogue();
  const product = products.find(({ slug }) => slug === params?.productSlug);
  if (!product) return { notFound: true, revalidate: REFRESH };

  // The next four in the same category, so each product leads to different ones
  const others = products.filter(
    ({ category }) => category.slug === product.category.slug
  );
  const start = others.indexOf(product) + 1;
  const relatedProducts = [...others.slice(start), ...others.slice(0, start - 1)]
    .slice(0, 4)
    .map(toCard);

  return {
    props: { product, relatedProducts, categories },
    revalidate: REFRESH,
  };
};
