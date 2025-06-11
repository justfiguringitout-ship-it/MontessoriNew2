import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';
import api from '../../lib/api'; // Assuming a default export from api.js

const FileUpload = ({ onUploadSuccess, onUploadError }) => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: 'image/jpeg, image/png, application/pdf',
    multiple: false,
  });

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setProgress(0);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percentCompleted);
        },
      });

      if (onUploadSuccess) {
        onUploadSuccess(response.data);
      }
    } catch (err) {
      const uploadError = err.response?.data?.error || 'File upload failed.';
      setError(uploadError);
      if (onUploadError) {
        onUploadError(uploadError);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
    setError(null);
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`p-6 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center">
          <UploadCloud className="w-12 h-12 text-gray-400 mb-2" />
          {isDragActive ? (
            <p className="text-green-600">Drop the file here ...</p>
          ) : (
            <p className="text-gray-500">Drag & drop a file here, or click to select</p>
          )}
          <p className="text-xs text-gray-400 mt-1">PNG, JPG or PDF up to 5MB</p>
        </div>
      </div>

      {file && (
        <div className="mt-4 p-4 border rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileIcon className="w-6 h-6 text-gray-500" />
            <span className="text-sm font-medium">{file.name}</span>
            <span className="text-xs text-gray-400">({(file.size / 1024).toFixed(2)} KB)</span>
          </div>
          <button onClick={removeFile} className="text-gray-500 hover:text-red-500">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {isUploading && (
        <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-green-600 h-2.5 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <button
        onClick={handleUpload}
        disabled={!file || isUploading}
        className="mt-4 w-full h-10 rounded-md bg-green-600 text-white font-medium hover:bg-green-700 disabled:bg-gray-400"
      >
        {isUploading ? 'Uploading...' : 'Upload File'}
      </button>
    </div>
  );
};

export default FileUpload; 