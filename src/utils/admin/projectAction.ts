"use client";

import { ProjectFormValues } from "@/validation/project/project.validation";
import { updateProjectFormValues } from "@/validation/project/project.validation";
async function createProject(formData: ProjectFormValues) {
  const payload = {
    ...formData,
    tech: formData.tech.split(",").map((tech) => tech.trim()),
    features: formData.features.split(",").map((feature) => feature.trim()),
  };
  const form = new FormData();
  form.append("data", JSON.stringify(payload));

  const res = await fetch(`${base_url}/projects/add`, {
    method: "POST",
    body: form,
    credentials: "include",
    cache: "no-store",
  });

  if (!res.ok) {
    return { ok: false, message: "Failed to create project" };
  }

  const data = await res.json();
  return { ok: true, data };
}

// -----------------update project------------------//

async function updateProject(id: string, formData: updateProjectFormValues) {
  try {
    const payload = {
      ...formData,
      tech: formData.tech
        ?.toString()
        .split(",")
        .map((tech) => tech.trim()),
      features: formData.features
        ?.toString()
        .split(",")
        .map((feature) => feature.trim()),
    };
    const form = new FormData();
    form.append("data", JSON.stringify(payload));

    // append file if provided
    if (formData.thumbnail instanceof File) {
      form.append("file", formData.thumbnail);
    }

    const res = await fetch(`${base_url}/projects/${id}`, {
      method: "PATCH",
      body: form,
      credentials: "include",
      cache: "no-store",
    });

    const result = await res.json();

    if (!res.ok) {
      return { ok: false, message: result.message || "Update failed" };
    }

    return { ok: true, data: result };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { ok: false, message: error.message || "Something went wrong" };
    }
    return { ok: false, message: "Something went wrong" };
  }
}

// -----------------delete project------------------//

import { base_url } from "@/config/env.config";

async function deleteProject(id: string) {
  console.log(id);
  try {
    const res = await fetch(`${base_url}/projects/${id}`, {
      method: "DELETE",
      credentials: "include",
      cache: "no-store",
    });

    const result = await res.json();

    if (!res.ok) {
      return { ok: false, message: result.message || "Delete failed" };
    }

    return { ok: true };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { ok: false, message: error.message || "Something went wrong" };
    }
    return { ok: false, message: "Something went wrong" };
  }
}

export { createProject, updateProject, deleteProject };
