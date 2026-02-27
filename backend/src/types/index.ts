import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
}
