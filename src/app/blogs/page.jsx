import BlogsCategoryPage from '@/app/Components/BlogsCategoryPage';
import SeoRawHead from '@/app/Components/SeoRawHead';
import { getSeoMetadata } from '@/app/utils/seoMetadata';
import { getAllBlogs } from '@/app/utils/blogsData';

export async function generateMetadata() {
  const seoMetadata = await getSeoMetadata({
    pageUrl: '/surgical-centre/blogs',
    hierarchyCandidates: [['Seeds of Innocence Surgical Centre', 'Blogs'], ['Blogs'], []],
  }).catch(() => ({}));

  if (seoMetadata?.title || seoMetadata?.description) {
    return seoMetadata;
  }

  return {
    title: 'Blogs | Seeds of Innocence Surgical Centre',
    description:
      'Explore our comprehensive collection of blogs covering fertility, laparoscopic & hysteroscopic surgery, women’s health, pregnancy, and more.',
    alternates: {
      canonical: 'https://soisurgicalcentre.seedsofinnocens.com/blogs',
    },
  };
}

export default function BlogsPage() {
  return (
    <>
      <SeoRawHead pageUrl="/surgical-centre/blogs" />
      <BlogsCategoryPage
        pageTitle="Blogs"
        sectionTitle="LATEST BLOGS"
        sectionDescription="Explore our comprehensive collection of blogs covering fertility, IVF, pregnancy, women's health, surgical care, and more. Stay informed with expert insights, treatment guides, and inspiring stories."
        selectedCategory="all"
        blogs={getAllBlogs()}
        showAllCategories
        enablePagination
      />
    </>
  );
}
