import assert from 'assert';
import {
  DEFAULT_DIRECTLINE_ENDPOINT,
  DEFAULT_GRAPH_BASE_URL,
  DEFAULT_PORT,
  getLogLevel,
  loadEnv,
  optionalEnv,
  parseList,
  requireEnv,
} from '../../lib/env';
import { TEST_ENV } from '../support/env-fixtures';

describe('lib/env', () => {
  let snapshot: Record<string, string | undefined>;

  beforeEach(() => {
    snapshot = { ...process.env };
  });

  afterEach(() => {
    for (const key of Object.keys(process.env)) {
      if (!(key in snapshot)) {
        delete process.env[key];
      }
    }
    for (const [key, value] of Object.entries(snapshot)) {
      if (value !== undefined) {
        process.env[key] = value;
      }
    }
  });

  function setRequired(): void {
    for (const [name, value] of Object.entries(TEST_ENV)) {
      process.env[name] = value;
    }
  }

  describe('requireEnv', () => {
    it('throws the exact message for an unset variable', () => {
      delete process.env.RAD_TEST_UNSET_VAR;
      assert.throws(() => requireEnv('RAD_TEST_UNSET_VAR'), {
        message: 'Missing required environment variable: RAD_TEST_UNSET_VAR',
      });
    });

    it('throws the exact message for an empty variable', () => {
      process.env.RAD_TEST_EMPTY_VAR = '';
      assert.throws(() => requireEnv('RAD_TEST_EMPTY_VAR'), {
        message: 'Missing required environment variable: RAD_TEST_EMPTY_VAR',
      });
    });

    it('returns the value when set', () => {
      process.env.RAD_TEST_SET_VAR = 'value';
      assert.strictEqual(requireEnv('RAD_TEST_SET_VAR'), 'value');
    });
  });

  describe('optionalEnv', () => {
    it('returns the default when unset', () => {
      delete process.env.RAD_TEST_OPTIONAL;
      assert.strictEqual(optionalEnv('RAD_TEST_OPTIONAL', 'fallback'), 'fallback');
      assert.strictEqual(optionalEnv('RAD_TEST_OPTIONAL'), undefined);
    });

    it('returns the default when empty', () => {
      process.env.RAD_TEST_OPTIONAL = '';
      assert.strictEqual(optionalEnv('RAD_TEST_OPTIONAL', 'fallback'), 'fallback');
    });

    it('returns the value when set', () => {
      process.env.RAD_TEST_OPTIONAL = 'given';
      assert.strictEqual(optionalEnv('RAD_TEST_OPTIONAL', 'fallback'), 'given');
    });

    it('applies documented defaults for optional settings', () => {
      setRequired();
      delete process.env.PORT;
      delete process.env.LOG_LEVEL;
      delete process.env.DIRECTLINE_ENDPOINT;
      delete process.env.GRAPH_BASE_URL;
      delete process.env.GRAPH_OBO_SCOPES;