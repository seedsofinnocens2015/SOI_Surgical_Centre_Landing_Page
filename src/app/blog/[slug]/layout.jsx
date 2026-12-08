import SeoRawHead from '@/app/Components/SeoRawHead';
import { decodeRouteSlug } from '@/app/utils/blogsData';

export default async function BlogSeoLayout({ children, params }) {
  const resolvedParams = await params;
  const slug = decodeRouteSlug(resolvedParams?.slug);

  return (
    <>
      {slug ? <SeoRawHead pageUrl={`/blog/${slug}`} /> : null}
      {children}
    </>
  );
}
