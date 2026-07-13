import posthog from 'posthog-js';

// Dummy key for MVP validation purposes
const POSTHOG_KEY = 'phc_dummy_key_for_stellar_forge';
const POSTHOG_HOST = 'https://app.posthog.com';

export const initAnalytics = () => {
  if (typeof window !== 'undefined') {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      autocapture: true,
      capture_pageview: true,
      capture_pageleave: true,
    });
  }
};

export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  if (import.meta.env.DEV) {
    console.log(`[Analytics] ${eventName}`, properties);
  }
  if (typeof window !== 'undefined') {
    posthog.capture(eventName, properties);
  }
};
