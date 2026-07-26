import posthog from 'posthog-js';

const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY || 'phc_dummy_key_for_stellar_forge';
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com';

let isInitialized = false;

export const initAnalytics = () => {
  if (typeof window === 'undefined' || isInitialized) return;
  
  isInitialized = true;

  // Only send real requests if a real production API key is supplied
  const isDummyKey = !import.meta.env.VITE_POSTHOG_KEY || POSTHOG_KEY.includes('dummy');

  if (!isDummyKey) {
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
  const isDummyKey = !import.meta.env.VITE_POSTHOG_KEY || POSTHOG_KEY.includes('dummy');
  if (typeof window !== 'undefined' && !isDummyKey && isInitialized) {
    posthog.capture(eventName, properties);
  }
};
