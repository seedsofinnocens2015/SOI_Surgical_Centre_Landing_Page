import Image from 'next/image';
import Link from 'next/link';
import { FaClock, FaLocationDot, FaMapLocationDot, FaPhone } from 'react-icons/fa6';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import { getAssetPath } from '@/app/utils/assetPath';
import { getSurgicalCentresList } from '@/app/data/surgicalCentresData';
import styles from '../surgicalCenter.module.scss';
import SurgicalConsultationModal from '../SurgicalConsultationModal';

export const metadata = {
  title: 'Our Centres | Seeds of Innocence Surgical Centre',
  description:
    'Find Seeds of Innocence Surgical Centre locations, verified addresses, contact numbers, timings, and maps across India.',
  alternates: {
    canonical: 'https://soisurgicalcentre.seedsofinnocens.com/centres',
  },
};

export default function CentresPage() {
  const centres = getSurgicalCentresList();

  return (
    <main className={styles.page}>
      <Section
        className="cs_page_heading cs_bg_filed cs_center"
        backgroundImage="/assets/img/Services/OpenSurgery.webp"
      >
        <PageHeading
          data={{
            uspTitle: 'Our Surgical <span class="cs_accent_color">Centres</span>',
            hideStatsGrid: true,
            hideAppointmentForm: true,
            centerUspTitle: true,
          }}
        />
      </Section>

      <Section className={styles.softSection} topSpaceLg="70" topSpaceMd="85" bottomSpaceLg="70" bottomSpaceMd="85">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Centre Directory</span>
            <h1 className={styles.aboutMainTitle}>
              Seeds of Innocence <span className="cs_accent_color">Surgical Centres</span>
            </h1>
            <p className={styles.aboutMainSubtitle}>
              Verified centre addresses, consultation helplines, and map locations. Additional centre details will be added as approved.
            </p>
          </div>

          <div className="row cs_gap_y_30">
            {centres.map((centre) => (
              <div
                className="col-lg-4 col-md-6"
                key={centre.id}
                id={centre.id}
                style={{ scrollMarginTop: '95px' }}
              >
                <article className={styles.centreCard}>
                  {centre.isVerified && centre.image ? (
                    <div className={styles.centreCardImage}>
                      <Image
                        src={getAssetPath(centre.image)}
                        alt={`Seeds of Innocence Surgical Centre - ${centre.displayName}`}
                        width={540}
                        height={320}
                        sizes="(max-width: 767px) 100vw, 33vw"
                      />
                    </div>
                  ) : (
                    <div className={styles.centreCardPlaceholderImage}>
                      <FaLocationDot size={28} style={{ color: '#df3655', marginBottom: '10px' }} aria-hidden="true" />
                      <span>{centre.displayName} Centre</span>
                      <span style={{ fontSize: '12px', fontWeight: 500, color: '#64748b', marginTop: '4px' }}>
                        Image &amp; verified address pending confirmation
                      </span>
                    </div>
                  )}

                  <div className={styles.centreCardBody}>
                    <div style={{ marginBottom: '10px' }}>
                      <span className={styles.relatedBadge}>
                        {centre.isVerified ? 'Verified Location' : 'Location Details Pending'}
                      </span>
                    </div>
                    <h3>{centre.displayName}</h3>

                    {centre.isVerified ? (
                      <>
                        <ul className={styles.centreMetaList}>
                          {centre.address && (
                            <li>
                              <FaLocationDot aria-hidden="true" />
                              <span>{centre.address}</span>
                            </li>
                          )}
                          {centre.phone && (
                            <li>
                              <FaPhone aria-hidden="true" />
                              <a href={`tel:${centre.phone.replace(/\s+/g, '')}`}>{centre.phone}</a>
                            </li>
                          )}
                          {(centre.openDays || centre.timings) && (
                            <li>
                              <FaClock aria-hidden="true" />
                              <span>
                                {[centre.openDays, centre.timings].filter(Boolean).join(' • ')}
                              </span>
                            </li>
                          )}
                        </ul>

                        {centre.mapUrl && (
                          <div className={styles.centreMapWrapper}>
                            <iframe
                              src={centre.mapUrl}
                              title={`Map of ${centre.displayName}`}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                        )}
                      </>
                    ) : (
                      <div className={styles.placeholderNoticeBox}>
                        <strong>Pending Approval:</strong> Verified address, local phone number, image, and map coordinates for {centre.displayName} are not yet finalized and will be updated once approved. You may still request an enquiry for {centre.displayName} via our central helpline.
                      </div>
                    )}

                    <div className={styles.inlineActionRow} style={{ marginTop: 'auto', paddingTop: '8px' }}>
                      <Link
                        href={`/book-an-appointment?centre=${encodeURIComponent(centre.bookingCentreValue)}`}
                        className={styles.primaryPillBtn}
                        style={{ padding: '10px 18px', fontSize: '13.5px', flex: 1 }}
                      >
                        Book at {centre.city}
                      </Link>
                      {centre.directionUrl && (
                        <a
                          href={centre.directionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.secondaryPillBtn}
                          style={{ padding: '10px 14px', fontSize: '13.5px' }}
                        >
                          <FaMapLocationDot aria-hidden="true" style={{ marginRight: '6px' }} />
                          Directions
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="70" bottomSpaceMd="80">
        <div className="container">
          <div className={styles.cta}>
            <div>
              <h2>Need Help Choosing a Centre?</h2>
              <p>
                Connect with our central care coordination team on +91-9711585411 or submit an appointment request online.
              </p>
              <p className={styles.supportingText}>
                Central Helpline: +91-9711585411 • Mon – Sun: 9:00 AM – 6:00 PM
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
