import React, { useEffect, useState } from "react";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(saved);
  }, []);

  const handleDelete = (id) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
  };

  return (
    <div className="p-8 text-white space-y-6">
      <h1 className="text-3xl font-bold">
        All Projects
      </h1>

      {projects.length === 0 ? (
        <p className="text-white/50">
          No projects added yet.
        </p>
      ) : (
        projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-800 p-5 rounded flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">
                {project.title}
              </h2>
              <p className="text-sm text-white/50">
                {project.description}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(project.id)}
                className="px-4 py-2 bg-red-500 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Projects;
