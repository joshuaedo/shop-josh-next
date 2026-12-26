// The bedroom at 32 pixels wide, shown blurred until the real picture arrives
const blurDataUrl =
  'data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAADwBQCdASogABQAPu1qq08ppiOiMBgIATAdiWUAy22oEfmQbErb+hFPG+TW8KGqf+YXRuivvP3PAAD9dnwkGuLsLNmu7x3WMgudokqvpM6VoH5/dZu5Z4y33nw8yVVtp8U6RSF3z7pE6xr9IKMKY2tkBp3A0XFDH4wOwqKN32+KaUNXE1zzApjrpOvQbeEJHlmF8qp5VJ70FM9G5o2XSNUVOtW0PM7qeXv2+aBwCgcqhTyEOpDSowLTqu0ZWwPrCBYxuwcgjmM6gWc/zRr1wGPu5EyR/vT+u+iSzWazbS55O0Tw6GH5hB4W6N53rsuAAAA=';

export type BedroomHotspotType = {
  name: string;
  href: string;
  /** Where the dot sits on the picture, in percent. */
  position: { left: string; top: string };
};

const bedroomHotspots: BedroomHotspotType[] = [
  {
    name: 'nike clb hat',
    href: '/products/nike-clb-hat',
    position: { left: '11.2%', top: '64.0%' },
  },
  {
    name: 'topwear',
    href: '/categories/topwear',
    position: { left: '22.2%', top: '61.5%' },
  },
  {
    name: 'home decor',
    href: '/categories/books-and-home-decor',
    position: { left: '55.2%', top: '78.5%' },
  },
  {
    name: 'personal care essentials',
    href: '/categories/personal-care-essentials',
    position: { left: '90.4%', top: '47.5%' },
  },
  {
    name: 'williamsburg sleepover',
    href: '/products/williamsburg-sleepover',
    position: { left: '28.4%', top: '83.0%' },
  },
  {
    name: 'titles ruin everything',
    href: '/products/titles-ruin-everything',
    position: { left: '69.4%', top: '20.5%' },
  },
];

export { bedroomHotspots, blurDataUrl };
