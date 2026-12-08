"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaXmark, FaChevronDown } from 'react-icons/fa6';
import { getAssetPathClient } from '@/app/utils/assetPath';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';
import styles from './surgicalHeader.module.scss';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services Overview', href: '/services' },
      ...SURGICAL_SPECIALTIES.map((spec) => ({
        label: spec.title,
        href: spec.href,
      })),
    ],
  },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Centres', href: '/centres' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Book an Appointment', href: '/book-an-appointment', isButton: true },
];

export default function SurgicalSubdomainHeader() {
  const pathname = usePathname() || '/';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeDropdownTimerRef = useRef(null);

  const openServicesDropdown = () => {
    if (closeDropdownTimerRef.current) {
      clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    if (closeDropdownTimerRef.current) {
      clearTimeout(closeDropdownTimerRef.current);
    }
    closeDropdownTimerRef.current = setTimeout(() => {
      setIsServicesOpen(false);
      closeDropdownTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeDropdownTimerRef.current) {
        clearTimeout(closeDropdownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  const isLinkActive = (link) => {
    if (link.isButton) return pathname === link.href || pathname.startsWith(`${link.href}/`);
    if (link.href === '/') return pathname === '/';
    if (link.href === '/services') {
      return pathname === '/services' || pathname.startsWith('/services/') || pathname.startsWith('/treatments');
    }
    if (link.href === '/blogs') {
      return pathname === '/blogs' || pathname.startsWith('/blogs/') || pathname.startsWith('/blog/');
    }
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  return (
    <header
      className={`${styles.subdomainHeader} ${scrolled ? styles.scrolled : ''}`}
      aria-label="Surgical Centre Header"
    >
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.branding}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Seeds of Innocence Surgical Centre - Home"
            >
              <Image
                src={getAssetPathClient('/assets/img/Header Logo.svg')}
                alt="Seeds of Innocence Surgical Centre"
                width={260}
                height={55}
                priority
                className={styles.logo}
              />
            </Link>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            <ul className={styles.navList}>
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link);
                if (link.children) {
                  return (
                    <li
                      key={link.label}
                      className={`${styles.navItem} ${styles.dropdownItem}`}
                      onMouseEnter={openServicesDropdown}
                      onMouseLeave={scheduleCloseServicesDropdown}
                    >
                      <div className={styles.dropdownTriggerRow}>
                        <Link
                          href={link.href}
                          className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          className={styles.dropdownToggleBtn}
                          aria-expanded={isServicesOpen}
                          aria-label="Toggle surgical services menu"
                          onClick={() => setIsServicesOpen((prev) => !prev)}
                        >
                          <FaChevronDown size={11} aria-hidden="true" />
                        </button>
                      </div>
                      {isServicesOpen && (
                        <ul className={styles.dropdownMenu}>
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`${styles.dropdownLink} ${
                                  pathname === child.href ? styles.dropdownLinkActive : ''
                                }`}
                                onClick={() => setIsServicesOpen(false)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.label} className={styles.navItem}>
                    <Link
                      href={link.href}
                      className={
                        link.isButton
                          ? styles.ctaNavButton
                          : `${styles.navLink} ${active ? styles.navLinkActive : ''}`
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <FaXmark size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setIsMobileMenuOpen(false)}
          role="presentation"
        >
          <div
            className={styles.mobileDrawer}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className={styles.mobileDrawerHeader}>
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Seeds of Innocence Surgical Centre - Home"
              >
                <Image
                  src={getAssetPathClient('/assets/img/Header Logo.svg')}
                  alt="Seeds of Innocence Surgical Centre"
                  width={190}
                  height={42}
                  className={styles.mobileLogo}
                />
              </Link>
              <button
                type="button"
                className={styles.mobileCloseBtn}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <FaXmark size={22} />
              </button>
            </div>
            <ul className={styles.mobileNavList}>
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link);
                if (link.children) {
                  return (
                    <li key={link.label} className={styles.mobileNavItem}>
                      <div className={styles.mobileAccordionRow}>
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ''}`}
                          style={{ flex: 1 }}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          className={styles.mobileAccordionBtn}
                          aria-expanded={isMobileServicesOpen}
                          aria-label="Expand surgical services"
                          onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                        >
                          <FaChevronDown
                            size={12}
                            style={{
                              transform: isMobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease',
                            }}
                          />
                        </button>
                      </div>
                      {isMobileServicesOpen && (
                        <ul className={styles.mobileSubList}>
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`${styles.mobileSubLink} ${
                                  pathname === child.href ? styles.mobileSubLinkActive : ''
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.label} className={styles.mobileNavItem}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={
                        link.isButton
                          ? styles.mobileCtaButton
                          : `${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ''}`
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
