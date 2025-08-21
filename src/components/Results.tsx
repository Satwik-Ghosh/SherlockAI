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
    if (conf >= 80) return 'text-green-600 bg-green-100';
    if (conf >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getConfidenceText = (conf: number) => {
    if (conf >= 90) return 'Very High';
    if (conf >= 80) return 'High';
    if (conf >= 60) return 'Medium';
    if (conf >= 40) return 'Low';
    return 'Very Low';
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Analysis Results</h3>
            <p className="text-sm text-gray-600">{fileName}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{processingTime}ms</span>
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
              <AlertTriangle className="w-8 h-8 text-red-500" />
            ) : (
              <CheckCircle className="w-8 h-8 text-green-500" />
            )}
            <div>
              <h4 className="text-2xl font-bold text-gray-800">
                {isAIGenerated ? 'AI-Generated Content' : 'Human-Generated Content'}
              </h4>
              <p className="text-gray-600">
                {isAIGenerated 
                  ? 'This content appears to be artificially generated'
                  : 'This content appears to be created by humans'
                }
              </p>
            </div>
          </div>
          
          <div className={`px-4 py-2 rounded-full font-semibold ${getConfidenceColor(confidence)}`}>
            {confidence}% {getConfidenceText(confidence)}
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Confidence Level</span>
            <span className="text-sm text-gray-600">{confidence}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${
                confidence >= 80 ? 'bg-green-500' :
                confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Algorithm Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Zap className="w-5 h-5 text-blue-600" />
              <h5 className="font-semibold text-gray-800">Detection Algorithm</h5>
            </div>
            <p className="text-gray-600">{details.algorithm}</p>
          </div>

          {/* Security Assessment */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Shield className="w-5 h-5 text-green-600" />
              <h5 className="font-semibold text-gray-800">Security Assessment</h5>
            </div>
            <p className="text-gray-600">
              {isAIGenerated ? 'Potentially deceptive content' : 'Authentic content verified'}
            </p>
          </div>

          {/* Detected Patterns */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-3">Detected Patterns</h5>
            <ul className="space-y-2">
              {details.patterns.map((pattern, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-2" />
                  {pattern}
                </li>
              ))}
            </ul>
          </div>

          {/* Metadata */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-3">Technical Details</h5>
            <div className="space-y-2">
              {Object.entries(details.metadata).map(([key, value]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-gray-600 capitalize">{key.replace('_', ' ')}:</span>
                  <span className="text-gray-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Disclaimer:</strong> AI detection results are not 100% accurate and should be used as a guideline. 
            For critical applications, consider multiple detection methods and human verification.
          </p>
        </div>
      </div>
    </div>
  );
}