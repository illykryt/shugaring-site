/** Envelope returned by every API route. */
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
