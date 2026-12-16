/**
 * Mocha root hooks: lift Sails once (environment 'test') and lower after the suite.
 */
import * as fs from 'fs';
import * as net from 'net';
import * as path from 'path';
import sailsModule = require('sails');

const appPath = path.resolve(__dirname, '..', '..');

let app: SailsApp | undefined;
let port = 0;

// lib/env.ts does not exist yet; later tasks add dummy env values here.
process.env.NODE_ENV = 'test';

function readSailsrcHooks(): Record<string, boolean> {
  const raw = fs.readFileSync(path.join(appPath, '.sailsrc'), 'utf8');
  const parsed = JSON.parse(raw) as { hooks?: Record<string, boolean> };
  return parsed.hooks ?? {};
}

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.once('error', reject);
    srv.listen(0, () => {
      const addr = srv.address();
      const found = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(found));
    });
  });
}

export function getSails(): SailsApp {
  if (!app) {
    throw new Error('Sails app is not lifted');
  }
  return app;
}

export function getBaseUrl(): string {
  return `http://127.0.0.1:${port}`;
}

export const mochaHooks = {
  async beforeAll(this: Mocha.Context): Promise<void> {
    this.timeout(60000);
    port = await getFreePort();
    const SailsCtor = sailsModule.constructor;
    const instance = new SailsCtor();
    await new Promise<void>((resolve, reject) => {
      instance.lift(
        {
          appPath,
          environment: 'test',
          port,
          log: { level: 'error' },
          hooks: readSailsrcHooks(),
          globals: { sails: true, _: false, async: false, models: false },
          moduleloader: { sourceExt: ['js', 'ts'], configExt: ['js', 'json', 'ts'] },
        },
        (err) => (err ? reject(err) : resolve()),
      );
    });
    app = instance;
  },
  async afterAll(this: Mocha.Context): Promise<void> {
    this.timeout(30000);
    if (!app) {
      return;
    }
    const current = app;
    await new Promise<void>((resolve, reject) => {
      current.lower((err) => (err ? reject(err) : resolve()));
    });
    app = undefined;
  },
};
