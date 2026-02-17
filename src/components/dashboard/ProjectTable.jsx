import React from "react";
import { Pencil, Trash2, ExternalLink } from "lucide-react";

const ProjectTable = ({ projects, onEdit, onDelete }) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl overflow-x-auto">

      <h2 className="text-2xl font-bold mb-6">All Projects</h2>

      {projects.length === 0 ? (
        <p className="text-white/50 text-center py-10">
          No projects added yet.
        </p>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/60 text-sm">
              <th className="py-3">Image</th>
              <th className="py-3">Title</th>
              <th className="py-3">Live</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                {/* Image */}
                <td className="py-4">
                  <img
                    src={
                      typeof project.image === "string"
                        ? project.image
                        : URL.createObjectURL(project.image)
                    }
                    alt={project.title}
                    className="w-16 h-12 object-cover rounded-lg"
                  />
                </td>

                {/* Title */}
                <td className="py-4 font-medium">
                  {project.title}
                </td>

                {/* Live Link */}
                <td className="py-4">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      View <ExternalLink size={14} />
                    </a>
                  )}
                </td>

                {/* Actions */}
                <td className="py-4 text-right space-x-3">

                  <button
                    onClick={() => onEdit(project)}
                    className="p-2 bg-emerald-500 rounded-lg hover:scale-105 transition"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(project.id)}
                    className="p-2 bg-red-500 rounded-lg hover:scale-105 transition"
                  >
                    <Trash2 size={16} />
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProjectTable;
