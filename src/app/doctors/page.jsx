import Image from 'next/image';
import Link from 'next/link';
import { FaGraduationCap, FaLocationDot, FaSuitcase } from 'react-icons/fa6';
import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import { getAssetPath } from '@/app/utils/assetPath';
import { getSurgicalDoctorsData } from '@/app/data/surgicalDoctorsData';
import styles from '../surgicalCenter.module.scss';
import SurgicalConsultationModal from '../SurgicalConsultationModal';

export const metadata = {
  title: 'Our Doctors & Surgical Specialists | Seeds of Innocence Surgical Centre',
  description:
    'Meet Dr. Gauri Agarwal, Dr. Pratik Kakani, and verified clinical specialists across the Seeds of Innocence network.',
  alternates: {
    canonical: 'https://soisurgicalcentre.seedsofinnocens.com/doctors',
  },
};

export default function DoctorsPage() {
  const { leadDoctors, surgicalTeamDoctors, networkDoctors } = getSurgicalDoctorsData();

  return (
    <main className={styles.page}>
      <Section
        className="cs_page_heading cs_bg_filed cs_center"
        backgroundImage="/assets/img/Services/OpenSurgery.webp"
      >
        <PageHeading
          data={{
            uspTitle: 'Our <span class="cs_accent_color">Doctors</span>',
            hideStatsGrid: true,
            hideAppointmentForm: true,
            centerUspTitle: true,
          }}
        />
      </Section>

      {/* 1. Surgical Centre Lead Specialists (Dr. Gauri Agarwal & Dr. Pratik Kakani) */}
      <Section className={styles.softSection} topSpaceLg="65" topSpaceMd="80" bottomSpaceLg="65" bottomSpaceMd="80">
        <div className="container">
          <div className={styles.sectionBadgeWrapper}>
            <span className={styles.sectionBadge}>Lead Specialists</span>
            <h1 className={styles.aboutMainTitle}>
              Surgical Centre <span className="cs_accent_color">Leadership &amp; Surgeons</span>
            </h1>
            <p className={styles.aboutMainSubtitle}>
              Verified profiles of our lead specialists. Consultation schedules and additional centre-specific surgical faculty profiles are updated as approved.
            </p>
          </div>

          <div className={`row cs_gap_y_35 ${styles.leadershipList}`}>
            {leadDoctors.map((doctor) => (
              <div
                className="col-12"
                key={doctor.slug}
                id={doctor.slug}
                style={{ scrollMarginTop: '95px' }}
              >
                <article className={styles.leaderRowCard}>
                  <div className={styles.leaderPortraitWrapper}>
                    <Image
                      src={getAssetPath(doctor.image)}
                      alt={doctor.name}
                      width={280}
                      height={350}
                      className={styles.leaderPortraitImg}
                    />
                  </div>
                  <div className={styles.leaderContent}>
                    <div className={styles.leaderHeader}>
                      <div className={styles.leaderTitleArea}>
                        <h2>{doctor.name}</h2>
                        <div className={styles.leaderRole}>{doctor.role}</div>
                        {doctor.qualification && (
                          <div className={styles.leaderDegrees}>{doctor.qualification}</div>
                        )}
                      </div>

                      <div className={styles.leaderMeta}>
                        {doctor.experience && (
                          <span>
                            <FaSuitcase aria-hidden="true" />
                            {doctor.experience}
                          </span>
                        )}
                        {doctor.location && (
                          <span>
                            <FaLocationDot aria-hidden="true" />
                            {doctor.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {doctor.bio.map((paragraph, pIdx) => (
                      <p key={pIdx} className={styles.leaderBio} style={{ marginBottom: '12px' }}>
                        {paragraph}
                      </p>
                    ))}

                    <div className={styles.doctorDetailGrid}>
                      <div className={styles.doctorDetailBox}>
                        <h4>
                          <FaGraduationCap aria-hidden="true" style={{ marginRight: '6px', color: '#df3655' }} />
                          Education &amp; Training
                        </h4>
                        {doctor.education.length > 0 ? (
                          <ul>
                            {doctor.education.map((edu) => (
                              <li key={edu}>{edu}</li>
                            ))}
                          </ul>
                        ) : (
                          <p>Approved education details to be updated.</p>
                        )}
                      </div>

                      <div className={styles.doctorDetailBox}>
                        <h4>Focus &amp; OPD Availability</h4>
                        <p>
                          <strong>Specialization:</strong>{' '}
                          {doctor.specialization || 'Approved specialization details to be updated.'}
                        </p>
                        <p style={{ marginTop: '8px' }}>
                          <strong>Consultation Schedule:</strong> Placeholder — specific OPD days and surgical slots are confirmed at booking.
                        </p>
                      </div>
                    </div>

                    <div className={styles.inlineActionRow}>
                      <Link href="/book-an-appointment" className={styles.primaryPillBtn} style={{ padding: '10px 22px', fontSize: '14px' }}>
                        Request Consultation
                      </Link>
                      <Link href="/services" className={styles.secondaryPillBtn} style={{ padding: '10px 20px', fontSize: '14px' }}>
                        View Surgical Services
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Gynecological & Endoscopy Specialists Across Centres */}
      {surgicalTeamDoctors.length > 0 && (
        <Section topSpaceLg="65" topSpaceMd="75" bottomSpaceLg="65" bottomSpaceMd="75">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Centre Specialists</span>
              <h2 className={styles.aboutMainTitle}>
                Gynecology &amp; Minimal Access <span className="cs_accent_color">Faculty</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Additional verified doctors from the Seeds of Innocence directory with gynecological, laparoscopic, or hysteroscopic clinical backgrounds.
              </p>
            </div>

            <div className="row cs_gap_y_30">
              {surgicalTeamDoctors.map((doc) => (
                <div
                  className="col-lg-4 col-md-6"
                  key={doc.slug}
                  id={doc.slug}
                  style={{ scrollMarginTop: '95px' }}
                >
                  <article className={styles.networkDoctorCard}>
                    <div className={styles.networkDoctorHeader}>
                      <Image
                        src={getAssetPath(doc.image)}
                        alt={doc.name}
                        width={72}
                        height={72}
                        className={styles.networkDoctorAvatar}
                      />
                      <div>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 3px', color: '#0f172a' }}>
                          {doc.name}
                        </h3>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#df3655' }}>
                          {doc.role || 'Specialist'}
                        </div>
                      </div>
                    </div>

                    <ul className={styles.centreMetaList} style={{ marginBottom: '12px' }}>
                      {doc.qualification && (
                        <li>
                          <FaGraduationCap aria-hidden="true" />
                          <span>{doc.qualification}</span>
                        </li>
                      )}
                      {doc.experience && (
                        <li>
                          <FaSuitcase aria-hidden="true" />
                          <span>{doc.experience}</span>
                        </li>
                      )}
                      {doc.location && (
                        <li>
                          <FaLocationDot aria-hidden="true" />
                          <span>{doc.location}</span>
                        </li>
                      )}
                    </ul>

                    {doc.bio?.[0] && (
                      <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.6, marginBottom: '14px', flex: 1 }}>
                        {doc.bio[0]}
                      </p>
                    )}

                    <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
                      <Link href="/book-an-appointment" className={styles.learnMore}>
                        Book Consultation →
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* 3. Other Verified Specialists in Project Directory */}
      {networkDoctors.length > 0 && (
        <Section className={styles.journeySection} topSpaceLg="60" topSpaceMd="70" bottomSpaceLg="60" bottomSpaceMd="70">
          <div className="container">
            <div className={styles.sectionBadgeWrapper}>
              <span className={styles.sectionBadge}>Network Directory</span>
              <h2 className={styles.aboutMainTitle}>
                Additional Verified <span className="cs_accent_color">Network Specialists</span>
              </h2>
              <p className={styles.aboutMainSubtitle}>
                Other verified Seeds of Innocence doctors present in the project directory. Specific surgical centre posting schedules will be updated as approved.
              </p>
            </div>

            <div className="row cs_gap_y_20">
              {networkDoctors.map((doc) => (
                <div className="col-lg-4 col-md-6" key={doc.slug}>
                  <article className={styles.networkDoctorCard}>
                    <div className={styles.networkDoctorHeader}>
                      <Image
                        src={getAssetPath(doc.image)}
                        alt={doc.name}
                        width={72}
                        height={72}
                        className={styles.networkDoctorAvatar}
                      />
                      <div>
                        <h3 style={{ fontSize: '17px', fontWeight: 700, margin: '0 0 3px', color: '#0f172a' }}>
                          {doc.name}
                        </h3>
                        <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#df3655' }}>
                          {doc.role || 'Consultant'}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: '13px', color: '#475569', margin: '0 0 6px' }}>
                      <strong>Qualification:</strong> {doc.qualification || 'To be updated'}
                    </p>
                    <p style={{ fontSize: '13px', color: '#475569', margin: '0 0 6px' }}>
                      <strong>Experience:</strong> {doc.experience || 'To be updated'}
                    </p>
                    <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>
                      <strong>Location:</strong> {doc.location || 'To be updated'}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section topSpaceLg="55" topSpaceMd="65" bottomSpaceLg="70" bottomSpaceMd="80">
        <div className="container">
          <div className={styles.cta}>
            <div>
              <h2>Consult With Our Specialists</h2>
              <p>
                Book an appointment to discuss your diagnosis, imaging reports, or second-opinion needs with an appropriate doctor.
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
