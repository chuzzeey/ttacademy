'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

const PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || '1141855965276293';
const CONSENT_KEY = 'ttacademy_tracking_consent';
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

function getConsent() {
  if (typeof window === 'undefined') return null;
  const consent = window.localStorage.getItem(CONSENT_KEY);
  return consent === 'granted' ? 'granted' : consent === 'revoked' ? 'revoked' : null;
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
  const initializedRef = useRef(false);
  const lastPageViewRef = useRef('');

  useEffect(() => {
    setConsent(getConsent());
  }, []);

  const initializePixel = useCallback(() => {
    if (pixelInitialized || initializedRef.current || consent !== 'granted') return;
    if (!isMetaTrackingAllowedPath(pathname)) return;
    if (typeof window.fbq !== 'function') return;

    window.fbq('consent', 'grant');
    window.fbq('init', PIXEL_ID);
    pixelInitialized = true;
    initializedRef.current = true;
  }, [consent, pathname]);

  useEffect(() => {
    if (consent !== 'granted') return;
    initializePixel();
  }, [consent, initializePixel]);

  useEffect(() => {
    if (consent !== 'granted' || !isMetaTrackingAllowedPath(pathname)) return;
    if (!initializedRef.current || typeof window.fbq !== 'function') return;

    const route = `${pathname}?${searchParams.toString()}`;
    if (lastPageViewRef.current === route) return;
    lastPageViewRef.current = route;
    window.fbq('track', 'PageView');
  }, [pathname, searchParams, consent]);

  const grantConsent = () => {
    window.localStorage.setItem(CONSENT_KEY, 'granted');
    setConsent('granted');
  };

  const revokeConsent = () => {
    window.localStorage.setItem(CONSENT_KEY, 'revoked');
    window.fbq?.('consent', 'revoke');
    setConsent('revoked');
  };

  const publicPage = isMetaTrackingAllowedPath(pathname);

  return (
    <>
      {publicPage && consent === 'granted' && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          onLoad={() => initializePixel()}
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
      {publicPage && consent === null && (
        <div
          role="dialog"
          aria-label="Tracking consent"
          className="fixed bottom-4 left-4 right-4 z-[100] mx-auto flex max-w-xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:left-auto sm:right-5 sm:flex-row sm:items-center"
        >
          <p className="text-sm leading-5 text-slate-700">
            We use Meta Pixel to measure site visits and registrations. No registration
            details are sent.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={revokeConsent}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={grantConsent}
              className="rounded-lg bg-emerald-800 px-3 py-2 text-xs font-semibold text-white"
            >
              Allow
            </button>
          </div>
        </div>
      )}
    </>
  );
}
