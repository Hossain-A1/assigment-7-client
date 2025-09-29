"use server";
import { LoginFormValues } from "@/components/modules/auth/LoginForm";
import { redirect } from "next/navigation";

export const signIn = async (data: LoginFormValues) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  });

  if (res?.ok) {
    redirect("/dashboard");
  } else {
    console.log(await res.text());
  }
  return await res.json();
};
