import { FeaturedProjectPage, featuredProjectMetadata } from '@/components/site/FeaturedProjectPage';

export const metadata = featuredProjectMetadata('black-fox-coffee', 'en');

export default function Page() {
  return <FeaturedProjectPage slug="black-fox-coffee" locale="en" />;
}
