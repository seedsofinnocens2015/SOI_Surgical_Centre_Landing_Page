import { notFound } from 'next/navigation';
import BlogsCategoryPage from '@/app/Components/BlogsCategoryPage';
import SeoRawHead from '@/app/Components/SeoRawHead';
import { getBlogCategoryMetadata } from '@/app/utils/blogSeo';
import { getBlogsForCategory } from '@/app/utils/blogsData';

const CATEGORY_CONFIG = {
  fertility: {
    pageTitle: 'Fertility Blogs',
    sectionTitle: 'Fertility Blogs',
    sectionDescription:
      'Comprehensive articles about fertility, conception, reproductive health, and everything you need to know about your fertility journey.',
    backgroundImage: '/assets/img/FertilityBlogs.webp',
  },
  'ivf-process': {
    pageTitle: 'IVF Process Blogs',
    sectionTitle: 'IVF Process Blogs',
    sectionDescription:
      'Detailed guides and articles about the IVF treatment process, procedures, and what to expect at each stage of your journey.',
    backgroundImage: '/assets/img/IVFProcessBlogs.webp',
  },
  pregnancy: {
    pageTitle: 'Pregnancy Blogs',
    sectionTitle: 'Pregnancy Blogs',
    sectionDescription:
      'Trusted guidance on pregnancy, prenatal care, and healthy motherhood from fertility experts.',
    backgroundImage: '/assets/img/PregnancyBlogs.webp',
  },
  'mens-health': {
    pageTitle: "Men's Health Blogs",
    sectionTitle: "Men's Health Blogs",
    sectionDescription:
      'Practical insights on male fertility, reproductive health, and treatment pathways.',
    backgroundImage: '/assets/img/MenHealthBlogs.webp',
  },
  'womens-health': {
    pageTitle: "Women's Health Blogs",
    sectionTitle: "Women's Health Blogs",
    sectionDescription:
      "Helpful information on women's reproductive health, hormonal balance, and fertility wellness.",
    backgroundImage: '/assets/img/WomenHealthBlogs.webp',
  },
  'treatment-guides': {
    pageTitle: 'Treatment Guides',
    sectionTitle: 'Treatment Guides',
    sectionDescription:
      'Step-by-step fertility and surgical treatment guides to help you understand procedures, timelines, and outcomes.',
    backgroundImage: '/assets/img/TreatmentGuidesBlog.webp',
  },
  'success-stories': {
    pageTitle: 'Success Stories',
    sectionTitle: 'Success Stories',
    sectionDescription:
      'Real patient journeys and inspiring stories of hope, resilience, and parenthood.',
    backgroundImage: '/assets/img/Top-Header.webp',
  },
  'doctor-insights': {
    pageTitle: 'Doctor Insights',
    sectionTitle: 'Doctor Insights',
    sectionDescription:
      'Expert perspectives and practical advice from experienced fertility and gynaecological specialists.',
    backgroundImage: '/assets/img/DoctorInsightsBlog.webp',
  },
  'news-press': {
    pageTitle: 'News & Press',
    sectionTitle: 'Latest News & Press Releases',
    sectionDescription:
      'Stay updated with the latest news, achievements, and press releases from Seeds of Innocens.',
    backgroundImage: '/assets/img/Top-Header.webp',
    showMediaInquiry: true,
  },
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_CONFIG).map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const config = CATEGORY_CONFIG[category];
  if (!config) {
    return { title: 'Blogs | Seeds of Innocence Surgical Centre' };
  }
  return getBlogCategoryMetadata(category, {
    title: config.pageTitle,
    description: config.sectionDescription,
  });
}

export default async function BlogCategoryRoutePage({ params }) {
  const { category } = await params;
  const config = CATEGORY_CONFIG[category];
  if (!config) {
    notFound();
  }

  return (
    <>
      <SeoRawHead pageUrl={`/blogs/${category}`} />
      <BlogsCategoryPage
        pageTitle={config.pageTitle}
        sectionTitle={config.sectionTitle}
        sectionDescription={config.sectionDescription}
        selectedCategory={category}
        blogs={getBlogsForCategory(category)}
        backgroundImage={config.backgroundImage}
        showMediaInquiry={Boolean(config.showMediaInquiry)}
        enablePagination
      />
    </>
  );
}
