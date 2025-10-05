import React from "react";
import ProjectDetails from "@/components/modules/projects/ProjectDetails";
import { base_url } from "@/config/env.config";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const res = await fetch(`${base_url}/projects/${slug}`);

  const project = await res.json();

  return {
    title: project?.title,
    description: project?.description,
  };
};

const ProjectDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const res = await fetch(`${base_url}/projects/${slug}`);

  const project = await res.json();

  return (
    project && (
      <div className='container mx-auto px-4 py-12'>
        <ProjectDetails project={project} />
      </div>
    )
  );
};

export default ProjectDetailsPage;
