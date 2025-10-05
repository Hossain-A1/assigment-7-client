// ProjectsList.tsx
"use client";

import React from "react";
import { ProjectType } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ExternalLink, Github } from "lucide-react";
import UpdateProjectModal from "./UpdateProjectModal";
import { toast } from "sonner";
import { deleteProject } from "@/utils/admin/projectAction";

type Props = {
  project: ProjectType;
};

const ProjectsList = ({ project }: Props) => {
  const handleDelete = async (slug: string) => {
    const result = await deleteProject(slug);

    if (result.ok) {
      toast.success("Project deleted successfully!");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className='bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col'>
      {/* Thumbnail */}
      <div className='relative w-full h-48'>
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className='object-cover'
        />
      </div>

      {/* Card Content */}
      <div className='p-4 flex flex-col flex-grow'>
        <h2 className='text-xl font-semibold mb-2'>{project.title}</h2>
        <p className='text-gray-600 text-sm mb-4 line-clamp-3'>
          {project.description}
        </p>

        {/* Tech stack */}
        <div className='flex flex-wrap gap-2 mb-4'>
          {project.tech.map((t, idx) => (
            <span
              key={idx}
              className='bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full'
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className='flex gap-3 mb-4'>
          <Link
            href={project.liveLink}
            target='_blank'
            className='flex items-center gap-1 text-sm text-green-600 hover:underline'
          >
            <ExternalLink size={16} /> Live
          </Link>
          <Link
            href={project.gitForntendLink}
            target='_blank'
            className='flex items-center gap-1 text-sm text-gray-800 hover:underline'
          >
            <Github size={16} /> Frontend
          </Link>
          <Link
            href={project.gitBackendLink}
            target='_blank'
            className='flex items-center gap-1 text-sm text-gray-800 hover:underline'
          >
            <Github size={16} /> Backend
          </Link>
        </div>

        {/* Features */}
        <ul className='text-sm text-gray-700 list-disc list-inside mb-4'>
          {project.features.map((f, idx) => (
            <li key={idx}>{f}</li>
          ))}
        </ul>

        {/* Actions */}
        <div className='flex justify-between mt-auto'>
          <UpdateProjectModal project={project} />

          <button
            onClick={() => handleDelete(project.slug)}
            className='flex items-center gap-1 px-3 py-1 text-sm rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition'
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsList;
