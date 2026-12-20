/**
 * Configuration and URL utilities for production deployment and QR generation.
 */

const DEFAULT_PRODUCTION_URL = 'https://yeswanth-portfolio.onrender.com';

export const getProductionSiteUrl = () => {
  const envUrl = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_PUBLIC_SITE_URL : undefined;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim() !== '') {
    const cleaned = envUrl.trim().replace(/\/+$/, '');
    if (!cleaned.includes('localhost') && !cleaned.includes('127.0.0.1')) {
      return cleaned;
    }
  }

  // If in browser and running on a live domain (not localhost or loopback)
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1' && !host.startsWith('192.168.')) {
      return window.location.origin;
    }
  }

  // Always return verified production site URL rather than relative path or localhost
  // so scanned QR codes work on mobile cameras even during local preview
  return DEFAULT_PRODUCTION_URL;
};

export const getContactCardUrl = () => {
  const prodBase = getProductionSiteUrl();
  return `${prodBase}/contact-card`;
};
