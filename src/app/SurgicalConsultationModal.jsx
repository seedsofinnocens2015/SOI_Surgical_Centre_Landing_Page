"use client";

import { useEffect, useState } from 'react';
import SurgicalEnquiryForm from '@/app/Components/SurgicalEnquiryForm';
import styles from './surgicalCenter.module.scss';

export default function SurgicalConsultationModal({ buttonText, defaultTreatment = '' }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button type="button" className={styles.ctaButton} onClick={() => setIsOpen(true)}>
        {buttonText}
      </button>

      {isOpen && (
        <div className={styles.modalBackdrop} role="presentation" onMouseDown={closeModal}>
          <div
            className={styles.modalDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="surgical-form-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
              aria-label="Close consultation form"
            >
              ×
            </button>
            <div className={`${styles.popupFormWrapper} cs_header_form_wrapper`}>
              <div id="surgical-form-title" className="cs_header_form_title">
                Book your<br />
                <span className={`cs_accent_color ${styles.softZoom}`} style={{ fontWeight: 700 }}>
                  Free Consultation
                </span>
              </div>
              <SurgicalEnquiryForm
                variant="compact"
                source="Surgical Center Popup"
                idPrefix="modal-surgical"
                defaultTreatment={defaultTreatment}
                onSuccess={closeModal}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
