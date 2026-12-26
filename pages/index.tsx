import { GetStaticProps } from 'next';
import { Page } from '@/components/common/page';
import { PageHead } from '@/components/layout/head';
import { Bedroom } from '@/features/bedroom/components/bedroom';
import { bedroomHotspots, BedroomHotspotType } from '@/features/bedroom/lib/db';
import { CategoryLink, getCatalogue, REFRESH } from '@/lib/catalogue';

interface HomePageProps {
  hotspots: BedroomHotspotType[];
  categories: CategoryLink[];
}

const HomePage = ({ hotspots }: HomePageProps) => (
  <>
    <PageHead />
    <Page isRoom>
      <Bedroom hotspots={hotspots} />
    </Page>
  </>
);

export default HomePage;

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const { products, categories } = await getCatalogue();

  // Something that has been taken down loses its dot
  const pages = [
    ...products.map(({ slug }) => `/products/${slug}`),
    ...categories.map(({ slug }) => `/categories/${slug}`),
  ];
  const hotspots = bedroomHotspots.filter(({ href }) => pages.includes(href));

  return { props: { hotspots, categories }, revalidate: REFRESH };
};
