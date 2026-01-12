export interface GenericResponse<T> {
  data: T;
  message: string;
  status: boolean;
}

export interface Pagination<T> {
  edges: T[];
  totalCount: number;
  pageInfo: {
    endCursor: string;
    startCursor: string;
    hasNextPage: string;
    hasPreviousPage: string;
  }
}

export interface PaginationParams {
  limit?: number;
  next?: string;
  prev?: string;
}