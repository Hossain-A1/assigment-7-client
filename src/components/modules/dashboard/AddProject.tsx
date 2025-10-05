/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ProjectFormValues,
  projectSchema,
} from "@/validation/project/project.validation";
import { toast } from "sonner";
import { createProject } from "@/utils/admin/projectAction";

export default function AddProject() {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      description: "",
      features: "",
      tech: "",
      liveLink: "",
      gitBackendLink: "",
      gitForntendLink: "",
    },
  });

  const onSubmit = async (data: ProjectFormValues) => {
    try {
      const result = await createProject(data);

      if (result.ok) {
        toast.success("Project added successfully!");
      } else {
        toast.error(result.message);
        console.log(result);
      }
    } catch (err: any) {
      console.error("Project added failed:", err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className='w-full h-full mt-4 sm:mt-8 lg:m-16 px-4 sm:px-6 lg:px-8'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='grid grid-cols-1 md:grid-cols-2 gap-6'
        >
          {/* Title */}
          <FormField
            control={form.control}
            name='title'
            render={({ field }) => (
              <FormItem className='col-span-1 md:col-span-2'>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='Project Title' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Description */}
          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem className='col-span-1 md:col-span-2'>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    className='w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
                    placeholder='Project Description'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Features */}
          <FormField
            control={form.control}
            name='features'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Feature</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder='separate by coma (,) Feature'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Tech */}
          <FormField
            control={form.control}
            name='tech'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tech</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder='separate by coma (,) Technology'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Thumbnail */}
          <FormField
            control={form.control}
            name='thumbnail'
            render={({ field }) => (
              <FormItem className='col-span-1 md:col-span-2'>
                <FormLabel>Thumbnail</FormLabel>
                <FormControl>
                  <input
                    type='file'
                    accept='image/*'
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      field.onChange(file); // store File in RHF state
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Live Link */}
          <FormField
            control={form.control}
            name='liveLink'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Live Link</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='https://liveproject.com' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Git Backend */}
          <FormField
            control={form.control}
            name='gitBackendLink'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Git Backend Link</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='https://github.com/backend' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Git Frontend */}
          <FormField
            control={form.control}
            name='gitForntendLink'
            render={({ field }) => (
              <FormItem className='col-span-1 md:col-span-2'>
                <FormLabel>Git Frontend Link</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='https://github.com/frontend' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <div className='col-span-1 md:col-span-2 flex justify-end'>
            <Button type='submit' className='mt-2 w-full sm:w-auto'>
              Add Project
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
