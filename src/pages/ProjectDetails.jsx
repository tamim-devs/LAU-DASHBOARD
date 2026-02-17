import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ExternalLink, ArrowLeft } from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("projects")) || [];

    const found = saved.find((p) => p.id.toString() === id);
    setProject(found);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] text-white">
        Project not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white px-6 py-20 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/20 blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/20 blur-[150px]" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Back */}
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-10 transition"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>

        {/* Image */}
        <div className="rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img
            src={
              typeof project.image === "string"
                ? project.image
                : URL.createObjectURL(project.image)
            }
            alt={project.title}
            className="w-full h-[350px] md:h-[500px] object-cover"
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          {project.title}
        </h1>

        {/* Description */}
        <p className="text-white/70 text-lg leading-8 mb-10">
          {project.description}
        </p>

        {/* Live Button */}
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 font-semibold hover:scale-105 transition"
          >
            🚀 Visit Live Site
            <ExternalLink size={18} />
          </a>
        )}

      </div>
    </div>
  );
};

export default ProjectDetails;
