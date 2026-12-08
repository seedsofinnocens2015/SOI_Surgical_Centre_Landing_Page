import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import SeoRawHead from '@/app/Components/SeoRawHead';
import { getSeoMetadata } from '@/app/utils/seoMetadata';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from '../surgicalCenter.module.scss';
import SurgicalConsultationModal from '../SurgicalConsultationModal';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const seoMetadata = await getSeoMetadata({
    pageUrl: '/surgical-centre/treatments',
    hierarchyCandidates: [['Seeds of Innocence Surgical Centre', 'Treatments'], []],
  }).catch(() => ({}));

  if (seoMetadata?.title || seoMetadata?.description) {
    return seoMetadata;
  }

  return {
    title: 'Our Surgical Treatments | Seeds of Innocence Surgical Centre',
    description:
      'Explore all five surgical specialties and individual procedures offered at Seeds of Innocence Surgical Centre.',
    alternates: {
      canonical: 'https://soisurgicalcentre.seedsofinnocens.com/treatments',
    },
  };
}

export default function TreatmentsPage() {
  return (
    <>
      <SeoRawHead pageUrl="/surgical-centre/treatments" />
      <main className={styles.page}>
        <Section
          className="cs_page_heading cs_bg_filed cs_center"
          backgroundImage="/assets/img/Services/OpenSurgery.webp"
        >
          <PageHeading
            data={{
              uspTitle: 'Our <span class="cs_accent_color">Surgical Treatments</span>',
              hideStatsGrid: true,
              hideAppointmentForm: true,
              centerUspTitle: true,
            }}
          />
        </Section>

        <Section className={styles.softSection} topSpaceLg="70" topSpaceMd="85" bottomSpaceLg="70" bottomSpaceMd="85">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Treatments Directory</span>
              <h1 className={styles.aboutMainTitle}>
                Procedures Across Our <span className="cs_accent_color">Five Specialties</span>
              </h1>
              <p className={styles.aboutMainSubtitle}>
                Browse procedures by specialty or visit our dedicated Services Overview for full specialty details.
              </p>
            </div>

            <div className="row cs_gap_y_30">
              {SURGICAL_SPECIALTIES.map((specialty) => (
                <div className="col-lg-6" key={specialty.slug}>
                  <article className={styles.serviceCard}>
                    <span className={styles.relatedBadge}>{specialty.badge}</span>
                    <h3>{specialty.title}</h3>
                    <p>{specialty.summary}</p>
                    <ul>
                      {specialty.procedures.map((proc) => (
                        <li key={proc.id}>
                          <Link href={`${specialty.href}#${proc.id}`} style={{ color: '#243047', textDecoration: 'none', fontWeight: 600 }}>
                            {proc.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div style={{ marginTop: 'auto', paddingTop: '18px' }}>
                      <Link href={specialty.href} className={styles.learnMore}>
                        Open {specialty.shortTitle} Page →
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            <div className="text-center mt-5">
              <div className={styles.inlineActionRow} style={{ justifyContent: 'center' }}>
                <Link href="/services" className={styles.primaryPillBtn}>
                  Go to Services Overview
                </Link>
                <Link href="/book-an-appointment" className={styles.secondaryPillBtn}>
                  Book an Appointment
                </Link>
              </div>
            </div>

            <p className={styles.medicalNote}>
              Clinical Note: Treatment suitability depends on individual diagnostic evaluation and should be discussed with a qualified doctor.
            </p>
          </div>
        </Section>

        <Section topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="70" bottomSpaceMd="80">
          <div className="container">
            <div className={styles.cta}>
              <div>
                <h2>Take the First Step Toward Clarity</h2>
                <p>
                  Schedule an evaluation with our gynecological surgical team to discuss your symptoms and medical reports.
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
    </>
  );
}
