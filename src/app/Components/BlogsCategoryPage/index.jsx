"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import AccentHeading from '@/app/Components/AccentHeading';
import { FaArrowRight, FaCalendarAlt, FaClock, FaTag } from 'react-icons/fa';
import { getAssetPathClient } from '@/app/utils/assetPath';
import doctorsData from '@/app/data/doctors-data.json';
import { getDoctorProfilePath } from '@/app/utils/doctorProfilePath';
import { PLACEHOLDER_BLOG_ARTICLES } from '@/app/data/placeholderBlogs';

const MAIN_SITE_BASE = 'https://www.seedsofinnocens.com';

const categoryRoutes = {
  fertility: '/blogs/fertility',
  'ivf-process': '/blogs/ivf-process',
  pregnancy: '/blogs/pregnancy',
  'mens-health': '/blogs/mens-health',
  'womens-health': '/blogs/womens-health',
  'treatment-guides': '/blogs/treatment-guides',
  'success-stories': '/blogs/success-stories',
  'doctor-insights': '/blogs/doctor-insights',
  'news-press': '/blogs/news-press',
};

const categoryFilters = {
  fertility: ['Fertility', 'Lifestyle & Fertility'],
  'ivf-process': ['IVF Process'],
  pregnancy: ['Pregnancy'],
  'mens-health': ["Men's Health"],
  'womens-health': ["Women's Health"],
  'treatment-guides': ['Treatment Guides', 'Treatment Guide'],
  'doctor-insights': ['Doctor Insights', 'Doctor Insight'],
  'news-press': ['News & Press'],
};

function isHindi(item) {
  return /[\u0900-\u097F]/.test(String(item?.title || '')) || /[\u0900-\u097F]/.test(String(item?.category || ''));
}

function getPaginationItems(totalPages, currentPage) {
  const pageNumbers = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const orderedPages = [...pageNumbers]
    .filter((pageNumber) => pageNumber >= 1 && pageNumber <= totalPages)
    .sort((a, b) => a - b);

  return orderedPages.flatMap((pageNumber, index) => {
    const previousPage = orderedPages[index - 1];
    return index > 0 && pageNumber - previousPage > 1
      ? [`ellipsis-${previousPage}-${pageNumber}`, pageNumber]
      : [pageNumber];
  });
}

export default function BlogsCategoryPage({
  pageTitle,
  sectionTitle,
  sectionDescription,
  selectedCategory,
  blogs = [],
  backgroundImage = '/assets/img/Top-Header.webp',
  showMediaInquiry = false,
  showAllCategories = false,
  enablePagination = false,
}) {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [currentCategory, setCurrentCategory] = useState(selectedCategory || 'all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    const categoryFilteredBlogs = currentCategory === 'all'
      ? blogs
      : blogs.filter((blog) => categoryFilters[currentCategory]?.includes(blog.category));
    if (selectedLanguage === 'all') return categoryFilteredBlogs;
    if (selectedLanguage === 'hindi') return categoryFilteredBlogs.filter((blog) => isHindi(blog));
    return categoryFilteredBlogs.filter((blog) => !isHindi(blog));
  }, [blogs, currentCategory, selectedLanguage]);

  const blogsPerPage = 12;
  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / blogsPerPage));
  const visibleBlogs = enablePagination
    ? filteredBlogs.slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage)
    : filteredBlogs;
  const paginationItems = getPaginationItems(totalPages, currentPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [currentCategory, selectedLanguage]);

  return (
    <div>
      <Section className={'cs_page_heading cs_bg_filed cs_center'} backgroundImage={backgroundImage}>
        <PageHeading data={{ title: pageTitle, formType: 'surgical', hideStatsGrid: true }} />
      </Section>

      <Section topSpaceLg="50" topSpaceMd="60" bottomSpaceLg="50" bottomSpaceMd="60">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="mb-5" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <AccentHeading style={{ marginBottom: '20px' }}>{sectionTitle}</AccentHeading>
                  <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.8' }}>{sectionDescription}</p>
                </div>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  <div style={{ minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Select Category</label>
                    <select
                      value={currentCategory}
                      onChange={(e) => {
                        const category = e.target.value;
                        setCurrentCategory(category);
                        if (!showAllCategories && categoryRoutes[category]) router.push(categoryRoutes[category]);
                      }}
                      style={{ width: '100%', padding: '10px 15px', border: '1px solid #e8e8e8', borderRadius: '8px', fontSize: '15px', backgroundColor: '#fff', cursor: 'pointer' }}
                    >
                      {showAllCategories && <option value="all">All Categories</option>}
                      <option value="fertility">Fertility</option>
                      <option value="ivf-process">IVF Process</option>
                      <option value="pregnancy">Pregnancy</option>
                      <option value="mens-health">Men&apos;s Health</option>
                      <option value="womens-health">Women&apos;s Health</option>
                      <option value="treatment-guides">Treatment Guides</option>
                      <option value="doctor-insights">Doctor Insights</option>
                    </select>
                  </div>
                  <div style={{ minWidth: '150px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Language</label>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      style={{ width: '100%', padding: '10px 15px', border: '1px solid #e8e8e8', borderRadius: '8px', fontSize: '15px', backgroundColor: '#fff', cursor: 'pointer' }}
                    >
                      <option value="all">All</option>
                      <option value="english">English</option>
                      <option value="hindi">Hindi</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {visibleBlogs.length === 0 ? (
            <>
              <div
                style={{
                  backgroundColor: '#fff7f9',
                  border: '1px solid #fed7de',
                  borderRadius: '14px',
                  padding: '20px 24px',
                  marginBottom: '28px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ flex: '1 1 380px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: '#df3655', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                    Placeholder Article Previews — Pending Editorial Approval
                  </div>
                  <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                    No published articles have been added to <code>blogs.json</code> yet. The preview cards below demonstrate the reusable article layout and will be replaced automatically once approved articles are added.
                  </p>
                </div>
                <Link
                  href="/book-an-appointment"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px 22px',
                    borderRadius: '30px',
                    backgroundColor: '#df3655',
                    color: '#ffffff',
                    fontWeight: '700',
                    textDecoration: 'none',
                    fontSize: '14px',
                  }}
                >
                  Book Consultation
                </Link>
              </div>

              <div className="row cs_gap_y_30" style={{ gap: '30px 0' }}>
                {PLACEHOLDER_BLOG_ARTICLES.map((article) => (
                  <div key={article.slug} className="col-lg-4 col-md-6">
                    <article
                      className="cs_blog_card cs_style_1"
                      style={{
                        height: '100%',
                        backgroundColor: '#fff',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px dashed #e2e8f0',
                        boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Link href={`/blog/${article.slug}/`} className="cs_blog_img">
                        <Image
                          src={getAssetPathClient(article.image)}
                          alt={article.title}
                          width={800}
                          height={400}
                          style={{ width: '100%', height: '210px', objectFit: 'cover' }}
                          loading="lazy"
                        />
                      </Link>
                      <div className="cs_blog_info" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '11px', fontWeight: '700', color: '#df3655', backgroundColor: '#fff1f3', padding: '4px 10px', borderRadius: '14px' }}>
                            Placeholder Preview
                          </span>
                          <span style={{ fontSize: '12px', color: '#64748b' }}>{article.category}</span>
                        </div>
                        <Link href={`/blog/${article.slug}/`} style={{ textDecoration: 'none' }}>
                          <h3 className="cs_blog_title" style={{ fontSize: '20px', marginBottom: '12px', color: '#1a1a1a', fontWeight: '700', lineHeight: '1.4' }}>
                            {article.title}
                          </h3>
                        </Link>
                        <p className="cs_blog_subtitle" style={{ lineHeight: '1.7', color: '#64748b', marginBottom: '18px', fontSize: '14.5px', flex: 1 }}>
                          {article.excerpt}
                        </p>
                        <div style={{ paddingTop: '16px', borderTop: '1px solid #f0f0f0', marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '12px', color: '#94a3b8' }}>{article.readTime}</span>
                          <Link href={`/blog/${article.slug}/`} style={{ color: 'var(--accent-color)', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                            Preview Template <FaArrowRight style={{ fontSize: '12px' }} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </>
          ) : (
          <div className="row cs_gap_y_30" style={{ gap: '30px 0' }}>
            {visibleBlogs.map((blog, index) => {
              const doctor = !showMediaInquiry && blog.author?.toLowerCase() !== 'admin'
                ? doctorsData.find(d => d.name?.toLowerCase().trim() === blog.author?.toLowerCase().trim())
                : null;
              const doctorHref = doctor ? `${MAIN_SITE_BASE}${getDoctorProfilePath(doctor)}` : null;

              return (
                <div key={blog.link || index} className="col-lg-4 col-md-6">
                  <div style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <div className="cs_blog_card cs_style_1" style={{ height: '100%', backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e8e8e8', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column' }}>
                      {blog.image ? (
                        <Link href={blog.link} className="cs_blog_img">
                          <Image
                            src={getAssetPathClient(blog.image)}
                            alt={blog.title}
                            width={800}
                            height={400}
                            className="cs_blog_img_el"
                            style={{ width: '100%', height: 'auto', objectFit: 'contain', objectPosition: 'top center' }}
                            loading="lazy"
                            sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 400px"
                          />
                        </Link>
                      ) : null}
                      <div className="cs_blog_info" style={{ padding: '30px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div className="cs_blog_meta mb-3" style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '13px', color: '#999', flexWrap: 'wrap' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaCalendarAlt style={{ fontSize: '12px' }} />{blog.date}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaClock style={{ fontSize: '12px' }} />{blog.readTime}</span>
                        </div>

                        {!showMediaInquiry && (
                          <div style={{ backgroundColor: '#ffeaf0', borderRadius: '8px', padding: '10px 15px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                            {doctor && (
                              <div style={{ flexShrink: 0 }}>
                                <a href={doctorHref} target="_blank" rel="noopener noreferrer">
                                  <Image
                                    src={getAssetPathClient(doctor.image)}
                                    alt={doctor.name}
                                    width={45}
                                    height={45}
                                    style={{ borderRadius: '6px', objectFit: 'cover' }}
                                  />
                                </a>
                              </div>
                            )}
                            <div>
                              <div style={{ fontWeight: '700', color: '#1a1a1a', fontSize: '12px', marginBottom: '2px' }}>Author</div>
                              {doctor ? (
                                <>
                                  <a href={doctorHref} target="_blank" rel="noopener noreferrer" style={{ color: '#008b8b', fontWeight: '700', textDecoration: 'none', fontSize: '13px', display: 'block' }}>
                                    {blog.author}
                                  </a>
                                  <div style={{ color: '#666', fontSize: '11px', lineHeight: '1.4', marginTop: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {[doctor.qualification, doctor.subtitle, doctor.experience ? doctor.experience + ' Experience' : null, doctor.location].filter(Boolean).join(' | ')}
                                  </div>
                                </>
                              ) : (
                                <div style={{ color: '#008b8b', fontWeight: '700', fontSize: '13px' }}>{blog.author}</div>
                              )}
                            </div>
                          </div>
                        )}

                        <Link href={blog.link} style={{ textDecoration: 'none' }}>
                          <h3 className="cs_blog_title" style={{ fontSize: '22px', marginBottom: '15px', color: '#1a1a1a', fontWeight: '600', lineHeight: '1.4', minHeight: '66px' }}>{blog.title}</h3>
                        </Link>
                        <p className="cs_blog_subtitle" style={{ lineHeight: '1.8', color: '#666', marginBottom: '20px', fontSize: '15px', flex: 1 }}>{blog.excerpt}</p>

                        <div style={{ display: 'flex', justifyContent: showMediaInquiry ? 'space-between' : 'flex-end', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid #f0f0f0', marginTop: 'auto' }}>
                          {showMediaInquiry && (
                            <span style={{ fontSize: '14px', color: '#999', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <FaTag style={{ fontSize: '12px' }} />
                              {blog.type || blog.category}
                            </span>
                          )}
                          <Link href={blog.link} style={{ color: 'var(--accent-color)', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                            Read More <FaArrowRight style={{ fontSize: '12px' }} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          )}

          {enablePagination && totalPages > 1 && (
            <nav aria-label="Blog pagination" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '50px' }}>
              {currentPage > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage(currentPage - 1);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  style={{ minWidth: '88px', height: '42px', padding: '0 17px', borderRadius: '21px', border: '1px solid #e8e8e8', color: '#555', backgroundColor: '#fff', fontWeight: '600' }}
                >
                  Previous
                </button>
              )}
              {paginationItems.map((item) => (
                typeof item === 'string' ? (
                  <span key={item} aria-hidden="true" style={{ width: '28px', textAlign: 'center', color: '#999', letterSpacing: '2px' }}>•••</span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setCurrentPage(item);
                      window.scrollTo({ top: 320, behavior: 'smooth' });
                    }}
                    aria-current={item === currentPage ? 'page' : undefined}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', fontWeight: '600', border: item === currentPage ? '1px solid var(--accent-color)' : '1px solid #e8e8e8', backgroundColor: item === currentPage ? 'var(--accent-color)' : '#fff', color: item === currentPage ? '#fff' : '#555', boxShadow: item === currentPage ? '0 5px 12px rgba(223, 54, 85, 0.22)' : 'none' }}
                  >
                    {item}
                  </button>
                )
              ))}
              {currentPage < totalPages && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage(currentPage + 1);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  style={{ minWidth: '72px', height: '42px', padding: '0 17px', borderRadius: '21px', border: '1px solid #e8e8e8', color: '#555', backgroundColor: '#fff', fontWeight: '600' }}
                >
                  Next
                </button>
              )}
            </nav>
          )}

          {showMediaInquiry && (
            <div className="row" style={{ marginTop: '50px' }}>
              <div className="col-lg-10 mx-auto">
                <div style={{ padding: '40px', backgroundColor: '#f8f9fa', borderRadius: '12px', border: '1px solid #e8e8e8' }}>
                  <AccentHeading level={3} style={{ marginBottom: '15px', fontSize: '24px' }}>Media Inquiries</AccentHeading>
                  <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8', marginBottom: '20px' }}>
                    For media inquiries, press releases, or interview requests, please contact our media relations team.
                  </p>
                  <p style={{ fontSize: '16px', color: '#333', fontWeight: '600' }}>
                    <a href="mailto:surgicalcentre@seedsofinnocence.com" style={{ color: 'var(--accent-color)', textDecoration: 'none' }}>surgicalcentre@seedsofinnocence.com</a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
