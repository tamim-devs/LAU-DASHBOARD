import React, { useEffect, useState } from "react";
import ProjectForm from "../components/dashboard/ProjectForm";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(saved);
  }, []);

  // Save to localStorage when projects change
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  // ADD / UPDATE
  const handleSubmit = (data) => {
    if (editingProject) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editingProject.id
            ? { ...data, id: p.id }
            : p
        )
      );
      setEditingProject(null);
    } else {
      setProjects((prev) => [
        ...prev,
        { ...data, id: Date.now() },
      ]);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Project Management
        </h1>
        <p className="text-white/60">
          Add or update your portfolio projects
        </p>
      </div>

      <ProjectForm
        onSubmit={handleSubmit}
        editingProject={editingProject}
      />
    </div>
  );
};

export default Dashboard;
