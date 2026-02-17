import React, { useState, useEffect } from "react";
import { UploadCloud, X } from "lucide-react";

const ImageUpload = ({ value, onChange }) => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!value) {
      setPreview(null);
      return;
    }

    if (typeof value === "string") {
      setPreview(value);
    } else {
      const objectUrl = URL.createObjectURL(value);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [value]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      onChange(file);
    }
  };

  const removeImage = () => {
    onChange(null);
    setPreview(null);
  };

  return (
    <div className="space-y-4">

      {/* Upload Area */}
      {!preview && (
        <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/20 rounded-2xl cursor-pointer hover:border-emerald-400 transition bg-white/5 backdrop-blur-lg">
          <UploadCloud size={40} className="text-white/60 mb-3" />
          <span className="text-sm text-white/60">
            Click to upload image
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      )}

      {/* Preview */}
      {preview && (
        <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-full object-cover"
          />

          {/* Remove Button */}
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-3 right-3 bg-red-500 p-2 rounded-full hover:scale-110 transition"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
