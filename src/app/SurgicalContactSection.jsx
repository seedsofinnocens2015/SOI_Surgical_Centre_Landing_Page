"use client";

import Link from 'next/link';
import { FaPhone, FaEnvelope, FaClock, FaLocationDot, FaShieldHalved } from 'react-icons/fa6';
import SurgicalEnquiryForm from '@/app/Components/SurgicalEnquiryForm';
import { SURGICAL_CENTRES } from '@/app/data/surgicalConstants';
import styles from './surgicalContact.module.scss';

export default function SurgicalContactSection({
  defaultCentre = '',
  defaultTreatment = '',
  showInlineSuccessConfirmation = false,
}) {
  return (
    <div className={styles.contactWrapper}>
      <div className="container">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>GET IN TOUCH</span>
          <h2 className={styles.headingTitle}>
            Contact Seeds of Innocence <span className="cs_accent_color">Surgical Centre</span>
          </h2>
          <p className={styles.headingSubtitle}>
            Schedule an evaluation with our gynecological &amp; surgical care team. We provide confidential guidance, second opinions, and personalized consultation support.
          </p>
        </div>

        <div className="row cs_gap_y_40 align-items-stretch">
          {/* Left Column: Appointment Form */}
          <div className="col-lg-7">
            <div className={styles.formCard}>
              <div className={styles.formCardHeader}>
                <h3 className={styles.formTitle}>
                  Book your <span className="cs_accent_color">Consultation</span>
                </h3>
                <p className={styles.formSubtitle}>
                  Fill in your details below and our care coordination team will reach out shortly.
                </p>
              </div>

              <SurgicalEnquiryForm
                variant="full"
                source="Surgical Center Contact Section"
                idPrefix="contact"
                defaultCentre={defaultCentre}
                defaultTreatment={defaultTreatment}
                defaultCheckedConsent
                showInlineSuccessConfirmation={showInlineSuccessConfirmation}
              />
            </div>
          </div>

          {/* Right Column: Direct Helpline & Centres */}
          <div className="col-lg-5">
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Connect With Our Care Coordinators</h3>
              <p className={styles.infoDescription}>
                Reach out directly to schedule an appointment, ask about centre availability, or clarify pre-visit requirements.
              </p>

              <div className={styles.contactList}>
                <div className={styles.contactItem}>
                  <div className={styles.iconCircle}>
                    <FaPhone aria-hidden="true" />
                  </div>
                  <div>
                    <span className={styles.contactLabel}>Consultation &amp; Helpline</span>
                    <a href="tel:+91-9711585411" className={styles.contactValue}>
                      +91-9711585411
                    </a>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.iconCircle}>
                    <FaEnvelope aria-hidden="true" />
                  </div>
                  <div>
                    <span className={styles.contactLabel}>Official Email</span>
                    <a href="mailto:surgicalcentre@seedsofinnocence.com" className={styles.contactValue}>
                      surgicalcentre@seedsofinnocence.com
                    </a>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.iconCircle}>
                    <FaClock aria-hidden="true" />
                  </div>
                  <div>
                    <span className={styles.contactLabel}>OPD &amp; Consultation Timings</span>
                    <span className={styles.contactValueText}>
                      Mon – Sun: 9:00 AM – 6:00 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.centresSection}>
                <h4 className={styles.centresHeading}>
                  <FaLocationDot aria-hidden="true" className={styles.locationIcon} />
                  <span>Surgical Centre Locations</span>
                </h4>
                <div className={styles.centresGrid}>
                  {SURGICAL_CENTRES.map((centre) => (
                    <Link
                      key={centre}
                      href={`/centres#${centre.toLowerCase()}`}
                      className={styles.centreBadge}
                      style={{ textDecoration: 'none' }}
                    >
                      {centre}
                    </Link>
                  ))}
                </div>
              </div>

              <div className={styles.insuranceBox}>
                <FaShieldHalved className={styles.shieldIcon} aria-hidden="true" />
                <div>
                  <strong>Documentation &amp; Insurance Coordination</strong>
                  <p>Our care team assists with insurance paperwork and pre-authorization queries where applicable.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
