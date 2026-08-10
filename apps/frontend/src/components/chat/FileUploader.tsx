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
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-100/80 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-700 rounded-xl text-xs font-semibold cursor-pointer transition-all shadow-2xs"
        >
          <UploadCloud className="w-4 h-4 text-sky-600" />
          <span>Upload PDF/Ảnh xét nghiệm</span>
        </label>
      ) : (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-800 shadow-sm">
          <FileText className="w-4 h-4 text-sky-600" />
          <span className="max-w-[120px] truncate font-medium">{selectedFile.name}</span>

          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sky-600 hover:text-sky-800 p-0.5"
              title="Xem ảnh"
            >
              <Eye className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            onClick={clearFile}
            type="button"
            className="text-slate-400 hover:text-rose-600 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
