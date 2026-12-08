import Image from 'next/image';
import Link from 'next/link';
import { FaLocationDot, FaSuitcase } from 'react-icons/fa6';
import AccentHeading from '@/app/Components/AccentHeading';
import FAQAccordion from '@/app/Components/FAQAccordion';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import SeoRawHead from '@/app/Components/SeoRawHead';
import { getAssetPath } from '@/app/utils/assetPath';
import {
  fetchResolvedSeo,
  toKeywords,
  toRobots,
  sanitizeOpenGraphType,
  withoutEmptyValues,
} from '@/app/utils/seoMetadata';
import surgicalCenterData from '@/app/data/surgicalCenterData.json';
import {
  SURGICAL_FACILITIES,
  SURGICAL_SPECIALTIES,
} from '@/app/data/surgicalConstants';
import { getSurgicalDoctorsData } from '@/app/data/surgicalDoctorsData';
import { getSurgicalCentresList } from '@/app/data/surgicalCentresData';
import styles from './surgicalCenter.module.scss';
import SurgicalConsultationModal from './SurgicalConsultationModal';
import SurgicalContactSection from './SurgicalContactSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const fallbackTitle = surgicalCenterData?.seo?.title
    ? `${surgicalCenterData.seo.title} | Advanced Gynecological Surgery`
    : 'Seeds of Innocence Surgical Centre | Advanced Laparoscopic & Hysteroscopic Surgery';
  const fallbackDesc =
    surgicalCenterData?.seo?.description ||
    'Seeds of Innocence (SOI) Surgical Centre offers laparoscopic, hysteroscopic, urogynecology, obstetric, and preventive gynecological care.';
  const canonicalUrl = 'https://soisurgicalcentre.seedsofinnocens.com/';

  const seo = await fetchResolvedSeo('/seeds-of-innocens-surgical-center').catch(() => null);

  const title = seo?.pageTitle || fallbackTitle;
  const description = seo?.metaDescription || fallbackDesc;
  const keywords = seo?.metaKeyword ? toKeywords(seo.metaKeyword) : undefined;
  const robots = seo?.robot
    ? toRobots(seo.robot)
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      };

  const ogImage = seo?.ogImage || seo?.itemImage || seo?.twitterImageSrc || '';
  const openGraphImages = ogImage
    ? [{ url: ogImage }]
    : [
        {
          url: '/assets/img/Services/OpenSurgery.webp',
          width: 1200,
          height: 630,
          alt: 'Seeds of Innocence Surgical Centre',
        },
      ];

  const twitterImages = seo?.twitterImageSrc
    ? [seo.twitterImageSrc]
    : ogImage
      ? [ogImage]
      : ['/assets/img/Services/OpenSurgery.webp'];

  return {
    metadataBase: new URL('https://soisurgicalcentre.seedsofinnocens.com'),
    title: {
      absolute: title,
    },
    description,
    keywords,
    robots,
    alternates: withoutEmptyValues({
      canonical: seo?.canonical || canonicalUrl,
      languages: seo?.alternate ? { 'x-default': seo.alternate } : undefined,
    }),
    authors: seo?.author ? [{ name: seo.author }] : [{ name: 'Seeds of Innocence' }],
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: seo?.ogUrl || seo?.canonical || canonicalUrl,
      siteName: seo?.ogSiteName || 'Seeds of Innocence Surgical Centre',
      locale: seo?.ogLocale || 'en_IN',
      type: sanitizeOpenGraphType(seo?.ogType) || 'website',
      images: openGraphImages,
    },
    twitter: {
      card: seo?.twitterCard || 'summary_large_image',
      site: seo?.twitterSite || undefined,
      creator: seo?.twitterCreator || undefined,
      title: seo?.twitterTitle || seo?.ogTitle || title,
      description: seo?.twitterDescription || seo?.ogDescription || description,
      images: twitterImages,
    },
    other: withoutEmptyValues({
      news_keywords: seo?.newsKeywords || undefined,
      abstract: seo?.abstract || undefined,
      'DC.source': seo?.dcSource || undefined,
      'DC.title': seo?.dcTitle || undefined,
      'DC.subject': seo?.dcKeywords || undefined,
      'DC.description': seo?.dcDescription || undefined,
      copyright: seo?.copyright || undefined,
    }),
  };
}

const OVERVIEW_PILLARS = [
  'Minimally Invasive Keyhole & Hysteroscopic Focus',
  'Fertility-Conscious Surgical Planning',
  'Dedicated Care Coordination & Counseling',
  'Multidisciplinary Gynecological & Obstetric Support',
];

export default function SurgicalCenterSubdomainPage() {
  const { hero, about, journey, faqs } = surgicalCenterData;
  const { leadDoctors } = getSurgicalDoctorsData();
  const surgicalCentres = getSurgicalCentresList();

  return (
    <>
      <SeoRawHead pageUrl="/seeds-of-innocens-surgical-center" />
      <main className={styles.page} id="home">
        {/* 1. Hero Section with Surgical Centre Introduction & Appointment Form */}
        <Section
          className="cs_page_heading cs_bg_filed cs_center"
          backgroundImage={hero.backgroundImage}
        >
          <div id="hero-form" style={{ width: '100%' }}>
            <PageHeading
              data={{
                uspTitle: hero.title,
                formType: 'surgical',
                hideStatsGrid: true,
              }}
            />
          </div>
        </Section>

        {/* 2. Centre Overview */}
        <Section className={styles.heroIntro} topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="55" bottomSpaceMd="65">
          <div className="container">
            <AccentHeading level={1} className={styles.centerHeading}>
              Seeds of Innocence Surgical Centre Overview
            </AccentHeading>
            <p>
              {about?.paragraphs?.[0] ||
                'Seeds of Innocence Surgical Centre provides specialized gynecological, hysteroscopic, laparoscopic, obstetric, and preventive women’s health services with an emphasis on patient safety, clinical clarity, and fertility-conscious care.'}
            </p>
            <div className="row cs_gap_y_20">
              {OVERVIEW_PILLARS.map((item) => (
                <div className="col-lg-3 col-md-6" key={item}>
                  <div className={styles.statCard}>{item}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <div className={styles.inlineActionRow} style={{ justifyContent: 'center' }}>
                <Link href="/book-an-appointment" className={styles.primaryPillBtn}>
                  Book an Appointment
                </Link>
                <Link href="/about-us" className={styles.secondaryPillBtn}>
                  Learn About Our Centre
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* 3. Five Specialty Highlights Linking to Their Pages */}
        <section id="specialties" style={{ scrollMarginTop: '85px' }}>
          <Section className={styles.softSection} topSpaceLg="70" topSpaceMd="85" bottomSpaceLg="70" bottomSpaceMd="85">
            <div className="container">
              <div className={styles.sectionBadgeWrapper}>
                <span className={styles.sectionBadge}>Our Five Specialties</span>
                <h2 className={styles.aboutMainTitle}>
                  Specialized Women&apos;s <span className="cs_accent_color">Surgical Care</span>
                </h2>
                <p className={styles.aboutMainSubtitle}>
                  Explore our five dedicated gynecological and surgical departments. Treatment suitability is evaluated individually with a qualified specialist.
                </p>
              </div>

              <div className="row cs_gap_y_30">
                {SURGICAL_SPECIALTIES.map((specialty, index) => (
                  <div
                    className={index < 3 ? 'col-lg-4 col-md-6' : 'col-lg-6 col-md-6'}
                    key={specialty.slug}
                  >
                    <article className={styles.specialtyOverviewCard}>
                      <div className={styles.specialtyOverviewImage}>
                        <Image
                          src={getAssetPath(specialty.image)}
                          alt={specialty.title}
                          width={560}
                          height={320}
                          sizes="(max-width: 767px) 100vw, 33vw"
                        />
                      </div>
                      <div className={styles.specialtyOverviewBody}>
                        <span className={styles.relatedBadge}>{specialty.badge}</span>
                        <h3>{specialty.title}</h3>
                        <p>{specialty.summary}</p>
                        <ul>
                          {specialty.procedures.slice(0, 4).map((proc) => (
                            <li key={proc.id}>{proc.title}</li>
                          ))}
                          {specialty.procedures.length > 4 && (
                            <li>+{specialty.procedures.length - 4} more procedures</li>
                          )}
                        </ul>
                        <div style={{ marginTop: 'auto' }}>
                          <Link href={specialty.href} className={styles.learnMore}>
                            Explore {specialty.shortTitle} →
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              <div className="text-center mt-5">
                <Link href="/services" className={styles.primaryPillBtn}>
                  View All Services &amp; Procedures
                </Link>
              </div>
            </div>
          </Section>
        </section>

        {/* 4. Doctor Highlights Linking to Doctors */}
        {leadDoctors.length > 0 && (
          <Section topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
            <div className="container">
              <div className={styles.sectionBadgeWrapper}>
                <span className={styles.sectionBadge}>Clinical Leadership</span>
                <h2 className={styles.aboutMainTitle}>
                  Meet Our <span className="cs_accent_color">Specialists</span>
                </h2>
                <p className={styles.aboutMainSubtitle}>
                  Experienced gynecologists, fertility specialists, and endoscopic surgeons guiding patient-centred care.
                </p>
              </div>

              <div className={`row cs_gap_y_35 ${styles.leadershipList}`}>
                {leadDoctors.map((leader) => (
                  <div className="col-12" key={leader.slug}>
                    <div className={styles.leaderRowCard}>
                      <div className={styles.leaderPortraitWrapper}>
                        <Image
                          src={getAssetPath(leader.image)}
                          alt={leader.name}
                          width={280}
                          height={350}
                          className={styles.leaderPortraitImg}
                          loading="lazy"
                        />
                      </div>
                      <div className={styles.leaderContent}>
                        <div className={styles.leaderHeader}>
                          <div className={styles.leaderTitleArea}>
                            <h3>
                              <Link href={`/doctors#${leader.slug}`}>{leader.name}</Link>
                            </h3>
                            <div className={styles.leaderRole}>{leader.role}</div>
                            {leader.qualification && (
                              <div className={styles.leaderDegrees}>{leader.qualification}</div>
                            )}
                          </div>

                          <div className={styles.leaderMeta}>
                            {leader.experience && (
                              <span>
                                <FaSuitcase aria-hidden="true" />
                                {leader.experience}
                              </span>
                            )}
                            {leader.location && (
                              <span>
                                <FaLocationDot aria-hidden="true" />
                                {leader.location}
                              </span>
                            )}
                          </div>
                        </div>

                        {leader.bio?.[0] && <p className={styles.leaderBio}>{leader.bio[0]}</p>}

                        <div className="mt-3">
                          <Link href={`/doctors#${leader.slug}`} className={styles.learnMore}>
                            View Doctor Profile →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-4">
                <Link href="/doctors" className={styles.secondaryPillBtn}>
                  View All Doctors
                </Link>
              </div>
            </div>
          </Section>
        )}

        {/* 5. Facilities & Infrastructure Section */}
        <Section className={styles.journeySection} topSpaceLg="65" topSpaceMd="80" bottomSpaceLg="65" bottomSpaceMd="80">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Facilities &amp; Infrastructure</span>
              <h2 className={styles.aboutMainTitle}>
                Designed for Safe, <span className="cs_accent_color">Patient-Centred Care</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Modern surgical setups and coordinated clinical workflows supporting diagnostic, daycare, and inpatient gynecological procedures.
              </p>
            </div>
            <div className="row cs_gap_y_30">
              {SURGICAL_FACILITIES.map((facility, idx) => (
                <div className="col-lg-3 col-md-6" key={facility.title}>
                  <article className={styles.journeyCard}>
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Patient Care Journey */}
        {journey?.steps?.length > 0 && (
          <Section topSpaceLg="65" topSpaceMd="80" bottomSpaceLg="55" bottomSpaceMd="70">
            <div className="container">
              <AccentHeading className={styles.centerHeading}>
                {journey.heading}
              </AccentHeading>
              <div className="row cs_gap_y_30">
                {journey.steps.map((step) => (
                  <div className="col-lg-3 col-md-6" key={step.number}>
                    <article className={styles.journeyCard} style={{ border: '1px solid #e2e8f0' }}>
                      <span>{step.number}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        )}

        {/* 7. Appointment CTA Banner */}
        <Section topSpaceLg="30" topSpaceMd="40" bottomSpaceLg="55" bottomSpaceMd="65">
          <div className="container">
            <div className={styles.cta}>
              <div>
                <h2>Schedule Your Surgical Consultation</h2>
                <p>
                  Discuss your symptoms, imaging reports, or second-opinion questions directly with a qualified specialist at your preferred centre.
                </p>
                <p className={styles.supportingText}>
                  Note: Specific procedures and treatment suitability are determined only after clinical evaluation.
                </p>
              </div>
              <div className={styles.ctaButtonGroup}>
                <Link
                  href="/book-an-appointment"
                  className={styles.ctaButton}
                  style={{ textDecoration: 'none', display: 'inline-block' }}
                >
                  Book an Appointment
                </Link>
                <SurgicalConsultationModal buttonText="Quick Enquiry" />
              </div>
            </div>
          </div>
        </Section>

        {/* 8. Centres Overview Links */}
        <Section className={styles.softSection} topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="55" bottomSpaceMd="65">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Our Centres</span>
              <h2 className={styles.aboutMainTitle}>
                Accessible Surgical <span className="cs_accent_color">Centre Locations</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                View addresses, contact details, and consultation availability across our centre network.
              </p>
            </div>
            <div className="row cs_gap_y_20">
              {surgicalCentres.map((centre) => (
                <div className="col-lg-3 col-md-4 col-sm-6" key={centre.id}>
                  <Link
                    href={`/centres#${centre.id}`}
                    className={styles.relatedSpecialtyCard}
                    style={{ padding: '20px' }}
                  >
                    <span className={styles.relatedBadge}>
                      {centre.isVerified ? 'Verified Centre' : 'Details Pending'}
                    </span>
                    <h3 style={{ fontSize: '17px', marginBottom: '6px' }}>{centre.displayName}</h3>
                    <p style={{ fontSize: '13px', marginBottom: '10px' }}>
                      {centre.isVerified
                        ? centre.address
                        : 'Centre address and contact details pending confirmation.'}
                    </p>
                    <span className={styles.learnMore}>View Centre Details →</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 9. Contact Us Section */}
        <section id="contact-us">
          <SurgicalContactSection />
        </section>

        {/* 10. Frequently Asked Questions */}
        {faqs?.length > 0 && (
          <Section
            topSpaceLg="40"
            topSpaceMd="40"
            bottomSpaceLg="70"
            bottomSpaceMd="100"
          >
            <div className="container">
              <div className="cs_service_title_section mb-4">
                <h3 className="cs_service_main_title text-center">
                  <span className="cs_news_media_main_title" style={{ color: '#df3655' }}>
                    FREQUENTLY ASKED
                  </span>{' '}
                  <span style={{ color: '#000000' }}>QUESTIONS</span>
                </h3>
              </div>
              <div className="row">
                <div className="col-12">
                  <FAQAccordion faqs={faqs} />
                </div>
              </div>
            </div>
          </Section>
        )}
      </main>
    </>
  );
}
