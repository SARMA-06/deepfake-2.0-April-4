import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadBox = ({ onUpload, type, label }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    if (onUpload) {
      onUpload(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative w-full glass-card border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center transition-colors min-h-[300px] ${
        isDragging ? 'border-brand-500 bg-brand-500/10' : 'border-gray-600 hover:border-gray-400'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept={type === 'video' ? 'video/*' : type === 'image' ? 'image/*' : '*'}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={handleChange}
      />
      
      {preview ? (
        <div className="flex flex-col items-center gap-4">
          <CheckCircle className="w-16 h-16 text-brand-500" />
          <p className="text-lg font-medium text-white">Upload Complete</p>
          <p className="text-sm text-gray-400">Processing file...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center gap-4 pointer-events-none">
          <div className="p-4 bg-dark-900 rounded-full shadow-lg">
            <UploadCloud className="w-10 h-10 text-brand-500" />
          </div>
          <h3 className="text-xl font-semibold text-white">{label || 'Drag & Drop you file here'}</h3>
          <p className="text-gray-400">or click to browse from your computer</p>
          <div className="mt-4 px-6 py-2 bg-dark-900 rounded-lg text-brand-500 font-medium text-sm border border-brand-500/30">
            Browse Files
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default UploadBox;
