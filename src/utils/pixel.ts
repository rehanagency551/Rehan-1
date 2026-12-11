export const TELEGRAM_INVITE_URL = 'https://t.me/+dMOzDHaA7LU4ODY1';
export const DEFAULT_PIXEL_ID = '1340564521529004';

const PIXEL_STORAGE_KEY = 'tg_landing_meta_pixel_id';
const PIXEL_EVENT_STORAGE_KEY = 'tg_landing_meta_pixel_event';

export type PixelConversionEvent = 'Subscribe' | 'Lead' | 'Contact' | 'CompleteRegistration';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

export function getConfiguredPixelId(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlPixel = params.get('pixel') || params.get('pixel_id');
    if (urlPixel && /^\d{8,20}$/.test(urlPixel.trim())) {
      return urlPixel.trim();
    }
    const stored = window.localStorage.getItem(PIXEL_STORAGE_KEY);
    if (stored && /^\d{8,20}$/.test(stored.trim())) {
      return stored.trim();
    }
  }
  const envPixel = import.meta.env.VITE_META_PIXEL_ID;
  if (typeof envPixel === 'string' && /^\d{8,20}$/.test(envPixel.trim())) {
    return envPixel.trim();
  }
  return DEFAULT_PIXEL_ID;
}

export function getConfiguredPixelEvent(): PixelConversionEvent {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem(PIXEL_EVENT_STORAGE_KEY);
    if (
      stored === 'Subscribe' ||
      stored === 'Lead' ||
      stored === 'Contact' ||
      stored === 'CompleteRegistration'
    ) {
      return stored;
    }
  }
  return 'Subscribe';
}

export function savePixelSettings(pixelId: string, eventName: PixelConversionEvent): void {
  if (typeof window === 'undefined') return;
  const cleanId = pixelId.trim();
  if (cleanId) {
    window.localStorage.setItem(PIXEL_STORAGE_KEY, cleanId);
  } else {
    window.localStorage.removeItem(PIXEL_STORAGE_KEY);
  }
  window.localStorage.setItem(PIXEL_EVENT_STORAGE_KEY, eventName);
}

let initializedPixelId = DEFAULT_PIXEL_ID;

export function initMetaPixel(pixelId: string): boolean {
  if (typeof window === 'undefined' || !pixelId || !/^\d{8,20}$/.test(pixelId)) {
    return false;
  }

  if (!window.fbq) {
    const fbqFunc = function (...args: unknown[]) {
      if (fbqFunc.callMethod) {
        fbqFunc.callMethod(...args);
      } else if (fbqFunc.queue) {
        fbqFunc.queue.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqFunc.push = fbqFunc;
    fbqFunc.loaded = true;
    fbqFunc.version = '2.0';
    fbqFunc.queue = [];

    window.fbq = fbqFunc;
    if (!window._fbq) {
      window._fbq = fbqFunc;
    }

    const existingScript = document.querySelector('script[data-meta-pixel="true"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      script.dataset.metaPixel = 'true';
      document.head.appendChild(script);
    }
    initializedPixelId = '';
  }

  if (initializedPixelId !== pixelId) {
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
    initializedPixelId = pixelId;
  }

  return true;
}

export function trackTelegramConversion(
  pixelId: string,
  eventName: PixelConversionEvent,
  sourceLocation: string
): void {
  if (typeof window === 'undefined' || !pixelId || !window.fbq) {
    return;
  }
  window.fbq('track', eventName, {
    content_name: 'Telegram Channel Invite',
    content_category: 'Community',
    destination_url: TELEGRAM_INVITE_URL,
    cta_location: sourceLocation,
  });
}export const TELEGRAM_INVITE_URL = 'https://t.me/+dMOzDHaA7LU4ODY1';

const PIXEL_STORAGE_KEY = 'tg_landing_meta_pixel_id';
const PIXEL_EVENT_STORAGE_KEY = 'tg_landing_meta_pixel_event';

export type PixelConversionEvent = 'Subscribe' | 'Lead' | 'Contact' | 'CompleteRegistration';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

export function getConfiguredPixelId(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlPixel = params.get('pixel') || params.get('pixel_id');
    if (urlPixel && /^\d{8,20}$/.test(urlPixel.trim())) {
      return urlPixel.trim();
    }
    const stored = window.localStorage.getItem(PIXEL_STORAGE_KEY);
    if (stored && /^\d{8,20}$/.test(stored.trim())) {
      return stored.trim();
    }
  }
  const envPixel = import.meta.env.VITE_META_PIXEL_ID;
  if (typeof envPixel === 'string' && /^\d{8,20}$/.test(envPixel.trim())) {
    return envPixel.trim();
  }
  return '';
}

export function getConfiguredPixelEvent(): PixelConversionEvent {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem(PIXEL_EVENT_STORAGE_KEY);
    if (
      stored === 'Subscribe' ||
      stored === 'Lead' ||
      stored === 'Contact' ||
      stored === 'CompleteRegistration'
    ) {
      return stored;
    }
  }
  return 'Subscribe';
}

export function savePixelSettings(pixelId: string, eventName: PixelConversionEvent): void {
  if (typeof window === 'undefined') return;
  const cleanId = pixelId.trim();
  if (cleanId) {
    window.localStorage.setItem(PIXEL_STORAGE_KEY, cleanId);
  } else {
    window.localStorage.removeItem(PIXEL_STORAGE_KEY);
  }
  window.localStorage.setItem(PIXEL_EVENT_STORAGE_KEY, eventName);
}

let initializedPixelId = '';

export function initMetaPixel(pixelId: string): boolean {
  if (typeof window === 'undefined' || !pixelId || !/^\d{8,20}$/.test(pixelId)) {
    return false;
  }

  if (!window.fbq) {
    const fbqFunc = function (...args: unknown[]) {
      if (fbqFunc.callMethod) {
        fbqFunc.callMethod(...args);
      } else if (fbqFunc.queue) {
        fbqFunc.queue.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqFunc.push = fbqFunc;
    fbqFunc.loaded = true;
    fbqFunc.version = '2.0';
    fbqFunc.queue = [];

    window.fbq = fbqFunc;
    if (!window._fbq) {
      window._fbq = fbqFunc;
    }

    const existingScript = document.querySelector('script[data-meta-pixel="true"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      script.dataset.metaPixel = 'true';
      document.head.appendChild(script);
    }
  }

  if (initializedPixelId !== pixelId) {
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
    initializedPixelId = pixelId;
  }

  return true;
}

export function trackTelegramConversion(
  pixelId: string,
  eventName: PixelConversionEvent,
  sourceLocation: string
): void {
  if (typeof window === 'undefined' || !pixelId || !window.fbq) {
    return;
  }
  window.fbq('track', eventName, {
    content_name: 'Telegram Channel Invite',
    content_category: 'Community',
    destination_url: TELEGRAM_INVITE_URL,
    cta_location: sourceLocation,
  });
}
