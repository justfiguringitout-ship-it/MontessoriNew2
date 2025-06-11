import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { generationAPI } from '../lib/api';
import { BookOpen, ChevronRight, Wand2, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Screen7State2MathWorksheetCustomization = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [problemType, setProblemType] = useState('addition');
  const [difficulty, setDifficulty] = useState('easy');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateWorksheet = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await generationAPI.generateWordWorksheet({
        worksheetType: 'math',
        problemType,
        difficulty,
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `math-worksheet-${problemType}-${difficulty}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
    } catch (err) {
      console.error('Generation failed:', err);
      setError(err.response?.data?.error || err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        18
      </div>
      
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </div>
            <nav className="flex items-center gap-8">
              <button onClick={() => navigate('/generate')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generate Activities
              </button>
              <button onClick={() => navigate('/collections')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button onClick={() => navigate('/generators')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Generators
              </button>
              <button onClick={() => navigate('/subscription')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-20">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => navigate('/generators')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Generators
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <button onClick={() => navigate('/generators/math')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Math Worksheets
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <span className="text-[14px] font-medium text-[#2C2C2C]">Customize Math Worksheet</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
            Create Math Worksheet
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
            Generate structured math practice with pictures and fun visual elements. Each worksheet contains 8 randomized problems.
          </p>
        </div>

        <div className="space-y-6 max-w-lg">
            {/* Problem Type Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <label className="block font-medium mb-3 text-gray-700">Problem Type</label>
              <select
                value={problemType}
                onChange={(e) => setProblemType(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 focus:ring-opacity-50"
              >
                <option value="addition">Addition</option>
                <option value="subtraction">Subtraction</option>
              </select>
            </div>

            {/* Difficulty Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <label className="block font-medium mb-3 text-gray-700">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 focus:ring-opacity-50"
              >
                <option value="easy">Easy (Numbers 1-10)</option>
                <option value="medium">Medium (Numbers 10-50)</option>
                <option value="hard">Hard (Numbers 50-100)</option>
              </select>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateWorksheet}
              disabled={isGenerating}
              className="w-full h-12 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:bg-gray-400"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 />
                  Generate Worksheet
                </>
              )}
            </button>
            
            {error && (
              <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg flex items-center justify-center gap-2">
                <AlertCircle />
                <p><strong>Error:</strong> {error}</p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Screen7State2MathWorksheetCustomization; 