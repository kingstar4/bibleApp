"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/api";
import { QK } from "@/lib/queryKeys";

export type SearchScriptureResponse = {
  hits: { reference: string; text: string; book: string; chapter: number; verse: number }[];
  total: number;
};

export function useSearchScripture(query: string | null, limit = 20) {
  const enabled = !!query && query.trim().length >= 3;

  return useQuery({
    queryKey: QK.search(query ?? "", limit),
    enabled,
    queryFn: async ({ signal }) => {
      // POST with JSON body; still cancelable via AbortSignal
      const res = await api.post<SearchScriptureResponse>(
        "/v1/search_scripture",
        { query, limit }, // <-- body shape: align with backend contract
        { signal }
      );
      return res.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    placeholderData: (prev) => prev,
  });
}
