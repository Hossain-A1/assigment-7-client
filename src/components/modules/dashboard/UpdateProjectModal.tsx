
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ProjectType } from "@/types";
import {
  updateProjectSchema,
  updateProjectFormValues,
} from "@/validation/project/project.validation";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { updateProject } from "@/utils/admin/projectAction";

type Props = {
  project: ProjectType;
};
const UpdateProjectModal = ({ project }: Props) => {
  const form = useForm<updateProjectFormValues>({
    resolver: zodResolver(updateProjectSchema),
    defaultValues: {
      title: project.title,
      description: project.description,
      thumbnail: undefined,
      liveLink: project.liveLink,
      gitForntendLink: project.gitForntendLink,
      gitBackendLink: project.gitBackendLink,
      features: project.features.join(", "),
      tech: project.tech.join(", "),
    },
  });

  const onSubmit = async (data: updateProjectFormValues) => {
    const result = await updateProject(project.slug, data);

    if (result.ok) {
      toast.success("Project updated successfully!");
      form.reset();
      
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className='overflow-y-scroll'>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant='outline'
            className='bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
          >
            Update
          </Button>
        </DialogTrigger>

        <DialogContent className='max-w-2xl'>
          <DialogHeader>
            <DialogTitle>Update Project</DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className='grid grid-cols-1 md:grid-cols-2 gap-6  '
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
                      <Textarea {...field} placeholder='Project Description' />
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
                      <Input
                        {...field}
                        placeholder='https://github.com/backend'
                      />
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
                      <Input
                        {...field}
                        placeholder='https://github.com/frontend'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <div className='col-span-1 md:col-span-2 flex justify-end '>
                <Button type='submit' className='mt-2 w-full sm:w-auto'>
                  update Project
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateProjectModal;
