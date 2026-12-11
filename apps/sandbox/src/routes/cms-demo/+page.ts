import { getSampleStrapiPage } from '@ui/strapi-client';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  // In production, call createStrapiClient({ baseUrl: env.PUBLIC_STRAPI_URL }).getPageBySlug('cms-demo')
  const page = getSampleStrapiPage();
  return { page };
};
