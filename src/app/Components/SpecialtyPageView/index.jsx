import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import { getAssetPath } from '@/app/utils/assetPath';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from '@/app/surgicalCenter.module.scss';
import SurgicalConsultationModal from '@/app/SurgicalConsultationModal';

export default function SpecialtyPageView({ specialty }) {
  const otherSpecialties = SURGICAL_SPECIALTIES.filter(
    (item) => item.slug !== specialty.slug
  );

  return (
    <main className={styles.page}>
      <Section
        className="cs_page_heading cs_bg_filed cs_center"
        backgroundImage={specialty.image || '/assets/img/Services/OpenSurgery.webp'}
      >
        <PageHeading
          data={{
            uspTitle: specialty.title,
            hideStatsGrid: true,
            hideAppointmentForm: true,
            centerUspTitle: true,
          }}
        />
      </Section>

      {/* Specialty Introduction */}
      <Section className={styles.heroIntro} topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="55" bottomSpaceMd="65">
        <div className="container">
          <div className="row align-items-center cs_gap_y_30">
            <div className="col-lg-7">
              <span className={styles.sectionBadge}>{specialty.badge}</span>
              <h1 className={styles.aboutMainTitle} style={{ textAlign: 'left' }}>
                {specialty.title}
              </h1>
              <p className={styles.bodyText}>{specialty.intro}</p>
              <p className={styles.bodyText}>{specialty.summary}</p>
              <div className={styles.inlineActionRow}>
                <Link
                  href={`/book-an-appointment?treatment=${encodeURIComponent(specialty.title)}`}
                  className={styles.primaryPillBtn}
                >
                  Book a Consultation
                </Link>
                <Link href="/doctors" className={styles.secondaryPillBtn}>
                  Meet Our Specialists
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className={styles.introImage}>
                <Image
                  src={getAssetPath(specialty.image || '/assets/img/Services/OpenSurgery.webp')}
                  alt={specialty.title}
                  width={600}
                  height={420}
                  sizes="(max-width: 991px) 100vw, 520px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Procedures Covered */}
      <Section className={styles.softSection} topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Procedures &amp; Care</span>
            <h2 className={styles.aboutMainTitle}>
              Procedures Under <span className="cs_accent_color">{specialty.shortTitle}</span>
            </h2>
            <p className={styles.aboutMainSubtitle}>
              Each procedure below is evaluated on an individual clinical basis following diagnostic review.
            </p>
          </div>

          <div className="row cs_gap_y_30">
            {specialty.procedures.map((procedure, index) => (
              <div
                className={specialty.procedures.length === 2 ? 'col-lg-6' : 'col-lg-4 col-md-6'}
                key={procedure.id}
                id={procedure.id}
                style={{ scrollMarginTop: '95px' }}
              >
                <article className={styles.serviceCard}>
                  <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{procedure.title}</h3>
                  <p>{procedure.summary}</p>
                  {procedure.details?.length > 0 && (
                    <ul>
                      {procedure.details.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  <div style={{ marginTop: 'auto', paddingTop: '18px' }}>
                    <Link
                      href={`/book-an-appointment?treatment=${encodeURIComponent(procedure.title)}`}
                      className={styles.learnMore}
                    >
                      Enquire About {procedure.title} →
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className={styles.medicalNote}>
            Clinical Note: Surgical options and individual treatment suitability depend on your medical history, examination, and diagnostic findings, and should always be discussed directly with a qualified doctor.
          </p>
        </div>
      </Section>

      {/* Appointment CTA */}
      <Section topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="55" bottomSpaceMd="65">
        <div className="container">
          <div className={styles.cta}>
            <div>
              <h2>Discuss {specialty.shortTitle} With Our Team</h2>
              <p>
                Schedule an evaluation at a nearby Seeds of Innocence Surgical Centre to review your reports and understand appropriate care options.
              </p>
              <p className={styles.supportingText}>
                Confidential consultations • Coordinated diagnostics • Transparent guidance
              </p>
            </div>
            <div className={styles.ctaButtonGroup}>
              <Link
                href={`/book-an-appointment?treatment=${encodeURIComponent(specialty.title)}`}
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

      {/* Explore Other Specialties */}
      <Section className={styles.journeySection} topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="65" bottomSpaceMd="75">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Explore Specialties</span>
            <h2 className={styles.aboutMainTitle}>
              Other Surgical <span className="cs_accent_color">Specialties</span>
            </h2>
          </div>
          <div className="row cs_gap_y_20">
            {otherSpecialties.map((item) => (
              <div className="col-lg-3 col-md-6" key={item.slug}>
                <Link href={item.href} className={styles.relatedSpecialtyCard}>
                  <span className={styles.relatedBadge}>{item.badge}</span>
                  <h3>{item.shortTitle}</h3>
                  <p>{item.summary}</p>
                  <span className={styles.learnMore}>View Specialty →</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
