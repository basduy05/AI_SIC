'use client';

import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, X, Eye } from 'lucide-react';

interface FileUploaderProps {
  onFileSelected: (file: File) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelected }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelected(file);

      if (file.type.startsWith('image/')) {
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,image/*"
        className="hidden"
        id="medical-file-upload"
      />

      {!selectedFile ? (
        <label
          htmlFor="medical-file-upload"
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium cursor-pointer transition-all"
        >
          <UploadCloud className="w-4 h-4 text-sky-400" />
          <span>Upload PDF/Ảnh xét nghiệm</span>
        </label>
      ) : (
        <div className="flex items-center gap-2 px-3 py-1 bg-sky-950/60 border border-sky-600/40 rounded-lg text-xs text-sky-200">
          <FileText className="w-4 h-4 text-sky-400" />
          <span className="max-w-[120px] truncate">{selectedFile.name}</span>

          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 hover:text-sky-300 p-0.5"
              title="Xem ảnh"
            >
              <Eye className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            onClick={clearFile}
            type="button"
            className="text-slate-400 hover:text-rose-400 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
