/**
 * Integration test harness: lifts the Sails app once and exposes the HTTP
 * handler for supertest.
 */
import './env-fixtures';
import path from 'path';
import type { RequestListener } from 'http';
import { Sails } from 'sails';

const APP_PATH = path.resolve(__dirname, '..', '..');

let app: SailsApp | null = null;
let lifting: Promise<SailsApp> | null = null;

export function liftApp(): Promise<SailsApp> {
  if (!lifting) {
    lifting = new Promise<SailsApp>((resolve, reject) => {
      const instance = new Sails();
      instance.lift(
        {
          appPath: APP_PATH,
          port: 0,
          log: { level: 'error' },
        },
        (err) => {
          if (err) {
            lifting = null;
            reject(err);
            return;
          }
          app = instance;
          resolve(instance);
        }
      );
    });
  }
  return lifting;
}

export function lowerApp(): Promise<void> {
  const instance = app;
  app = null;
  lifting = null;
  if (!instance) {
    return Promise.resolve();
  }
  return new Promise<void>((resolve, reject) => {
    instance.lower((err) => (err ? reject(err) : resolve()));
  });
}

export function getApp(): SailsApp {
  if (!app) {
    throw new Error('Sails app is not lifted; call liftApp() first');
  }
  return app;
}

export function getHttpApp(): RequestListener {
  const http = getApp().hooks.http;
  if (!http) {
    throw new Error('Sails http hook is not available');
  }
  return http.app;
}
