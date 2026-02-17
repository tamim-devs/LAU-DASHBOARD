import React, { useState, useEffect } from "react";

const ProjectForm = ({ onSubmit, editingProject }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    liveLink: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  // If editing, load data
  useEffect(() => {
    if (editingProject) {
      setFormData(editingProject);
      setPreview(editingProject.image);
    }
  }, [editingProject]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      title: "",
      description: "",
      liveLink: "",
      image: null,
    });
    setPreview(null);
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-xl">
      <h2 className="text-2xl font-bold mb-6">
        {editingProject ? "Update Project" : "Add New Project"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label className="block mb-2 text-sm text-white/70">
            Project Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 text-sm text-white/70">
            Description
          </label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400"
          />
        </div>

        {/* Live Link */}
        <div>
          <label className="block mb-2 text-sm text-white/70">
            Live Link
          </label>
          <input
            type="url"
            name="liveLink"
            value={formData.liveLink}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 text-sm text-white/70">
            Project Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full text-sm text-white file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:bg-emerald-500 file:text-white
                       hover:file:bg-emerald-600"
          />

          {/* Image Preview */}
          {preview && (
            <div className="mt-4">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-xl border border-white/10"
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 font-semibold hover:scale-[1.02] transition"
        >
          {editingProject ? "Update Project" : "Add Project"}
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;
