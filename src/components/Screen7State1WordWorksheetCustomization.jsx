import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { generationAPI } from '../lib/api';
import { BookOpen, ChevronRight, Eye, Wand2, Loader2, Download, Save, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Screen7State1WordWorksheetCustomization = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [inputWord, setInputWord] = useState('cat');
  const [selectedFont, setSelectedFont] = useState('dotted');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);
  const [error, setError] = useState(null);

  const fonts = [
    { id: 'print', name: 'Print (Manuscript)', description: 'Simple block letters for beginners' },
    { id: 'cursive', name: 'Cursive', description: 'Connected script letters' },
    { id: 'dotted', name: 'Dotted Trace', description: 'Dotted letters for tracing practice' }
  ];

  const generateWorksheet = async () => {
    setIsGenerating(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const response = await generationAPI.generateWordWorksheet({
        baseWord: inputWord,
        fontStyle: selectedFont,
      });
      
      // The response is a PDF blob. Create a URL and trigger download.
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `word-family-${inputWord}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
    } catch (err) {
      console.error('Generation failed:', err);
      setError(err.response?.data?.message || err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  const worksheetData = generatedContent?.worksheet;
  const tracingWords = worksheetData?.words || [];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        17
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
          <button onClick={() => navigate('/generators/words')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Word Worksheets
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <span className="text-[14px] font-medium text-[#2C2C2C]">Word Family Practice</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
            Customize Word Family Worksheet
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
            Create a custom worksheet for practicing word families. See your changes in real-time.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Controls */}
          <div className="space-y-6">
            {/* Word Input */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label htmlFor="word-input" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-3 tracking-[0.3px]">
                Enter a Single Word
              </label>
              <input
                id="word-input"
                type="text"
                value={inputWord}
                onChange={(e) => setInputWord(e.target.value)}
                className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                placeholder="e.g., cat, book, time"
              />
            </div>

            {/* Font Selection */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-4 tracking-[0.3px]">
                Font Style
              </label>
              <select
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value)}
                className="w-full h-[52px] px-4 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
              >
                {fonts.map((font) => (
                  <option key={font.id} value={font.id}>
                    {font.name}
                  </option>
                ))}
              </select>
               <p className="text-xs text-gray-500 mt-2">{fonts.find(f => f.id === selectedFont)?.description}</p>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateWorksheet}
              disabled={isGenerating || !inputWord.trim()}
              className={`w-full h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 flex items-center justify-center gap-2 ${
                isGenerating || !inputWord.trim()
                  ? 'bg-[#A5D6A7] text-[#2E7D32] cursor-not-allowed'
                  : 'bg-[#2E7D32] text-[#FAFAFA] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)]'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={16} />
                  Generate Worksheet
                </>
              )}
            </button>
            
            {error && (
              <div className="mt-4 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg text-center flex items-center gap-2">
                <AlertCircle size={20} />
                <p><strong>Error:</strong> {error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Live Preview */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Live Preview</h3>
                <div className="flex items-center gap-2">
                  <Eye className="text-[#8C8C8C]" size={16} />
                  <span className="text-[12px] text-[#8C8C8C]">Updates in real-time</span>
                </div>
              </div>

              {/* Worksheet Preview */}
              <div className="border border-[#E8E8E8] rounded-lg p-6 bg-[#FAFAFA] min-h-[500px]">
                {/* Preview Header */}
                <div className="text-center mb-6">
                  <h2 className="text-[20px] font-bold text-[#2C2C2C] mb-2">
                    {worksheetData ? worksheetData.title : "Word Family Worksheet"}
                  </h2>
                  <div className="w-24 h-0.5 bg-[#2E7D32] mx-auto"></div>
                </div>

                {/* Tracing Words Table */}
                {tracingWords.length > 0 ? (
                  <table className="w-full border-collapse">
                    <tbody>
                      {tracingWords.slice(0, 6).map((word, index) => (
                        <tr key={index} className="border-b">
                          <td className="p-2 border-r text-center font-bold text-lg">{index + 1}</td>
                          <td className="p-2 border-r text-2xl font-bold">{word}</td>
                          <td className="p-2 border-r text-2xl text-gray-400 font-tracing">{word}</td>
                          <td className="p-2">
                            <div className="h-8 border-b-2 border-blue-400 border-dashed"></div>
                            <div className="h-8 border-b-2 border-red-400"></div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-center py-20 text-gray-500">
                    <p>Enter a word and click "Generate" to see a preview.</p>
                  </div>
                )}
                
                <div className="mt-6 pt-4 border-t border-[#E8E8E8] text-center">
                  <p className="text-[12px] text-[#8C8C8C]">
                    {worksheetData ? worksheetData.description : `Generated with Montessori Activities`}
                  </p>
                </div>
              </div>

              {/* Preview Actions */}
              <div className="mt-4 flex gap-3">
                <button 
                  disabled={!generatedContent}
                  className="flex-1 border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  <Download size={14} /> Download PDF
                </button>
                <button 
                  disabled={!generatedContent}
                  className="flex-1 bg-[#E8F5E8] text-[#2E7D32] h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  <Save size={14} /> Save Template
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen7State1WordWorksheetCustomization; 