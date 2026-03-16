import { Request } from 'express';

export interface JwtPayload {
  sub: string;
  email: string;
  tenantId: string;
  role: string;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
  tenantId: string;
}
