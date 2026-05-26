export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | undefined>;
}

export interface ApiResponseWithTotal<T> {
  items: T[];
  totalCount: number;
}
