/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { base_url } from "@/config/env.config";
import useSWR, { SWRConfiguration } from "swr";

// Fetcher function that prepends base_url
const fetcher = async (endpoint: string) => {
  const res = await fetch(`${base_url}${endpoint}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (!res.ok) {
    const error = new Error(`Failed to fetch: ${res.status}`);
    throw error;
  }

  return res.json();
};

export const useFetch = <T = any>(
  endpoint: string,
  config?: SWRConfiguration
) => {
  const { data, error, isLoading, mutate } = useSWR<T>(
    endpoint,
    fetcher,
    config
  );

  return {
    data,
    isLoading,
    isError: !!error,
    mutate,
  };
};
