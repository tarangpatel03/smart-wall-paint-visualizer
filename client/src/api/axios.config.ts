import axios from "axios";

import { handleResponseError } from "./interceptor.util";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.response.use((response) => response, handleResponseError);
