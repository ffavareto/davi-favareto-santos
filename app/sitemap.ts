import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://galinheirododavi.com.br',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
