import ProjectCard from "@/components/modules/projects/ProjectCard";
import { base_url } from "@/config/env.config";
import { ProjectType } from "@/types";
import { Metadata } from "next";
import { toast } from "sonner";

export const metadata: Metadata = {
  title: "Project Page",
  description: "Showcase of all projects developed by the owner, highlighting features, technologies used, and live demos. Explore interactive project cards with detailed descriptions and links to code repositories.",
};


const ProjectsPage = async () => {
  let projects = [];

  try {
    const res = await fetch(`${base_url}/projects`, {
      cache: "no-store",
    });

    const data = await res.json();

    projects = data;
  } catch (error) {
    if (error instanceof Error) {
      toast.error(error.message);
    }
  }

  return (
    <div className='container mx-auto px-4 py-12 '>
      <h1 className='text-4xl font-bold mb-8 text-center'>My Projects</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
        {projects.map((project: ProjectType) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
