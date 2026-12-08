import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import SeoRawHead from '@/app/Components/SeoRawHead';
import { getAssetPath } from '@/app/utils/assetPath';
import { getSeoMetadata } from '@/app/utils/seoMetadata';
import surgicalCenterData from '@/app/data/surgicalCenterData.json';
import { SURGICAL_FACILITIES, SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from '../surgicalCenter.module.scss';
import SurgicalContactSection from '../SurgicalContactSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const seoMetadata = await getSeoMetadata({
    pageUrl: '/surgical-centre/about-us',
    hierarchyCandidates: [['Seeds of Innocence Surgical Centre', 'About Us'], []],
  }).catch(() => ({}));

  if (seoMetadata?.title || seoMetadata?.description) {
    return seoMetadata;
  }

  return {
    title: 'About Us | Seeds of Innocence Surgical Centre',
    description:
      surgicalCenterData?.about?.paragraphs?.[0] ||
      'Learn about Seeds of Innocence Surgical Centre — our surgical care philosophy, patient support, infrastructure, vision, and mission.',
    alternates: {
      canonical: 'https://soisurgicalcentre.seedsofinnocens.com/about-us',
    },
  };
}

const SURGICAL_CARE_APPROACH = [
  {
    title: 'Individualized Clinical Evaluation',
    description:
      'Every consultation begins with a detailed review of medical history, symptoms, and diagnostic reports before discussing any surgical option.',
  },
  {
    title: 'Minimally Invasive First Where Appropriate',
    description:
      'When surgery is clinically indicated, our team evaluates laparoscopic and hysteroscopic approaches aimed at minimizing incisions and recovery time.',
  },
  {
    title: 'Fertility-Conscious Decision Making',
    description:
      'For women planning future pregnancy, surgical planning takes uterine integrity and ovarian reserve into careful consideration.',
  },
];

const PATIENT_SUPPORT_POINTS = [
  {
    title: 'Clear Pre-Procedure Counseling',
    description:
      'Patients receive straightforward explanations of procedure purpose, alternatives, preparation steps, and expected recovery timelines.',
  },
  {
    title: 'Privacy & Respectful Care',
    description:
      'Confidential consultations and sensitive communication across gynecological, obstetric, urogynecological, and preventive evaluations.',
  },
  {
    title: 'Dedicated Care Coordination',
    description:
      'Care coordinators help schedule diagnostic tests, pre-anesthesia checks, follow-up visits, and documentation assistance.',
  },
];

export default function AboutUsPage() {
  const { hero, about } = surgicalCenterData;

  return (
    <>
      <SeoRawHead pageUrl="/surgical-centre/about-us" />
      <main className={styles.page}>
        {/* 1. Banner */}
        <Section
          className="cs_page_heading cs_bg_filed cs_center"
          backgroundImage={hero.backgroundImage}
        >
          <PageHeading
            data={{
              uspTitle: 'About Seeds of Innocence <span class="cs_accent_color">Surgical Centre</span>',
              hideStatsGrid: true,
              hideAppointmentForm: true,
              centerUspTitle: true,
            }}
          />
        </Section>

        {/* 2. Centre Overview & Vision / Mission */}
        <section className={styles.dedicatedAboutSection}>
          <Section topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
            <div className="container">
              <div className={styles.sectionBadgeWrapper}>
                <span className={styles.sectionBadge}>Centre Overview</span>
                <h1 className={styles.aboutMainTitle}>
                  About Seeds of Innocence <span className="cs_accent_color">Surgical Centre</span>
                </h1>
                <p className={styles.aboutMainSubtitle}>
                  {about?.subheading || 'Advanced Surgical Care, With Women’s Health at the Centre'}
                </p>
              </div>

              {about?.paragraphs?.length > 0 && (
                <div className={styles.aboutTextContainer}>
                  {about.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              )}

              <div className={styles.centerContentImage}>
                <Image
                  src={getAssetPath('/assets/img/Services/OpenSurgery.webp')}
                  alt="Seeds of Innocence Surgical Centre"
                  width={960}
                  height={520}
                  sizes="(max-width: 991px) 100vw, 960px"
                  priority
                />
              </div>

              <div className={`row cs_gap_y_30 ${styles.visionMissionGrid}`}>
                {about?.vision && (
                  <div className="col-lg-6">
                    <div className={styles.visionCard}>
                      <h2 className={styles.visionCardTitle}>{about.vision.title}</h2>
                      <p className={styles.visionCardText}>{about.vision.description}</p>
                    </div>
                  </div>
                )}

                {about?.mission && (
                  <div className="col-lg-6">
                    <div className={styles.missionCard}>
                      <h2 className={styles.missionCardTitle}>{about.mission.title}</h2>
                      <p className={styles.missionCardText}>{about.mission.description}</p>
                      {about.mission.points?.length > 0 && (
                        <ul className={styles.missionList}>
                          {about.mission.points.map((point) => (
                            <li key={point}>
                              <span className={styles.missionCheck}>✓</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Section>
        </section>

        {/* 3. Our Approach to Surgical Care */}
        <Section topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Clinical Philosophy</span>
              <h2 className={styles.aboutMainTitle}>
                Our Approach to <span className="cs_accent_color">Surgical Care</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Thoughtful clinical assessment, minimally invasive options where appropriate, and transparent communication at every step.
              </p>
            </div>
            <div className="row cs_gap_y_30">
              {SURGICAL_CARE_APPROACH.map((item) => (
                <div className="col-lg-4 col-md-6" key={item.title}>
                  <article className={styles.featureCard}>
                    <span className={styles.featureIcon} aria-hidden="true">✓</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Patient Support & Care Experience */}
        <Section className={styles.softSection} topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Patient Experience</span>
              <h2 className={styles.aboutMainTitle}>
                Patient Support &amp; <span className="cs_accent_color">Care Experience</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Designed to help patients feel informed, respected, and supported before, during, and after their visit.
              </p>
            </div>
            <div className="row cs_gap_y_30">
              {PATIENT_SUPPORT_POINTS.map((item, idx) => (
                <div className="col-lg-4 col-md-6" key={item.title}>
                  <article className={styles.serviceCard} style={{ minHeight: '230px' }}>
                    <span className={styles.cardNumber}>{String(idx + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <p style={{ marginBottom: 0 }}>{item.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. Infrastructure & Facilities Overview */}
        <Section className={styles.journeySection} topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Infrastructure</span>
              <h2 className={styles.aboutMainTitle}>
                Infrastructure &amp; <span className="cs_accent_color">Facilities Overview</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Supporting five core surgical and preventive gynecology departments across our centre network.
              </p>
            </div>

            <div className="row cs_gap_y_30 mb-4">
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

            <div className="text-center mt-4">
              <div className={styles.inlineActionRow} style={{ justifyContent: 'center' }}>
                <Link href="/services" className={styles.primaryPillBtn}>
                  Explore {SURGICAL_SPECIALTIES.length} Surgical Specialties
                </Link>
                <Link href="/centres" className={styles.secondaryPillBtn}>
                  View Our Centres
                </Link>
                <Link href="/doctors" className={styles.secondaryPillBtn}>
                  Meet Our Doctors
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* 6. Contact Us */}
        <section id="contact-us">
          <SurgicalContactSection />
        </section>
      </main>
    </>
  );
}
