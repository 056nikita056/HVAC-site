import { UserRole } from '@repo/database';

export interface JwtPayload {
  sub: number;
  email: string;
  name: string;
  role: UserRole;
  type: 'access' | 'refresh';
  jti: string;
  iat?: number;
  exp?: number;
}

