import React, { useState } from 'react';
import { generationAPI } from '../lib/api';
import { Wand2, Loader2, AlertCircle } from 'lucide-react';
import FileUpload from './common/FileUpload';

const ColoringPageGenerator = () => {
  const [prompt, setPrompt] = useState('A friendly dinosaur in a jungle');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedFileUrl, setUploadedFileUrl] = useState(null);

  const handleGenerateFromPrompt = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await generationAPI.generateColoringPage({ prompt });
      triggerPdfDownload(response.data, `coloring-page-${prompt.slice(0, 20)}.pdf`);
    } catch (err) {
      handleError(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUploadSuccess = (data) => {
    console.log('Upload successful:', data);
    setUploadedFileUrl(data.url);
    // You could automatically trigger a new type of generation here
    // e.g., convert the uploaded image to a coloring page
  };
  
  const handleError = (err) => {
    console.error('Operation failed:', err);
    setError(err.response?.data?.error || err.message || 'An unexpected error occurred.');
  };
  
  const triggerPdfDownload = (data, filename) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] p-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Coloring Page Generator</h1>
        <p className="text-gray-600 mb-8">Enter a prompt to create a unique coloring page, or upload your own image.</p>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4 mb-8">
          <label htmlFor="prompt-input" className="font-medium text-gray-700">1. Generate from a Prompt</label>
          <textarea
            id="prompt-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
            rows="3"
            placeholder="e.g., a spaceship landing on the moon"
          />
          <button
            onClick={handleGenerateFromPrompt}
            disabled={isGenerating || !prompt.trim()}
            className="w-full h-12 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:bg-gray-400"
          >
            {isGenerating ? <><Loader2 className="animate-spin" /> Generating...</> : <><Wand2 /> Generate from Prompt</>}
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <label className="font-medium text-gray-700">2. Or Upload Your Own Image</label>
          <FileUpload onUploadSuccess={handleUploadSuccess} onUploadError={handleError} />
          {uploadedFileUrl && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm">
              <p className="text-green-700">
                Successfully uploaded! View your file <a href={uploadedFileUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">here</a>.
              </p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg flex items-center justify-center gap-2">
            <AlertCircle />
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColoringPageGenerator; 