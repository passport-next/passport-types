import type { Request as HttpRequest } from '@passport-next/http-types';

/** The authenticated user supplied by an application. */
export interface User {}

/** Additional authentication details supplied by a strategy. */
export interface AuthInfo {}

/** A request processed by Passport. */
export interface Request extends HttpRequest {
  user?: User;
  authInfo?: AuthInfo;
}
