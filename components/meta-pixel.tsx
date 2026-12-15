'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { OPEN_PRIVACY_SETTINGS_EVENT } from './privacy-settings-button';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

const PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || '1141855965276293';
const CONSENT_KEY = 'ttacademy_tracking_consent';
const TRACKING_MODE_COOKIE = 'ttacademy_meta_pixel_mode';
const LEAD_KEY_PREFIX = 'ttacademy_meta_lead_';

const PRIVATE_PATH_PREFIXES = [
  '/dashboard',
  '/admin-login',
  '/classroom',
  '/academy/classroom',
  '/teachers',
];

let pixelInitialized = false;

export function isMetaTrackingAllowedPath(pathname: string) {
  return !PRIVATE_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function getAutomaticTrackingMode() {
  if (typeof document === 'undefined') return false;
  return document.cookie
    .split(';')
    .some((cookie) => cookie.trim() === `${TRACKING_MODE_COOKIE}=automatic`);
}

function getConsent(): 'granted' | 'revoked' | null {
  if (typeof window === 'undefined') return null;
  const consent = window.localStorage.getItem(CONSENT_KEY);
  if (consent === 'granted' || consent === 'revoked') return consent;
  return getAutomaticTrackingMode() ? 'granted' : null;
}

export function trackMetaLead(registrationId: string) {
  if (typeof window === 'undefined' || !window.fbq) return;
  if (getConsent() !== 'granted') return;

  const pathname = window.location.pathname;
  if (!isMetaTrackingAllowedPath(pathname)) return;

  const key = `${LEAD_KEY_PREFIX}${registrationId}`;
  if (window.sessionStorage.getItem(key) === 'sent') return;

  const sourceUrl = `${window.location.origin}${pathname}`;
  window.fbq('track', 'Lead', {
    source_domain: window.location.hostname,
    source_url: sourceUrl,
  });
  window.sessionStorage.setItem(key, 'sent');
}

export function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [consent, setConsent] = useState<'granted' | 'revoked' | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const initializedRef = useRef(false);
  const lastPageViewRef = useRef('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setConsent(getConsent());
  }, []);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (settingsOpen && !dialog.open) dialog.showModal();
    if (!settingsOpen && dialog.open) dialog.close();
  }, [settingsOpen]);

  const initializePixel = useCallback(() => {
    if (consent !== 'granted' || !isMetaTrackingAllowedPath(pathname)) return false;
    if (typeof window.fbq !== 'function') return false;

    window.fbq('consent', 'grant');
    if (!pixelInitialized && !initializedRef.current) {
      window.fbq('init', PIXEL_ID);
      pixelInitialized = true;
    }
    initializedRef.current = true;
    return true;
  }, [consent, pathname]);

  const trackPageView = useCallback(() => {
    if (consent !== 'granted' || !isMetaTrackingAllowedPath(pathname)) return;
    if (!initializePixel() || typeof window.fbq !== 'function') return;

    const route = `${pathname}?${searchParams.toString()}`;
    if (lastPageViewRef.current === route) return;
    lastPageViewRef.current = route;
    window.fbq('track', 'PageView');
  }, [consent, initializePixel, pathname, searchParams]);

  useEffect(() => {
    trackPageView();
  }, [trackPageView]);

  const grantConsent = () => {
    window.localStorage.setItem(CONSENT_KEY, 'granted');
    setConsent('granted');
    setSettingsOpen(false);
  };

  const revokeConsent = () => {
    window.localStorage.setItem(CONSENT_KEY, 'revoked');
    window.fbq?.('consent', 'revoke');
    setConsent('revoked');
    setSettingsOpen(false);
  };

  const publicPage = isMetaTrackingAllowedPath(pathname);
  const status =
    consent === 'revoked'
      ? 'Meta Pixel is off based on your saved preference.'
      : consent === 'granted' && getAutomaticTrackingMode()
        ? 'Meta Pixel is enabled automatically in your region. You can turn it off at any time.'
        : consent === 'granted'
          ? 'Meta Pixel is on based on your saved preference.'
          : 'Meta Pixel is off until you choose to enable it.';

  return (
    <>
      {publicPage && consent === 'granted' && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          onLoad={trackPageView}
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
              (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
            `,
          }}
        />
      )}
      <dialog
        ref={dialogRef}
        aria-labelledby="tracking-settings-title"
        aria-describedby="tracking-settings-description"
        onClose={() => setSettingsOpen(false)}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Your privacy
              </p>
              <h2 id="tracking-settings-title" className="mt-2 text-xl font-semibold">
                Privacy settings
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close privacy settings"
              onClick={() => setSettingsOpen(false)}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <p
            id="tracking-settings-description"
            className="mt-4 text-sm leading-6 text-slate-600"
          >
            Meta Pixel measures site visits and registrations. No registration details are sent.
          </p>
          <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700" aria-live="polite">
            {status}
          </p>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={revokeConsent}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              Keep Meta Pixel off
            </button>
            <button
              type="button"
              onClick={grantConsent}
              className="rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              Allow Meta Pixel
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
