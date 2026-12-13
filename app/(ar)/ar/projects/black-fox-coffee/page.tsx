import { FeaturedProjectPage, featuredProjectMetadata } from '@/components/site/FeaturedProjectPage';

export const metadata = featuredProjectMetadata('black-fox-coffee', 'ar');

export default function Page() {
  return <FeaturedProjectPage slug="black-fox-coffee" locale="ar" />;
}
