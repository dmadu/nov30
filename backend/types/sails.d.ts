/**
 * Type declarations for the Sails globals used by the RAD backend.
 * No `any`: every helper and config section is typed explicitly.
 */
import type { Project, RadConfig, Task, UserIdentity } from './domain';
import type { RadConfigValidationResult } from '../lib/rad-config-validation';

type CustomConfig = typeof import('../config/custom').custom;

declare global {
  interface SailsLog {
    error(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    info(...args: unknown[]): void;
