import React, { useState } from 'react';
import { Search, Zap, Eye, Shield, Clock, BookOpen, Scroll, Crown, Compass } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUploader from './components/FileUploader';
import Results, { AnalysisResult } from './components/Results';
import { aiDetectionService } from './services/aiDetectionService';

export default function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    setError('');
    setResult(null);
    setSelectedFileName(file.name);

    try {
      const analysisResult = await aiDetectionService.analyzeFile(file);
      setResult(analysisResult);
    } catch (err) {
      setError('Investigation failed. Please try again with a different file.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-25 to-orange-50 relative overflow-hidden">
      {/* Victorian Wallpaper Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.08'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm20-20v40h40V20H60z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <Header />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Decorative Elements */}
          <div className="absolute top-10 left-10 w-16 h-16 border-4 border-amber-300 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-20 right-20 w-12 h-12 border-4 border-red-400 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute bottom-10 left-1/4 w-8 h-8 border-4 border-yellow-400 rounded-full opacity-20 animate-ping"></div>
          
          <div className="max-w-4xl mx-auto">
            {/* Enhanced Logo Display */}
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 via-red-500 to-yellow-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition duration-500 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-100 p-6 rounded-full border-4 border-amber-400 shadow-2xl">
                  <Search className="w-16 h-16 text-amber-800 animate-bounce" />
                  <Zap className="w-6 h-6 text-red-600 absolute -top-2 -right-2 animate-ping" />
                  <Crown className="w-4 h-4 text-amber-600 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 animate-pulse" />
                  <Eye className="w-4 h-4 text-blue-700 absolute bottom-2 right-2 animate-pulse" />
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif">
              <span className="bg-gradient-to-r from-amber-800 via-red-700 to-amber-900 bg-clip-text text-transparent animate-pulse">
                SherlockAI
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-amber-800 mb-4 font-serif italic">
              "Elementary, my dear Watson!"
            </p>
            
            <p className="text-xl text-amber-700 mb-8 max-w-3xl mx-auto font-serif leading-relaxed">
              Employ the legendary detective's methods to investigate and expose AI-generated content with 
              <span className="font-bold text-red-700"> Victorian-era precision</span> and 
              <span className="font-bold text-amber-800"> modern machine learning</span>.
            </p>

            {/* Call to Action */}
            <div className="mb-12">
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 flex items-center space-x-3 shadow-lg">
                <Scroll className="w-8 h-8 text-red-700 animate-bounce" />
                <div className="text-left">
                  <h3 className="text-lg font-bold text-red-800 font-serif">Case File: Digital Deception Investigation</h3>
                  <p className="text-red-700 font-serif">Upload your evidence below to begin the investigation...</p>
                </div>
              </div>
            </div>

            {/* File Upload */}
            <div className="mb-12">
              <FileUploader onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-8 p-4 bg-red-100 border-2 border-red-400 rounded-lg">
                <p className="text-red-800 font-serif">
                  <strong>Investigation Interrupted:</strong> {error}
                </p>
              </div>
            )}

            {/* Results */}
            {result && (
              <div className="mb-12">
                <Results result={result} fileName={selectedFileName} />
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-25 to-yellow-25 relative">
          {/* Decorative Border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400"></div>
          
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-amber-900 mb-4 font-serif">Detective Capabilities</h2>
              <p className="text-xl text-amber-700 font-serif italic">
                "You see, but you do not observe." - Enhance your powers of deduction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-amber-100 to-yellow-100 p-8 rounded-xl shadow-lg border-2 border-amber-300 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center w-16 h-16 bg-amber-200 rounded-full mb-6 mx-auto border-2 border-amber-400">
                  <Search className="w-8 h-8 text-amber-800 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-4 text-center font-serif">Image Investigation</h3>
                <p className="text-amber-700 text-center font-serif">
                  Examine photographic evidence with the precision of a master detective. 
                  Uncover artificial generation patterns invisible to the untrained eye.
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-100 to-pink-100 p-8 rounded-xl shadow-lg border-2 border-red-300 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center w-16 h-16 bg-red-200 rounded-full mb-6 mx-auto border-2 border-red-400">
                  <Eye className="w-8 h-8 text-red-800 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-4 text-center font-serif">Video Analysis</h3>
                <p className="text-red-700 text-center font-serif">
                  Scrutinize moving pictures for signs of digital manipulation. 
                  Apply forensic techniques to expose deepfake deceptions.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-8 rounded-xl shadow-lg border-2 border-blue-300 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-200 rounded-full mb-6 mx-auto border-2 border-blue-400">
                  <Shield className="w-8 h-8 text-blue-800 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4 text-center font-serif">Forensic Report</h3>
                <p className="text-blue-700 text-center font-serif">
                  Receive detailed case files with evidence, confidence levels, 
                  and technical analysis worthy of Scotland Yard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-100 relative">
          {/* Victorian Ornaments */}
          <div className="absolute top-8 left-8 w-24 h-24 border-4 border-amber-300 rounded-full opacity-10"></div>
          <div className="absolute bottom-8 right-8 w-32 h-32 border-4 border-yellow-400 rounded-full opacity-10"></div>
          
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-8">
              <BookOpen className="w-12 h-12 text-amber-800 mr-4 animate-pulse" />
              <Compass className="w-10 h-10 text-red-700 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            
            <h2 className="text-4xl font-bold text-amber-900 mb-4 font-serif">The Investigation Method</h2>
            <p className="text-xl text-amber-700 font-serif italic">
              "The game is afoot!" - Follow our systematic approach to uncovering digital deceptions.
            </p>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-300 shadow-lg">
                <h3 className="text-lg font-bold text-amber-900 mb-3 font-serif">Step 1: Evidence Collection</h3>
                <p className="text-amber-700 font-serif">
                  Submit your digital evidence through our secure Victorian-inspired interface. 
                  All file types accepted for thorough examination.
                </p>
              </div>
              
              <div className="bg-red-50 p-6 rounded-lg border-2 border-red-300 shadow-lg">
                <h3 className="text-lg font-bold text-red-900 mb-3 font-serif">Step 2: Forensic Analysis</h3>
                <p className="text-red-700 font-serif">
                  Our advanced algorithms apply detective-level scrutiny, 
                  examining patterns invisible to the human eye.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-300 shadow-lg">
                <h3 className="text-lg font-bold text-blue-900 mb-3 font-serif">Step 3: Deduction Process</h3>
                <p className="text-blue-700 font-serif">
                  Multiple detection models collaborate to reach a conclusion, 
                  following Holmes' principle of logical deduction.
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300 shadow-lg">
                <h3 className="text-lg font-bold text-green-900 mb-3 font-serif">Step 4: Case Report</h3>
                <p className="text-green-700 font-serif">
                  Receive a comprehensive investigation report with confidence levels, 
                  evidence patterns, and technical findings.
                </p>
              </div>
            </div>

            <div className="mt-12 p-6 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-lg border-2 border-amber-400 shadow-lg">
              <p className="text-lg text-amber-800 font-serif italic">
                "When you have eliminated the impossible, whatever remains, however improbable, must be the truth."
                <br />
                <span className="text-base text-amber-700 mt-2 block font-normal">
                  - Sir Arthur Conan Doyle, through the voice of Sherlock Holmes
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-100 via-amber-100 to-yellow-100 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-amber-900 mb-6 font-serif">Begin Your Investigation</h2>
            <p className="text-xl text-amber-700 mb-8 font-serif">
              Join the ranks of digital detectives. Uncover the truth behind suspicious content.
            </p>
            <button 
              onClick={() => document.querySelector('input[type="file"]')?.click()}
              className="inline-flex items-center px-8 py-4 border-2 border-red-600 text-lg font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl font-serif"
            >
              <Search className="w-6 h-6 mr-2 animate-bounce" />
              Investigate <span className="bg-gradient-to-r from-red-700 via-amber-700 to-yellow-700 bg-clip-text text-transparent animate-pulse">
                Mysteries
              </span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}