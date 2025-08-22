import React from 'react';
import { CheckCircle, AlertTriangle, Shield, Clock, Zap } from 'lucide-react';

export interface AnalysisResult {
  isAIGenerated: boolean;
  confidence: number;
  processingTime: number;
  details: {
    algorithm: string;
    patterns: string[];
    metadata: Record<string, any>;
  };
}

interface ResultsProps {
  result: AnalysisResult;
  fileName: string;
}

export default function Results({ result, fileName }: ResultsProps) {
  const { isAIGenerated, confidence, processingTime, details } = result;
  
  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return 'text-green-800 bg-green-100 border-green-300';
    if (conf >= 60) return 'text-amber-800 bg-amber-100 border-amber-300';
    return 'text-red-800 bg-red-100 border-red-300';
  };

  const getConfidenceText = (conf: number) => {
    if (conf >= 90) return 'Very High';
    if (conf >= 80) return 'High';
    if (conf >= 60) return 'Medium';
    if (conf >= 40) return 'Low';
    return 'Very Low';
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl shadow-2xl border-4 border-amber-300 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 p-6 border-b-4 border-amber-300">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-amber-900 mb-2 font-serif">Investigation Report</h3>
            <p className="text-sm text-amber-700 font-serif italic">Case File: {fileName}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-amber-700 font-serif">{processingTime}ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Main Result */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            {isAIGenerated ? (
              <div className="bg-red-100 p-3 rounded-full border-2 border-red-400">
                <AlertTriangle className="w-8 h-8 text-red-700" />
              </div>
            ) : (
              <div className="bg-green-100 p-3 rounded-full border-2 border-green-400">
                <CheckCircle className="w-8 h-8 text-green-700" />
              </div>
            )}
            <div>
              <h4 className="text-3xl font-bold text-amber-900 font-serif">
                {isAIGenerated ? 'Artificial Creation Detected' : 'Authentic Human Creation'}
              </h4>
              <p className="text-amber-700 font-serif italic">
                {isAIGenerated 
                  ? 'The evidence suggests digital fabrication, Watson!'
                  : 'The evidence points to genuine human craftsmanship.'
                }
              </p>
            </div>
          </div>
          
          <div className={`px-6 py-3 rounded-full font-bold border-2 font-serif ${getConfidenceColor(confidence)}`}>
            {confidence}% {getConfidenceText(confidence)}
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-amber-800 font-serif">Detective Certainty Level</span>
            <span className="text-sm text-amber-700 font-serif">{confidence}%</span>
          </div>
          <div className="w-full bg-amber-200 rounded-full h-4 border-2 border-amber-300">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                confidence >= 80 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                confidence >= 60 ? 'bg-gradient-to-r from-amber-500 to-yellow-500' : 
                'bg-gradient-to-r from-red-500 to-red-600'
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Algorithm Info */}
          <div className="bg-amber-100 rounded-lg p-6 border-2 border-amber-300 shadow-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Zap className="w-5 h-5 text-amber-700" />
              <h5 className="font-bold text-amber-900 font-serif">Investigation Method</h5>
            </div>
            <p className="text-amber-700 font-serif">{details.algorithm}</p>
          </div>

          {/* Security Assessment */}
          <div className="bg-green-100 rounded-lg p-6 border-2 border-green-300 shadow-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Shield className="w-5 h-5 text-green-700" />
              <h5 className="font-bold text-green-900 font-serif">Case Assessment</h5>
            </div>
            <p className="text-green-700 font-serif">
              {isAIGenerated ? 'Suspicious digital manipulation detected' : 'Genuine content authenticated'}
            </p>
          </div>

          {/* Detected Patterns */}
          <div className="bg-blue-100 rounded-lg p-6 border-2 border-blue-300 shadow-lg">
            <h5 className="font-bold text-blue-900 mb-3 font-serif">Evidence Patterns</h5>
            <ul className="space-y-2">
              {details.patterns.map((pattern, index) => (
                <li key={index} className="text-sm text-blue-700 flex items-center font-serif">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
                  {pattern}
                </li>
              ))}
            </ul>
          </div>

          {/* Metadata */}
          <div className="bg-purple-100 rounded-lg p-6 border-2 border-purple-300 shadow-lg">
            <h5 className="font-bold text-purple-900 mb-3 font-serif">Technical Evidence</h5>
            <div className="space-y-2">
              {Object.entries(details.metadata).map(([key, value]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-purple-700 capitalize font-serif">{key.replace('_', ' ')}:</span>
                  <span className="text-purple-900 font-medium font-serif">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-6 bg-red-50 border-2 border-red-300 rounded-lg shadow-lg">
          <p className="text-sm text-red-800 font-serif">
            <strong className="font-bold">Detective's Note:</strong> Even the finest investigative methods are not infallible. 
            For matters of utmost importance, seek corroborating evidence and expert consultation, as Holmes himself would advise.
          </p>
        </div>
      </div>
    </div>
  );
}