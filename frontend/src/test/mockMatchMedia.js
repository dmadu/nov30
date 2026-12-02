const MIN_WIDTH = /min-width:\s*([\d.]+)px/;
const MAX_WIDTH = /max-width:\s*([\d.]+)px/;

const normalizeQuery = (query) =>
  String(query)
    .replace(/^@media\s?/, '')
    .replace(/\s/g, '');

const matchesWidth = (query, width) => {
  const min = MIN_WIDTH.exec(query);
  const max = MAX_WIDTH.exec(query);
  if (!min && !max) {
    return false;
  }
  if (min && width < Number(min[1])) {
    return false;
  }
  if (max && width > Number(max[1])) {
    return false;
  }
  return true;
};

/**
 * Replaces window.matchMedia with a mock.
 * Pass a number to simulate a viewport width in px (min-width / max-width queries are evaluated),
 * or a query string to make exactly that query match.
 */
export function mockMatchMedia(widthOrQuery) {
  const matcher =
    typeof widthOrQuery === 'number'
      ? (query) => matchesWidth(query, widthOrQuery)
      : (query) => normalizeQuery(query) === normalizeQuery(widthOrQuery);

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query) => ({
      matches: matcher(query),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
