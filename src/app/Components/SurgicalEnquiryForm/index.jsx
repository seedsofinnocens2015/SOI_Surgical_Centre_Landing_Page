"use client";

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { submitSurgicalConsultation } from '@/app/utils/websiteForms';
import { getThankYouUrl, THANK_YOU_TYPE } from '@/app/utils/thankYou';
import { SURGICAL_CENTRES, SURGICAL_TREATMENT_GROUPS } from '@/app/data/surgicalConstants';
import styles from './surgicalEnquiryForm.module.scss';

const APPOINTMENT_SUBMITTED_KEY = 'soi_appointment_submitted';

export default function SurgicalEnquiryForm({
  variant = 'full', // 'compact' (hero/modal) | 'full' (contact section / appointment page)
  source = 'Surgical Center Page',
  defaultCentre = '',
  defaultTreatment = '',
  defaultCheckedConsent = false,
  idPrefix = 'surgical-form',
  showInlineSuccessConfirmation = false,
  onSuccess,
}) {
  const router = useRouter();
  const submitLockRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [minDate, setMinDate] = useState('');
  const [selectedCentre, setSelectedCentre] = useState(defaultCentre);
  const [selectedTreatment, setSelectedTreatment] = useState(defaultTreatment);

  useEffect(() => {
    const now = new Date();
    const localToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    setMinDate(localToday);
  }, []);

  useEffect(() => {
    if (defaultCentre) setSelectedCentre(defaultCentre);
  }, [defaultCentre]);

  useEffect(() => {
    if (defaultTreatment) setSelectedTreatment(defaultTreatment);
  }, [defaultTreatment]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();

    if (!name || !phone) {
      setIsSuccess(false);
      setStatusMessage('Patient name and mobile number are required.');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setStatusMessage('');
    setIsSuccess(false);

    try {
      const result = await submitSurgicalConsultation({
        name,
        phone,
        center: String(formData.get('center') || '').trim(),
        treatment: String(formData.get('treatment') || '').trim(),
        appointmentDate: String(formData.get('appointmentDate') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        captchaAccepted: formData.get('captchaAccepted') === 'on',
        source,
      });

      if (result.ok) {
        formElement.reset();
        setSelectedCentre('');
        setSelectedTreatment('');
        setIsSuccess(true);
        setStatusMessage('Your consultation request has been submitted successfully. Our care team will reach out shortly.');
        if (typeof window !== 'undefined') {
          localStorage.setItem(APPOINTMENT_SUBMITTED_KEY, 'true');
        }
        if (typeof onSuccess === 'function') {
          onSuccess(result);
        }
        if (!showInlineSuccessConfirmation) {
          router.push(getThankYouUrl(THANK_YOU_TYPE.appointment));
        }
      } else {
        setIsSuccess(false);
        setStatusMessage(result.data?.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Surgical enquiry submission error:', error);
      setIsSuccess(false);
      setStatusMessage('A network error occurred. Please try again.');
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (variant === 'compact') {
    return (
      <div className={styles.compactContainer}>
        <div
          style={{
            filter: isSubmitting ? 'blur(2px)' : 'none',
            transition: 'filter 0.2s ease',
            pointerEvents: isSubmitting ? 'none' : 'auto',
          }}
        >
          <form onSubmit={handleSubmit}>
            <div className="cs_form_group">
              <input
                type="text"
                name="name"
                placeholder="Patient Name *"
                required
                className="cs_form_field"
              />
            </div>

            <div className="cs_form_group">
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number *"
                required
                maxLength={10}
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                className="cs_form_field"
              />
            </div>

            <div className="cs_form_row">
              <div className="cs_form_col">
                <label className="cs_form_label_small" htmlFor={`${idPrefix}-centre`}>
                  Choose Centre
                </label>
                <select
                  id={`${idPrefix}-centre`}
                  name="center"
                  value={selectedCentre}
                  onChange={(e) => setSelectedCentre(e.target.value)}
                  className="cs_form_field"
                >
                  <option value="">Choose Centre</option>
                  {SURGICAL_CENTRES.map((centre) => (
                    <option key={centre} value={centre}>
                      {centre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs_form_col">
                <label className="cs_form_label_small" htmlFor={`${idPrefix}-date`}>
                  Appointment Calendar
                </label>
                <input
                  id={`${idPrefix}-date`}
                  type="date"
                  name="appointmentDate"
                  min={minDate || undefined}
                  className="cs_form_field"
                />
              </div>
            </div>

            <div className="cs_form_group">
              <select
                name="treatment"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="cs_form_field"
              >
                <option value="">Choose Treatment</option>
                {SURGICAL_TREATMENT_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="cs_form_group">
              <textarea
                name="message"
                placeholder="Message (Optional)"
                className="cs_form_field"
                rows={1}
              />
            </div>

            <div className="cs_form_group">
              <label className="soi_surgical_consent_check">
                <input
                  type="checkbox"
                  name="captchaAccepted"
                  required
                  defaultChecked={defaultCheckedConsent}
                />
                <span>
                  By clicking &quot;Book Appointment&quot;, you agree to our{' '}
                  <Link href="/privacy-policy/">Privacy Policy</Link> and{' '}
                  <Link href="/terms-and-conditions/">T&amp;C</Link> *
                </span>
              </label>
            </div>

            {statusMessage && (
              <p
                className={isSuccess ? styles.compactSuccess : styles.compactError}
                role="status"
              >
                {statusMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="cs_btn cs_style_1 cs_color_1 cs_header_form_btn"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Book Appointment'}</span>
            </button>
          </form>
        </div>

        {isSubmitting && (
          <div className={styles.processingOverlay}>Processing your request...</div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.fullContainer}>
      <div
        style={{
          filter: isSubmitting ? 'blur(2px)' : 'none',
          transition: 'filter 0.2s ease',
          pointerEvents: isSubmitting ? 'none' : 'auto',
        }}
      >
        {statusMessage && (
          <div
            className={isSuccess ? styles.successAlert : styles.errorAlert}
            role="status"
          >
            <p>{statusMessage}</p>
            {isSuccess && showInlineSuccessConfirmation && (
              <Link href={getThankYouUrl(THANK_YOU_TYPE.appointment)} className={styles.confirmationLink}>
                View Appointment Confirmation →
              </Link>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className={styles.fieldLabel} htmlFor={`${idPrefix}-name`}>
                Patient Name <span className={styles.required}>*</span>
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                name="name"
                required
                placeholder="Patient Name *"
                className={styles.inputField}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className={styles.fieldLabel} htmlFor={`${idPrefix}-phone`}>
                Mobile Number <span className={styles.required}>*</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                name="phone"
                required
                placeholder="Mobile Number *"
                maxLength={10}
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                className={styles.inputField}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className={styles.fieldLabel} htmlFor={`${idPrefix}-centre`}>
                Choose Centre
              </label>
              <select
                id={`${idPrefix}-centre`}
                name="center"
                value={selectedCentre}
                onChange={(e) => setSelectedCentre(e.target.value)}
                className={styles.selectField}
              >
                <option value="">Choose Centre</option>
                {SURGICAL_CENTRES.map((centre) => (
                  <option key={centre} value={centre}>
                    {centre}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className={styles.fieldLabel} htmlFor={`${idPrefix}-treatment`}>
                Choose Treatment
              </label>
              <select
                id={`${idPrefix}-treatment`}
                name="treatment"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className={styles.selectField}
              >
                <option value="">Choose Treatment</option>
                {SURGICAL_TREATMENT_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className={styles.fieldLabel} htmlFor={`${idPrefix}-appointment-date`}>
              Appointment Calendar
            </label>
            <input
              id={`${idPrefix}-appointment-date`}
              type="date"
              name="appointmentDate"
              min={minDate || undefined}
              className={styles.inputField}
            />
          </div>

          <div className="mb-3">
            <label className={styles.fieldLabel} htmlFor={`${idPrefix}-message`}>
              Message (Optional)
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              rows={2}
              placeholder="Message (Optional)"
              className={styles.textareaField}
            />
          </div>

          <div className="mb-3">
            <label className={styles.consentCheck}>
              <input
                type="checkbox"
                name="captchaAccepted"
                required
                defaultChecked={defaultCheckedConsent}
              />
              <span>
                By clicking &quot;Book Appointment&quot;, you agree to our{' '}
                <Link href="/privacy-policy/">Privacy Policy</Link> and{' '}
                <Link href="/terms-and-conditions/">T&amp;C</Link> *
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.submitBtn}
          >
            <span>{isSubmitting ? 'Submitting...' : 'Book Appointment'}</span>
          </button>
        </form>
      </div>

      {isSubmitting && (
        <div className={styles.processingOverlay}>Processing your request...</div>
      )}
    </div>
  );
}
