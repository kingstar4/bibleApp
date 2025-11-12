import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 12000,
  withCredentials: false,
});

// Simple response unwrap
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Map network and server errors to a consistent shape
    const status = err?.response?.status;
    const message =
      err?.response?.data?.message ||
      err?.message ||
      "Something went wrong. Please try again.";
    return Promise.reject({ status, message, raw: err });
  }
);


