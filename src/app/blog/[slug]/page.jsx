import Section from '@/app/Components/Section';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaCalendarAlt, FaClock, FaArrowLeft } from 'react-icons/fa';
import AccentHeading from '@/app/Components/AccentHeading';
import BlogFaqAccordion from '@/app/Components/BlogFaqAccordion';
import { extractFaqsFromBlogHtml } from '@/app/utils/blogFaqParser';
import blogsData from '@/app/data/blogs.json';
import { decodeRouteSlug } from '@/app/utils/blogsData';
import { getAssetPath } from '@/app/utils/assetPath';
import { accentHeadingsInHtml } from '@/app/utils/accentHeadingsInHtml';
import { getBlogPostMetadata } from '@/app/utils/blogSeo';
import doctorsData from '@/app/data/doctors-data.json';
import { getDoctorProfilePath } from '@/app/utils/doctorProfilePath';
import { PLACEHOLDER_BLOG_ARTICLES, getPlaceholderBlogBySlug } from '@/app/data/placeholderBlogs';

const MAIN_SITE_BASE = 'https://www.seedsofinnocens.com';

export async function generateStaticParams() {
  const realSlugs = (blogsData.blogs || []).map((blog) => ({ slug: blog.slug }));
  if (realSlugs.length > 0) return realSlugs;
  return PLACEHOLDER_BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug: rawSlug } = await params;
  const slug = decodeRouteSlug(rawSlug);
  const blog = (blogsData.blogs || []).find((item) => item.slug === slug);
  if (!blog) {
    const placeholder = getPlaceholderBlogBySlug(slug);
    if (placeholder) {
      return {
        title: `${placeholder.title} (Placeholder Preview) | Seeds of Innocence Surgical Centre`,
        description: placeholder.excerpt,
        robots: { index: false, follow: false },
      };
    }
    return { title: 'Blog Not Found | Seeds of Innocence Surgical Centre' };
  }
  return getBlogPostMetadata(blog);
}

const getCategoryRoute = (category = '') => {
  const categoryRouteMap = {
    'Treatment Guides': 'treatment-guides',
    "Women's Health": 'womens-health',
    "Men's Health": 'mens-health',
    Fertility: 'fertility',
    'IVF Process': 'ivf-process',
    Pregnancy: 'pregnancy',
    'Success Stories': 'success-stories',
    'Doctor Insights': 'doctor-insights',
    'News & Press': 'news-press',
    'Lifestyle & Fertility': 'fertility',
  };

  return (
    categoryRouteMap[category] ||
    String(category)
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/'/g, '')
  );
};

const BlogDetailPage = async ({ params }) => {
  const resolvedParams = await params;
  const slug = decodeRouteSlug(resolvedParams?.slug);

  const blog = (blogsData.blogs || []).find((b) => b.slug === slug);
  const placeholderArticle = !blog ? getPlaceholderBlogBySlug(slug) : null;

  if (!blog && placeholderArticle) {
    return (
      <div>
        <Section topSpaceLg="50" topSpaceMd="60" bottomSpaceLg="80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div style={{ marginBottom: '20px' }}>
                  <Link
                    href="/blogs"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#475569',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '15px',
                    }}
                  >
                    <FaArrowLeft style={{ fontSize: '13px' }} />
                    Back to Blogs
                  </Link>
                </div>

                <div
                  style={{
                    backgroundColor: '#fff7f9',
                    border: '1px solid #fed7de',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    marginBottom: '26px',
                    color: '#334155',
                    fontSize: '14px',
                    lineHeight: '1.6',
                  }}
                >
                  <strong style={{ color: '#df3655' }}>Editorial Placeholder Preview:</strong> This page uses the reusable article template for structural preview only. It is not published medical content and does not constitute medical advice.
                </div>

                {placeholderArticle.image && (
                  <div style={{ borderRadius: '16px', overflow: 'hidden', marginBottom: '26px' }}>
                    <Image
                      src={getAssetPath(placeholderArticle.image)}
                      alt={placeholderArticle.title}
                      width={1200}
                      height={560}
                      style={{ width: '100%', height: 'auto', maxHeight: '420px', objectFit: 'cover' }}
                      priority
                    />
                  </div>
                )}

                <span
                  style={{
                    display: 'inline-block',
                    padding: '5px 14px',
                    backgroundColor: '#fff1f3',
                    color: '#df3655',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700',
                    marginBottom: '14px',
                  }}
                >
                  {placeholderArticle.category} • {placeholderArticle.date}
                </span>

                <AccentHeading level={1} style={{ marginBottom: '16px' }}>
                  {placeholderArticle.title}
                </AccentHeading>

                <p style={{ fontSize: '16px', color: '#475569', lineHeight: '1.75', marginBottom: '28px' }}>
                  {placeholderArticle.excerpt}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '34px' }}>
                  {placeholderArticle.outlineSections.map((section) => (
                    <section
                      key={section.heading}
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '14px',
                        padding: '22px 24px',
                      }}
                    >
                      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>
                        {section.heading}
                      </h2>
                      <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.7', margin: 0 }}>
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>

                <div
                  style={{
                    backgroundColor: '#f5fafb',
                    border: '1px solid #d5ecef',
                    borderRadius: '14px',
                    padding: '24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                      Have Questions for a Specialist?
                    </h3>
                    <p style={{ fontSize: '14px', color: '#475569', margin: 0 }}>
                      Treatment suitability should always be discussed directly with a qualified doctor.
                    </p>
                  </div>
                  <Link
                    href="/book-an-appointment"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '12px 24px',
                      borderRadius: '30px',
                      backgroundColor: '#df3655',
                      color: '#ffffff',
                      fontWeight: '700',
                      textDecoration: 'none',
                      fontSize: '14px',
                    }}
                  >
                    Book an Appointment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </div>
    );
  }

  const doctor =
    blog && blog.author?.toLowerCase() !== 'admin'
      ? doctorsData.find(
          (d) => d.name?.toLowerCase().trim() === blog.author?.toLowerCase().trim(),
        )
      : null;
  const doctorHref = doctor ? `${MAIN_SITE_BASE}${getDoctorProfilePath(doctor)}` : null;

  if (!blog) {
    return (
      <div>
        <Section topSpaceLg="100" topSpaceMd="130" bottomSpaceLg="80">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 text-center">
                <h1>Blog Not Found</h1>
                <p>The blog you&apos;re looking for doesn&apos;t exist.</p>
                <Link
                  href="/blogs"
                  style={{
                    display: 'inline-block',
                    marginTop: '20px',
                    padding: '12px 24px',
                    backgroundColor: '#df3655',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '5px',
                    fontWeight: '600',
                  }}
                >
                  Back to Blogs
                </Link>
              </div>
            </div>
          </div>
        </Section>
      </div>
    );
  }

  const relatedBlogs = (blogsData.blogs || [])
    .filter((b) => b.category === blog.category && b.slug !== blog.slug)
    .slice(0, 3);

  const { beforeHtml, faqs, afterHtml } = extractFaqsFromBlogHtml(blog.content);

  return (
    <div>
      <Section topSpaceLg="50" topSpaceMd="60" bottomSpaceLg="80">
        <div className="container">
          {blog.image ? (
            <div className="row">
              <div className="col-12" style={{ marginBottom: '28px' }}>
                <div className="cs_blog_banner_image">
                  <Image
                    src={getAssetPath(blog.image)}
                    alt={blog.title}
                    width={1600}
                    height={800}
                    style={{ width: '100%', height: 'auto', objectFit: 'contain', objectPosition: 'top center' }}
                    className="cs_blog_banner_image_el"
                    priority
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 100vw, 1140px"
                  />
                </div>
              </div>
            </div>
          ) : null}

          <div className="row">
            <div className="col-lg-8">
              <div style={{ marginBottom: '24px', textAlign: 'left', display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
                <Link
                  href="/blogs"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#475569',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '15px',
                  }}
                >
                  <FaArrowLeft style={{ fontSize: '13px' }} />
                  All Blogs
                </Link>
                {blog.category && (
                  <Link
                    href={`/blogs/${getCategoryRoute(blog.category)}/`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#df3655',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '15px',
                    }}
                  >
                    Back to {blog.category} Blogs
                  </Link>
                )}
              </div>

              <article className="cs_blog_detail_article" style={{ overflow: 'hidden' }}>
                <div className="cs_blog_detail_content" style={{ padding: '0 0 40px', textAlign: 'center' }}>
                  {blog.category && (
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '6px 16px',
                        backgroundColor: '#df3655',
                        color: '#fff',
                        borderRadius: '20px',
                        fontSize: '13px',
                        fontWeight: '600',
                        marginBottom: '20px',
                      }}
                    >
                      {blog.category}
                    </div>
                  )}
                  <AccentHeading level={1} className="cs_ivf_content_heading cs_blog_title" style={{ marginBottom: '20px' }}>
                    {blog.title}
                  </AccentHeading>
                  <div
                    style={{
                      marginBottom: '30px',
                      paddingBottom: '10px',
                      borderBottom: '1px solid #e8e8e8',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '20px',
                        marginBottom: '10px',
                        justifyContent: 'center',
                      }}
                    >
                      {blog.date && (
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#666',
                            fontSize: '14px',
                          }}
                        >
                          <FaCalendarAlt style={{ fontSize: '14px', color: '#df3655' }} />
                          {blog.date}
                        </span>
                      )}
                      {blog.readTime && (
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#666',
                            fontSize: '14px',
                          }}
                        >
                          <FaClock style={{ fontSize: '14px', color: '#df3655' }} />
                          {blog.readTime}
                        </span>
                      )}
                    </div>
                    {blog.author ? (
                      <div
                        style={{
                          backgroundColor: '#ffeaf0',
                          borderRadius: '12px',
                          padding: '20px',
                          marginBottom: '30px',
                          textAlign: 'left',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '20px',
                        }}
                      >
                        {doctor && (
                          <div style={{ flexShrink: 0 }}>
                            <a href={doctorHref} target="_blank" rel="noopener noreferrer">
                              <Image
                                src={getAssetPath(doctor.image)}
                                alt={doctor.name}
                                width={80}
                                height={80}
                                style={{ borderRadius: '8px', objectFit: 'cover' }}
                              />
                            </a>
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: '700', color: '#df3655', fontSize: '16px', marginBottom: '8px' }}>
                            Author
                          </div>
                          {doctor ? (
                            <>
                              <div style={{ marginBottom: '4px' }}>
                                <a
                                  href={doctorHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: '#072e91', fontWeight: '700', textDecoration: 'none', fontSize: '15px' }}
                                >
                                  {blog.author}
                                </a>
                              </div>
                              <div style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
                                {[
                                  doctor.qualification,
                                  doctor.experience ? doctor.experience + ' Experience' : null,
                                ]
                                  .filter(Boolean)
                                  .join(' | ')}
                              </div>
                            </>
                          ) : (
                            <div style={{ color: '#072e91', fontWeight: '700', fontSize: '15px' }}>
                              {blog.author}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div
                    className="blog-content cs_blog_body"
                    style={{
                      fontSize: '16px',
                      lineHeight: '1.8',
                      color: '#333',
                      marginBottom: faqs.length > 0 ? '10px' : '30px',
                      textAlign: 'left',
                      maxWidth: '100%',
                    }}
                    dangerouslySetInnerHTML={{ __html: accentHeadingsInHtml(beforeHtml) }}
                  />

                  {faqs.length > 0 && (
                    <div className="cs_blog_faq_section" style={{ marginTop: '35px', marginBottom: '35px' }}>
                      <h3
                        className="cs_ivf_content_heading cs_blog_body_heading"
                        style={{ textAlign: 'left', marginBottom: '20px' }}
                      >
                        <span className="cs_heading_accent_start">Frequently Asked</span>{' '}
                        <span>Questions</span>
                      </h3>
                      <BlogFaqAccordion faqs={faqs} />
                    </div>
                  )}

                  {afterHtml && (
                    <div
                      className="blog-content cs_blog_body"
                      style={{
                        fontSize: '16px',
                        lineHeight: '1.8',
                        color: '#333',
                        marginBottom: '30px',
                        textAlign: 'left',
                        maxWidth: '100%',
                      }}
                      dangerouslySetInnerHTML={{ __html: accentHeadingsInHtml(afterHtml) }}
                    />
                  )}

                  <style>
                    {`
                      .cs_blog_body a {
                        color: #072f92;
                        font-weight: 700;
                      }
                      .cs_blog_body a:hover {
                        color: #df3655;
                      }
                    `}
                  </style>
                </div>
              </article>
            </div>

            <div className="col-lg-4">
              <div className="cs_sidebar_sticky_wrapper">
                <div className="cs_appointment_card" style={{ marginBottom: '30px' }}>
                  <AccentHeading level={3} className="cs_sidebar_heading">Need Help?</AccentHeading>
                  <p>
                    Our surgical &amp; fertility specialists are here to guide you with minimally invasive care.
                  </p>
                  <Link href="/#contact-us" className="cs_btn cs_style_1 cs_appointment_btn">
                    Book Appointment
                  </Link>
                </div>

                {relatedBlogs.length > 0 && (
                  <div
                    style={{
                      backgroundColor: '#fff',
                      borderRadius: '12px',
                      padding: '30px',
                      boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <AccentHeading
                      level={3}
                      className="cs_sidebar_heading"
                      style={{
                        fontSize: '22px',
                        fontWeight: '700',
                        marginBottom: '20px',
                        paddingBottom: '15px',
                        borderBottom: '2px solid #df3655',
                      }}
                    >
                      Related Blogs
                    </AccentHeading>
                    <div className="cs_related_blog_list">
                      {relatedBlogs.map((relatedBlog) => (
                        <Link
                          key={relatedBlog.id || relatedBlog.slug}
                          href={`/blog/${relatedBlog.slug}/`}
                          className="cs_related_blog_item"
                        >
                          {relatedBlog.image ? (
                            <div className="cs_related_blog_banner">
                              <Image
                                src={getAssetPath(relatedBlog.image)}
                                alt={relatedBlog.title}
                                width={640}
                                height={320}
                                className="cs_related_blog_banner_el"
                                sizes="(max-width: 991px) 100vw, 360px"
                              />
                            </div>
                          ) : null}
                          <div className="cs_related_blog_copy">
                            <h4>{relatedBlog.title}</h4>
                            <p>{relatedBlog.date}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default BlogDetailPage;
