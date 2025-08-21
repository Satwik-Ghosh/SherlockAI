import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUploader from './components/FileUploader';
import Results, { AnalysisResult } from './components/Results';
import { aiDetectionService } from './services/aiDetectionService';
import { Sparkles, Shield, Zap, Users, AlertCircle } from 'lucide-react';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    setSelectedFileName(file.name);

    try {
      const analysisResult = await aiDetectionService.analyzeFile(file);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
      setError('Analysis failed. Please try again with a different file.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTryAgain = () => {
    setResult(null);
    setSelectedFileName('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Investigate <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
                AI-Generated
              </span> Content
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Detective-level machine learning algorithms to identify artificially generated images and videos. 
              Solve the mystery of deepfakes and synthetic media with Sherlock Holmes precision.
            </p>
          </div>
        </section>

        {/* Upload Section */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <FileUploader onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
          </div>
        </section>

        {/* Error Section */}
        {error && (
          <section className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center space-x-3">
                <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-medium text-red-800">Analysis Error</h3>
                  <p className="text-red-700 mt-1">{error}</p>
                </div>
              </div>
              <div className="text-center mt-6">
                <button
                  onClick={handleTryAgain}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Results Section */}
        {result && (
          <section className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <Results result={result} fileName={selectedFileName} />
              <div className="text-center mt-8">
                <button
                  onClick={handleTryAgain}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Analyze Another File
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Features Section */}
        {!result && (
          <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose SherlockAI?</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Detective-level precision combined with user-friendly design for reliable AI content investigation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center p-6 rounded-xl bg-blue-50 border border-blue-100">
                  <Sparkles className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Detective-Level Detection</h3>
                  <p className="text-gray-600">
                    Powered by Hugging Face models trained on millions of samples for Sherlock Holmes-level accuracy.
                  </p>
                </div>

                <div className="text-center p-6 rounded-xl bg-green-50 border border-green-100">
                  <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Private</h3>
                  <p className="text-gray-600">
                    Your files are processed securely and never stored on our servers.
                  </p>
                </div>

                <div className="text-center p-6 rounded-xl bg-purple-50 border border-purple-100">
                  <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                  <p className="text-gray-600">
                    Get results in seconds with our optimized processing pipeline.
                  </p>
                </div>

                <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-100">
                  <Users className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Real AI Investigation</h3>
                  <p className="text-gray-600">
                    Uses real Hugging Face AI models for authentic investigation results.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {!result && (
          <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
                <p className="text-xl text-gray-600">
                  Our advanced detection system uses multiple layers of analysis to provide accurate results.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Content</h3>
                  <p className="text-gray-600">
                    Drag and drop or select your image or video file for investigation.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">2</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
                  <p className="text-gray-600">
                    Hugging Face models investigate patterns, metadata, and visual clues in real-time.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-green-600">3</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Results</h3>
                  <p className="text-gray-600">
                    Receive detailed investigation report with confidence scores and discovered evidence.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;