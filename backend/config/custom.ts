import { loadEnv } from '../lib/env';

// Env-backed settings. Fails at lift if a required variable is missing.
export const custom = loadEnv();
