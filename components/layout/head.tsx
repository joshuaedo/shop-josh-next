import { siteConfig } from '@/config/site';
import { NextSeo } from 'next-seo';
import { useRouter } from 'next/router';

interface HeadProps {
  title?: string | undefined;
  description?: string | undefined;
  image?: string | undefined;
}

const { siteName, creator, images } = siteConfig;

const PageHead = ({ title, description, image }: HeadProps) => {
  const { asPath } = useRouter();
  const url = siteConfig.url + asPath.split(/[?#]/)[0];

  return (
    <NextSeo
      title={title}
      description={description}
      canonical={url}
      openGraph={{
        url,
        title,
        description,
        images: [
          {
            url: image ?? images[1],
            alt: `${title} image`,
          },
        ],
        siteName,
      }}
      twitter={{
        cardType: 'summary',
        site: url,
        handle: creator.name,
      }}
    />
  );
};

export { PageHead };
