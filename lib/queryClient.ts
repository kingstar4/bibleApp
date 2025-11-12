"use client";
// Deterministic client creation useState(makeQueryClient) lazily creates one QueryClient.
// A single factory (makeQueryClient) centralizes defaults for consistency & testability.

import { QueryClient } from "@tanstack/react-query";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: (failureCount, error: any) => {
          // Don’t retry client errors (400/404), retry others up to 2x
          if (error?.status && error.status < 500) return false;
          return failureCount < 2;
        },
        refetchOnWindowFocus: false,
        staleTime: 10_000,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}
