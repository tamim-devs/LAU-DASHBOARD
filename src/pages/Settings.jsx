import React, { useEffect, useState } from "react";

const Settings = () => {
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    const savedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    setProjectCount(savedProjects.length);
  }, []);

  return (
    <div className="text-white p-8 flex justify-center items-center min-h-screen">
      <div className="bg-white/5 border border-white/10 p-8 rounded-2xl w-full max-w-md text-center">
        
        <h1 className="text-2xl font-bold mb-6">
          Project Statistics
        </h1>

        <div className="text-5xl font-bold text-emerald-500">
          {projectCount}
        </div>

        <p className="mt-4 text-gray-400">
          Total Projects Added
        </p>

      </div>
    </div>
  );
};

export default Settings;
