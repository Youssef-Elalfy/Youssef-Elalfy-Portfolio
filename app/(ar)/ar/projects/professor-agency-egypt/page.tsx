import { FeaturedProjectPage, featuredProjectMetadata } from '@/components/site/FeaturedProjectPage';

export const metadata = featuredProjectMetadata('professor-agency-egypt', 'ar');

export default function Page() {
  return <FeaturedProjectPage slug="professor-agency-egypt" locale="ar" />;
}
