import axios from "axios";
import type { AxiosInstance } from "axios";

// const baseURL = "http://127.0.0.1:8000/api";
const baseURL = "/api";

export const _axios: AxiosInstance = axios.create({
  baseURL,
});
