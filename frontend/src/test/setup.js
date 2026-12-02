import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { mockMatchMedia } from './mockMatchMedia';

// Default to a desktop viewport so existing tests see the inline navigation menu.
beforeEach(() => {
  mockMatchMedia(1280);
});

afterEach(() => {
  cleanup();
});
