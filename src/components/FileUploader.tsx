import React, { useCallback, useState } from 'react';
import { Upload, Image, Video, X, Loader2 } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  isAnalyzing: boolean;
}

export default function FileUploader({ onFileSelect, isAnalyzing }: FileUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  const isValidFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'video/mp4', 'video/mov', 'video/avi'];
    return validTypes.includes(file.type);
  };

  const clearFile = () => {
    setSelectedFile(null);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return <Image className="w-8 h-8 text-blue-500" />;
    }
    return <Video className="w-8 h-8 text-purple-500" />;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative border-4 border-dashed rounded-xl p-8 transition-all duration-300 shadow-lg ${
          dragActive 
            ? 'border-amber-500 bg-amber-50 shadow-xl' 
            : 'border-amber-300 hover:border-amber-400 bg-gradient-to-br from-amber-25 to-yellow-25 hover:shadow-xl'
        } ${isAnalyzing ? 'pointer-events-none opacity-60' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
          accept="image/*,video/*"
          disabled={isAnalyzing}
        />
        
        {selectedFile ? (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-amber-100 p-3 rounded-full border-2 border-amber-300 mr-2">
                {getFileIcon(selectedFile)}
              </div>
              <button
                onClick={clearFile}
                className="ml-4 p-2 rounded-full bg-red-100 hover:bg-red-200 transition-colors border-2 border-red-300 shadow-md"
                disabled={isAnalyzing}
              >
                <X className="w-4 h-4 text-red-600" />
              </button>
            </div>
            <p className="text-sm font-medium text-amber-800 mb-2 font-serif">{selectedFile.name}</p>
            <p className="text-xs text-amber-600 font-serif">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
            {isAnalyzing && (
              <div className="mt-4 flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-amber-600" />
                <span className="text-sm text-amber-700 font-medium font-serif">Investigating Evidence...</span>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="relative mb-6">
              <div className="bg-gradient-to-br from-amber-200 to-yellow-200 p-4 rounded-full border-2 border-amber-400 shadow-lg mx-auto w-fit">
                <Upload className="w-12 h-12 text-amber-800 animate-bounce" />
              </div>
            </div>
            <p className="text-xl font-bold text-amber-800 mb-2 font-serif">
              Submit Evidence for Investigation
            </p>
            <p className="text-sm text-amber-700 mb-4 font-serif">
              Drag and drop your suspicious files here, or click to browse the case files
            </p>
            <p className="text-xs text-amber-600 font-serif italic">
              Accepted Evidence: JPG, PNG, GIF, MP4, MOV, AVI (Maximum 50MB per file)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}