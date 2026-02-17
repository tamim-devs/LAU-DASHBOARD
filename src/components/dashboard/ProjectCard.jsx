import React from "react";
import { Pencil, Trash2, ExternalLink } from "lucide-react";

const ProjectCard = ({ project, onEdit, onDelete }) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group">

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            typeof project.image === "string"
              ? project.image
              : URL.createObjectURL(project.image)
          }
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Overlay Buttons */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">

          <button
            onClick={() => onEdit(project)}
            className="p-3 bg-emerald-500 rounded-full hover:scale-110 transition"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(project.id)}
            className="p-3 bg-red-500 rounded-full hover:scale-110 transition"
          >
            <Trash2 size={18} />
          </button>

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-blue-500 rounded-full hover:scale-110 transition"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-white/60 line-clamp-3">
          {project.description}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
