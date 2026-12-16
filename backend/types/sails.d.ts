/**
 * Ambient typings for the Sails globals used by this app.
 */

type SailsLogLevel = 'silent' | 'error' | 'warn' | 'debug' | 'info' | 'verbose' | 'silly';

/** Typed shape of sails.config.custom (built by config/custom.ts from lib/env.ts). */
interface CustomConfig {
  runtime: {
    nodeEnv: string | undefined;
    port: number;
    logLevel: SailsLogLevel;
  };
  entra: {
    tenantId: string;
    apiClientId: string;
    apiAudience: string[];
    clientSecret: string;
    spaClientId: string;
    apiScope: string;
  };
  directLine: {
    secret: string;
    endpoint: string;
  };
  graph: {
    baseUrl: string;
    oboScopes: string[];
  };
  auth: {
    /** Maps action identity (e.g. 'projects/list') to required roles (any-of). */
    roleRequirements: Record<string, string[]>;
  };
}

interface SailsLog {
  (...args: unknown[]): void;
  error(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  info(...args: unknown[]): void;
  debug(...args: unknown[]): void;
  verbose(...args: unknown[]): void;
  silly(...args: unknown[]): void;
}

interface SailsConfig {
  custom: CustomConfig;
  port: number;
  environment: string;
  log: { level: SailsLogLevel };
  [key: string]: unknown;
}

interface SailsHooks {
  http?: { app: import('http').RequestListener };
  [name: string]: unknown;
}

interface SailsApp {
  config: SailsConfig;
  log: SailsLog;
  helpers: Record<string, unknown>;
  hooks: SailsHooks;
  lift(config: Record<string, unknown>, cb: (err?: Error | null) => void): void;
  load(config: Record<string, unknown>, cb: (err?: Error | null) => void): void;
  lower(cb: (err?: Error | null) => void): void;
}

declare const sails: SailsApp;

declare module 'sails' {
  export const Sails: new () => SailsApp;
}
