// Global Sails typings (script file: no top-level imports).

type UserIdentityType = import('./domain').UserIdentity;

interface SailsRequest {
  method: string;
  path: string;
  url: string;
  headers: Record<string, string | string[] | undefined>;
  params: Record<string, string>;
  query: Record<string, unknown>;
  body?: unknown;
  options?: { action?: string; [key: string]: unknown };
  me?: UserIdentityType;
}

interface SailsResponse {
  status(code: number): SailsResponse;
  json(body: unknown): void;
  send(body?: unknown): void;
  sendFile(filePath: string): void;
  set(name: string, value: string): SailsResponse;
  setHeader(name: string, value: string): void;
  unauthorized(message?: string): void;
  forbidden(message?: string): void;
  notFound(message?: string): void;
  badGateway(message?: string): void;
  serverError(message?: string): void;
}

type SailsPolicy = (req: SailsRequest, res: SailsResponse, proceed: () => void) => unknown;

interface SailsHelperInvocation<T> extends PromiseLike<T> {
  tolerate<U>(exitName: string, handler?: () => U): SailsHelperInvocation<T | U>;
  intercept(exitName: string, handler: () => Error): SailsHelperInv