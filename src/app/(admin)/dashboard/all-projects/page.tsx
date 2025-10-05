import ProjectsList from "@/components/modules/dashboard/ProjectsList";
import { base_url } from "@/config/env.config";
import { ProjectType } from "@/types";
import React from "react";

const AllProjectsPage = async () => {
  const res = await fetch(`${base_url}/projects`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const projects = await res.json();

  return (
    <div className='container mx-auto px-4 py-12 '>
      <h1 className='text-4xl font-bold mb-8 text-center'>My Projects</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
        {projects.map((project: ProjectType) => (
          <ProjectsList key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default AllProjectsPage;
