"use server";

import { base_url } from "@/config/env.config";
import { redirect } from "next/navigation";
import { FieldValues } from "react-hook-form";

export async function signIn(formData: FieldValues) {
  const res = await fetch(`${base_url}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Invalid credentials");
  }

  if (res.ok) {
    redirect("/dashboard");
  }
}
