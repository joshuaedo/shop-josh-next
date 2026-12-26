import { baseURL, Authorization, shopId } from '@/config';

// Everything the shop shows, read from Ecommerce Engine in one request.
// Pages are built from this ahead of time and refreshed in the background, so
// visitors never wait for the API. If it goes down, the last good pages stay up.

export type CategoryLink = { name: string; slug: string };

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: string;
  description: string;
  category: CategoryLink;
  images: { id: string; url: string }[];
};

export type ProductCard = Omit<Product, 'description'>;

type Catalogue = { products: Product[]; categories: CategoryLink[] };

/** How many seconds a page is kept before it is rebuilt in the background. */
export const REFRESH = 60;

const load = async (): Promise<Catalogue> => {
  const res = await fetch(
    `${baseURL}/categories/get?shopId=${shopId}&productLimit=500`,
    {
      headers: {
        accept: 'application/json',
        ...(Authorization ? { Authorization } : {}),
      },
      signal: AbortSignal.timeout(20_000),
    }
  );
  if (!res.ok) throw new Error(`The catalogue answered ${res.status}`);

  const data: any[] = await res.json();
  if (!data?.length) throw new Error('The catalogue came back empty');

  // Keep only what the pages use: the API also sends the owner's account details
  return {
    categories: data.map(({ name, slug }) => ({ name, slug })),
    products: data
      .flatMap((category) =>
        category.products
          .filter((product: any) => !product.isArchived)
          .map((product: any) => ({
            id: product.id,
            name: product.name.trim(),
            slug: product.slug,
            price: product.price,
            description: product.description ?? '',
            category: { name: category.name, slug: category.slug },
            images: product.images.map(({ id, url }: any) => ({ id, url })),
          }))
      )
      .sort((a, b) => a.name.localeCompare(b.name)),
  };
};

let saved: { at: number; catalogue: Promise<Catalogue> } | undefined;

// Shared for a few seconds, so building every page asks the API only once
export const getCatalogue = () => {
  if (!saved || Date.now() - saved.at > (REFRESH / 2) * 1000) {
    const catalogue = load();
    saved = { at: Date.now(), catalogue };
    catalogue.catch(() => (saved = undefined));
  }
  return saved.catalogue;
};

/** Grids show one picture, so leave out the rest and the description. */
export const toCard = ({ description, images, ...rest }: Product): ProductCard => ({
  ...rest,
  images: images.slice(0, 1),
});
