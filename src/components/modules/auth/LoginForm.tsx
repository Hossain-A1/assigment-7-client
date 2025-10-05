/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signIn } from "@/action/auth/login";
import { loginSchema } from "@/validation/auth/login.validation";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { base_url } from "@/config/env.config";

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  const router = useRouter();
  // // Wrap server action inside RHF validation
  // const onSubmit = async (data: LoginFormValues) => {
  //   try {
  //     await signIn(data);
  //     toast.success("Login has been successfull!");
  //   } catch (err: any) {
  //     console.error("Login failed:", err);
  //   }
  // };

  async function signIn(formData: any) {
    try {
      const res = await fetch(`${base_url}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });
      const data = await res.json();

      if (data?.name) {
        toast.success("Login has been successfull!");
        router.push("/dashboard");
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(signIn)}
        className='flex flex-col gap-6'
      >
        <h1 className='text-2xl text-center mb-4 font-bold'>
          Login to your account
        </h1>

        <div className='grid gap-6'>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type='email' placeholder='m@example.com' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type='password' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type='submit' className='w-full'>
            Login
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default LoginForm;
