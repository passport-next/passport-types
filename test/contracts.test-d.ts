import type {
  AuthInfo,
  Request,
  User,
} from '@passport-next/passport-types';

declare module '@passport-next/http-types' {
  interface Request {
    tenantId?: string;
  }
}

declare module '@passport-next/passport-types' {
  interface User {
    id: string;
  }

  interface AuthInfo {
    scope?: string[];
  }
}

declare const request: Request;
declare const user: User;
declare const authInfo: AuthInfo;

request.tenantId;
request.user?.id;
user.id;
authInfo.scope;
