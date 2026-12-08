import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import { getAssetPath } from '@/app/utils/assetPath';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from '../surgicalCenter.module.scss';
import SurgicalConsultationModal from '../SurgicalConsultationModal';

export const metadata = {
  title: 'Surgical Services Overview | Seeds of Innocence Surgical Centre',
  description:
    'Explore our five specialized gynecological and surgical departments: Minimally Invasive & Fertility-Enhancing Surgery, Urogynecology, Hysteroscopy, Obstetric & Maternity Surgery, and Preventive Gynecology.',
  alternates: {
    canonical: 'https://soisurgicalcentre.seedsofinnocens.com/services',
  },
};

export default function ServicesOverviewPage() {
  return (
    <main className={styles.page}>
      <Section
        className="cs_page_heading cs_bg_filed cs_center"
        backgroundImage="/assets/img/Services/OpenSurgery.webp"
      >
        <PageHeading
          data={{
            uspTitle: 'Our Surgical <span class="cs_accent_color">Services</span>',
            hideStatsGrid: true,
            hideAppointmentForm: true,
            centerUspTitle: true,
          }}
        />
      </Section>

      <Section className={styles.softSection} topSpaceLg="70" topSpaceMd="85" bottomSpaceLg="70" bottomSpaceMd="85">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Services Overview</span>
            <h1 className={styles.aboutMainTitle}>
              Five Specialized Units for <span className="cs_accent_color">Women&apos;s Surgical Care</span>
            </h1>
            <p className={styles.aboutMainSubtitle}>
              From fertility-conscious laparoscopy and hysteroscopy to urogynecology, maternity surgery, and preventive screening — explore each specialty below.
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
                      {specialty.procedures.map((proc) => (
                        <li key={proc.id}>{proc.title}</li>
                      ))}
                    </ul>
                    <div className={styles.inlineActionRow} style={{ marginTop: 'auto', paddingTop: '8px' }}>
                      <Link href={specialty.href} className={styles.primaryPillBtn} style={{ padding: '10px 20px', fontSize: '14px' }}>
                        View Specialty Details
                      </Link>
                      <Link
                        href={`/book-an-appointment?treatment=${encodeURIComponent(specialty.title)}`}
                        className={styles.secondaryPillBtn}
                        style={{ padding: '10px 18px', fontSize: '14px' }}
                      >
                        Book Consultation
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className={styles.medicalNote}>
            Clinical Note: Surgical and diagnostic recommendations depend on individual evaluation. Treatment suitability should always be discussed with a qualified doctor.
          </p>
        </div>
      </Section>

      <Section topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="70" bottomSpaceMd="80">
        <div className="container">
          <div className={styles.cta}>
            <div>
              <h2>Not Sure Which Specialty Applies to You?</h2>
              <p>
                Book an appointment with our gynecological team to review your symptoms and previous reports, or explore our specialists and centre locations.
              </p>
              <p className={styles.supportingText}>
                Personalized evaluation • Confidential consultation • Multiple centre options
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
    </main>
  );
}
