import axios from "axios";

// Rejects with the server's { message } so callers show one readable error.
export const handleResponseError = (error: unknown): Promise<never> => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return Promise.reject(
      new Error(error.response?.data?.message ?? "Network error"),
    );
  }
  return Promise.reject(error);
};
