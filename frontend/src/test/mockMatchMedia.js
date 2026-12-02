/**
 * Shared window.matchMedia mock for Vitest + jsdom.
 *
 * jsdom does not implement matchMedia, but MUI's useMediaQuery relies on it. This helper
 * installs a complete MediaQueryList-like object (matches, media, onchange, addEventListener,
 * removeEventListener, addListener, removeListener, dispatchEvent) so useMediaQuery runs
 * without errors. The matched value can be switched per test:
 *
 *   mockMatchMedia(true);   // every query matches (desktop, md and up)
 *   mockMatchMedia(false);  // no query matches (mobile, below md)
 *   mockMatchMedia(1024);   // evaluate min-width / max-width queries against a viewport width
 *   mockMatchMedia((query) => query.includes('768px'));
 *
 * resetMatchMedia() restores the default (non-matching) mock between tests.
 */

const DEFAULT_MATCHES = false;

function parsePixels(query, feature) {
  const pattern = new RegExp(`\\(\\s*${feature}\\s*:\\s*([\\d.]+)px\\s*\\)`);
  const result = pattern.exec(query);
  return result ? Number.parseFloat(result[1]) : null;
}

function matchesWidth(query, width) {
  const minWidth = parsePixels(query, 'min-width');
  const maxWidth = parsePixels(query, 'max-width');
  if (minWidth === null && maxWidth === null) {
    return false;
  }
  const aboveMin = minWidth === null || width >= minWidth;
  const belowMax = maxWidth === null || width <= maxWidth;
  return aboveMin && belowMax;
}

function toMatcher(setting) {
  if (typeof setting === 'function') {
    return (query) => Boolean(setting(query));
  }
  if (typeof setting === 'number') {
    return (query) => matchesWidth(query, setting);
  }
  if (setting !== null && typeof setting === 'object' && 'matches' in setting) {
    return () => Boolean(setting.matches);
  }
  return () => Boolean(setting);
}

export function createMatchMedia(setting = DEFAULT_MATCHES) {
  const matcher = toMatcher(setting);

  return function matchMedia(query) {
    const listeners = new Set();

    const mediaQueryList = {
      matches: matcher(query),
      media: query,
      onchange: null,
      addEventListener(type, listener) {
        if (type === 'change' && typeof listener === 'function') {
          listeners.add(listener);
        }
      },
      removeEventListener(type, listener) {
        if (type === 'change') {
          listeners.delete(listener);
        }
      },
      addListener(listener) {
        if (typeof listener === 'function') {
          listeners.add(listener);
        }
      },
      removeListener(listener) {
        listeners.delete(listener);
      },
      dispatchEvent(event) {
        if (event && event.type === 'change') {
          listeners.forEach((listener) => listener(event));
          if (typeof mediaQueryList.onchange === 'function') {
            mediaQueryList.onchange(event);
          }
        }
        return true;
      },
    };

    return mediaQueryList;
  };
}

function install(matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: matchMedia,
  });
  return matchMedia;
}

/**
 * Installs the mock on window.matchMedia. Call it before rendering, because components
 * read useMediaQuery on mount.
 */
export function mockMatchMedia(setting = DEFAULT_MATCHES) {
  return install(createMatchMedia(setting));
}

/** Restores the default, non-matching mock so cases cannot leak into each other. */
export function resetMatchMedia() {
  return install(createMatchMedia(DEFAULT_MATCHES));
}

export const setMatchMedia = mockMatchMedia;
export const installMatchMedia = mockMatchMedia;
export const restoreMatchMedia = resetMatchMedia;

// Ensure a usable default exists whenever this module is loaded (for example from setup.js).
if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  resetMatchMedia();
}

export default mockMatchMedia;
