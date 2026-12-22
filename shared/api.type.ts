// Every API response, success or error. Errors have result false and payload null.
export interface ApiResponse<P> {
  requestId: string;
  result: boolean;
  message: string;
  payload: P;
  statusCode: number;
}
