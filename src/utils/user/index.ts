"use client";

import { base_url } from "@/config/env.config";

async function getUserData() {
  try {
    const res = await fetch(`${base_url}/auth/me`);

    const result = await res.json();

    if (!res.ok) {
      return { ok: false, message: result.message || "featch failed" };
    }

    return { ok: true, user: result };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { ok: false, message: error.message || "Something went wrong" };
    }
    return { ok: false, message: "Something went wrong" };
  }
}

export { getUserData };
