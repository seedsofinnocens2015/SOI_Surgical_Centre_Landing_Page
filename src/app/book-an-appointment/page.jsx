import Link from 'next/link';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import { SURGICAL_CENTRES, SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from '../surgicalCenter.module.scss';
import SurgicalContactSection from '../SurgicalContactSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Book an Appointment | Seeds of Innocence Surgical Centre',
  description:
    'Book a surgical consultation appointment at Seeds of Innocence Surgical Centre. Share your details, preferred centre, treatment interest, and preferred appointment date.',
  alternates: {
    canonical: 'https://soisurgicalcentre.seedsofinnocens.com/book-an-appointment',
  },
};

export default async function BookAnAppointmentPage({ searchParams }) {
  const resolvedParams = await Promise.resolve(searchParams || {});
  const rawCentre = typeof resolvedParams?.centre === 'string' ? resolvedParams.centre.trim() : '';
  const rawTreatment = typeof resolvedParams?.treatment === 'string' ? resolvedParams.treatment.trim() : '';

  const matchedCentre = SURGICAL_CENTRES.find(
    (c) => c.toLowerCase() === rawCentre.toLowerCase()
  ) || '';

  return (
    <main className={styles.page}>
      <Section
        className="cs_page_heading cs_bg_filed cs_center"
        backgroundImage="/assets/img/Services/OpenSurgery.webp"
      >
        <PageHeading
          data={{
            uspTitle: 'Book an <span class="cs_accent_color">Appointment</span>',
            hideStatsGrid: true,
            hideAppointmentForm: true,
            centerUspTitle: true,
          }}
        />
      </Section>

      {/* Primary Appointment Booking Form (reuses existing enquiry frontend & backend integration) */}
      <section id="appointment-form">
        <SurgicalContactSection
          defaultCentre={matchedCentre}
          defaultTreatment={rawTreatment}
          showInlineSuccessConfirmation
        />
      </section>

      {/* Helpful Links Before Your Visit */}
      <Section className={styles.softSection} topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="65" bottomSpaceMd="75">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Helpful Resources</span>
            <h2 className={styles.aboutMainTitle}>
              Prepare for Your <span className="cs_accent_color">Consultation</span>
            </h2>
            <p className={styles.aboutMainSubtitle}>
              Explore our surgical specialties, specialist profiles, and centre locations prior to your appointment.
            </p>
          </div>

          <div className="row cs_gap_y_20">
            <div className="col-lg-4 col-md-6">
              <Link href="/services" className={styles.relatedSpecialtyCard}>
                <span className={styles.relatedBadge}>{SURGICAL_SPECIALTIES.length} Specialties</span>
                <h3>Explore Surgical Services</h3>
                <p>Review procedures covered across laparoscopy, hysteroscopy, urogynecology, maternity surgery, and preventive care.</p>
                <span className={styles.learnMore}>View Services Overview →</span>
              </Link>
            </div>
            <div className="col-lg-4 col-md-6">
              <Link href="/doctors" className={styles.relatedSpecialtyCard}>
                <span className={styles.relatedBadge}>Specialists</span>
                <h3>Meet Our Doctors</h3>
                <p>Read verified profiles of our surgical leadership and gynecological endoscopy specialists.</p>
                <span className={styles.learnMore}>View Doctors →</span>
              </Link>
            </div>
            <div className="col-lg-4 col-md-6">
              <Link href="/centres" className={styles.relatedSpecialtyCard}>
                <span className={styles.relatedBadge}>Locations</span>
                <h3>Find a Surgical Centre</h3>
                <p>Check verified centre addresses, helpline numbers, timings, and maps across our network.</p>
                <span className={styles.learnMore}>View Centres →</span>
              </Link>
            </div>
          </div>

          <p className={styles.medicalNote}>
            Clinical Note: Submitting an enquiry requests a consultation with our care coordination team. Surgical recommendations and treatment suitability are determined only after in-person clinical evaluation with a qualified doctor.
          </p>
        </div>
      </Section>
    </main>
  );
}
