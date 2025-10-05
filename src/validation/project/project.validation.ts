import z from "zod";

// Zod schema matching backend
const projectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  features: z.string().min(1, "At least one feature required"),
  tech: z.string().min(1, "At least one tech required"),
  thumbnail: z
    .instanceof(File, { message: "Thumbnail is required" })
    .optional(),
  liveLink: z.string().url().optional(),
  gitBackendLink: z.string().url().optional(),
  gitForntendLink: z.string().url().optional(),
});

const updateProjectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").optional(),
  description: z.string().min(10, "Description must be at least 10 characters").optional(),
  features: z.string().min(1, "At least one feature required").optional(),
  tech: z.string().min(1, "At least one tech required").optional(),
  thumbnail: z
    .instanceof(File, { message: "Thumbnail is required" })
    .optional(),
  liveLink: z.string().url().optional(),
  gitBackendLink: z.string().url().optional(),
  gitForntendLink: z.string().url().optional(),
});


export type ProjectFormValues = z.infer<typeof projectSchema>;
export type updateProjectFormValues = z.infer<typeof updateProjectSchema>;

export { projectSchema ,updateProjectSchema};
