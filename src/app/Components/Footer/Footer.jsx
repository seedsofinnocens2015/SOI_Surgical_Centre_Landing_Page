"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getAssetPathClient } from '@/app/utils/assetPath';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';

const SOCIAL_COLORS = ['#df3655', '#4cacae', '#fcca1d', '#45536e'];

const Footer = () => {
  const data = {
    logo: '/assets/img/Footer Logo.svg',
    facebookHref: 'https://www.facebook.com/seedsofinnocens/',
    youtubeHref: 'https://www.youtube.com/@seedsofinnocens',
    linkedinHref: 'https://www.linkedin.com/company/seedsofinnocens',
    instagramHref: 'https://www.instagram.com/seedsofinnocensivf',
    widgets: [
      {
        title: 'Surgical Specialties',
        links: [
          { href: '/services', text: 'Services Overview' },
          ...SURGICAL_SPECIALTIES.map((spec) => ({
            href: spec.href,
            text: spec.shortTitle,
          })),
        ],
      },
      {
        title: 'Quick Links',
        links: [
          { href: '/', text: 'Home' },
          { href: '/about-us', text: 'About Us' },
          { href: '/doctors', text: 'Doctors' },
          { href: '/centres', text: 'Centres' },
          { href: '/blogs', text: 'Blogs' },
          { href: '/book-an-appointment', text: 'Book an Appointment' },
          { href: '/privacy-policy', text: 'Privacy Policy' },
          { href: '/terms-and-conditions', text: 'Terms & Conditions' },
        ],
      },
    ],
    centres: [
      { label: 'Delhi (Malviya Nagar)', href: '/centres#delhi' },
      { label: 'Gurugram (Gurgaon)', href: '/centres#gurgaon' },
      { label: 'Noida', href: '/centres#noida' },
      { label: 'Ghaziabad', href: '/centres#ghaziabad' },
      { label: 'Lucknow', href: '/centres#lucknow' },
      { label: 'Meerut', href: '/centres#meerut' },
      { label: 'Kolkata', href: '/centres#kolkata' },
    ],
  };

  return (
    <footer className="cs_footer">
      <div className="container">
        <div className="cs_footer_row">
          <div className="cs_footer_col">
            <div className="cs_footer_company_info">
              <div className="cs_footer_logo">
                <Link href="/" aria-label="Seeds of Innocence Surgical Centre">
                  <Image
                    src={getAssetPathClient(data.logo)}
                    alt="Seeds of Innocence Surgical Centre"
                    width={305}
                    height={63}
                    loading="lazy"
                  />
                </Link>
              </div>
              <div className="cs_footer_contact_info">
                <div className="cs_footer_open_hours">
                  <p className="cs_footer_label">OPD &amp; Consultation Hours:</p>
                  <p className="cs_footer_text">Mon - Sun: 9:00 AM - 6:00 PM</p>
                </div>
                <div className="cs_footer_address">
                  <p className="cs_footer_text">
                    Dedicated gynecological &amp; minimally invasive surgical care.{' '}
                    <Link href="/book-an-appointment" aria-label="Book an appointment">
                      <span className="cs_accent_color cs_underline">Book an Appointment</span>
                    </Link>
                    .
                  </p>
                </div>
                <div className="cs_footer_phone">
                  <p className="cs_footer_text">
                    <span className="cs_footer_label">Phone:</span>{' '}
                    <a href="tel:+91-9711585411" className="cs_accent_color cs_underline">
                      +91-9711585411
                    </a>
                  </p>
                  <p className="cs_footer_text">
                    <span className="cs_footer_label">Email:</span>{' '}
                    <a href="mailto:surgicalcentre@seedsofinnocence.com" className="cs_accent_color cs_underline">
                      surgicalcentre@seedsofinnocence.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="cs_social_btns cs_style_1">
                {[
                  { href: data.facebookHref, icon: '/assets/img/icons/facebook.svg', alt: 'Facebook' },
                  { href: data.youtubeHref, icon: '/assets/img/icons/youtube.svg', alt: 'YouTube' },
                  { href: data.linkedinHref, icon: '/assets/img/icons/027-linkedin.svg', alt: 'LinkedIn' },
                  { href: data.instagramHref, icon: '/assets/img/icons/instagram.svg', alt: 'Instagram' },
                ].map((item, index) => (
                  <Link
                    key={item.alt}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs_footer_social_link"
                    style={{
                      backgroundColor: SOCIAL_COLORS[index],
                      ['--footer-social-icon-url']: `url("${getAssetPathClient(item.icon)}")`,
                    }}
                    aria-label={item.alt}
                  >
                    <span className="cs_footer_social_icon" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {data.widgets.map((widget, index) => (
            <div className="cs_footer_col" key={index}>
              <div className="cs_footer_widget">
                <h2 className="cs_footer_widget_title">{widget.title}</h2>
                <ul className="cs_footer_widget_nav_list cs_mp_0">
                  {widget.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link href={link.href}>{link.text}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="cs_footer_col">
            <div className="cs_footer_widget">
              <h2 className="cs_footer_widget_title">Surgical Centres</h2>
              <ul className="cs_footer_widget_nav_list cs_mp_0">
                {data.centres.map((centre) => (
                  <li key={centre.label}>
                    <Link href={centre.href}>{centre.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="cs_footer_bottom">
        <div className="container">
          <div className="cs_footer_bottom_in">
            <p className="cs_footer_copyright mb-0">
              Copyright © 2026 Seeds of Innocence Surgical Centre. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
