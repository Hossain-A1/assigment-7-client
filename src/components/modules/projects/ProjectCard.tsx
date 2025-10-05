"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface ProjectProps {
  project: {
    id: string;
    title: string;
    slug: string;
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

const ProjectCard: React.FC<ProjectProps> = ({ project }) => {
  const router = useRouter();
  return (
    <div onClick={() => router.push(`/projects/${project.slug}`)}>
      <div className='relative cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 group bg-[var(--card)] text-[var(--card-foreground)]'>
        <div className='relative w-full h-64'>
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className='object-cover transform group-hover:scale-110 transition-transform duration-300'
          />
        </div>

        {/* Overlay */}
        <div className='absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity ease-in-out duration-700 flex flex-col justify-center items-center text-center p-4'>
          <h2 className='text-xl font-bold mb-2'>{project.title}</h2>
          <p className='text-sm mb-4'>{project.description}</p>

          {/* Tech tags */}
          <div className='flex flex-wrap gap-2 mb-4 justify-center'>
            {project.tech.map((tech) => (
              <span
                key={tech}
                className={`px-2 py-1 rounded text-xs font-semibold ${
                  techColorMap[tech] || "bg-gray-300 text-black"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={project.liveLink}
            target='_blank'
            rel='noopener noreferrer'
            className='px-4 py-2 rounded bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] transition-colors duration-300'
            onClick={(e) => e.stopPropagation()}
          >
            Live Demo
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
