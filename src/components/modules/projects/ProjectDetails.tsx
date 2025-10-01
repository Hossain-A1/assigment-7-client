import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ProjectDetailsProps {
  project: {
    title: string;
    description: string;
    features: string[];
    tech: string[];
    thumbnail: string;
    liveLink: string;
    gitBackendLink: string;
    gitForntendLink: string;
  };
}

const techColorMap: Record<string, string> = {
  React: "bg-[var(--tag-react-bg)] text-[var(--tag-react-text)]",
  Node: "bg-[var(--tag-node-bg)] text-[var(--tag-node-text)]",
  MongoDB: "bg-[var(--tag-mongo-bg)] text-[var(--tag-mongo-text)]",
  TailwindCSS: "bg-[var(--tag-tailwind-bg)] text-[var(--tag-tailwind-text)]",
};

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project }) => {
  return (
    <div className='bg-[var(--card)] text-[var(--card-foreground)] rounded-xl shadow-sm p-6 md:p-12 space-y-4'>
      <div className=' flex flex-col md:flex-row gap-8'>
        {/* Image */}
        <div className='relative w-full md:w-1/2 h-64 md:h-auto rounded-lg overflow-hidden shadow-md'>
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className='object-cover'
          />
        </div>

        {/* Details */}
        <div className='flex-1 flex flex-col justify-between'>
          <div>
            <h1 className='text-3xl md:text-4xl font-bold mb-4'>
              {project.title}
            </h1>

            {/* Features */}
            <div className='mb-6'>
              <h2 className='text-xl font-semibold mb-2'>Features:</h2>
              <ul className='list-disc list-inside space-y-1'>
                {project?.features?.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className='mb-6'>
              <h2 className='text-xl font-semibold mb-2'>Tech Stack:</h2>
              <div className='flex flex-wrap gap-2'>
                {project?.tech?.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      techColorMap[tech] || "bg-gray-200 text-black"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className='flex flex-wrap gap-4 mt-4'>
            <Link
              href={project.liveLink}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-2 rounded bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] transition-colors duration-300'
            >
              Live Demo
            </Link>
            <Link
              href={project.gitForntendLink}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-2 rounded bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--secondary-foreground)] hover:text-[var(--secondary)] transition-colors duration-300'
            >
              Git Frontend
            </Link>
            <Link
              href={project.gitBackendLink}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-2 rounded bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)] hover:text-[var(--accent)] transition-colors duration-300'
            >
              Git Backend
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h2 className='text-xl font-semibold mb-1'>Description:</h2>

        <p className='text-[var(--muted-foreground)] mb-6'>
          {project.description}
        </p>
      </div>
    </div>
  );
};

export default ProjectDetails;
