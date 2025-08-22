import React from 'react';
import { Search, Zap, Twitter, Github, Linkedin, Crown, Scroll } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 via-gray-900 to-black text-amber-100 relative overflow-hidden">
      {/* Victorian Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10-10v20h20V10H30z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="bg-gradient-to-br from-amber-600 to-yellow-600 p-3 rounded-full border-2 border-amber-400 shadow-lg">
                  <Search className="w-8 h-8 text-amber-100 animate-bounce" />
                  <Zap className="w-3 h-3 text-red-400 absolute -top-1 -right-1 animate-ping" />
                  <Crown className="w-2 h-2 text-amber-300 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 animate-pulse" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold font-serif bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">
                  SherlockAI
                </h2>
                <p className="text-sm text-amber-400 font-serif">Detective Intelligence</p>
              </div>
            </div>
            <p className="text-amber-200 mb-6 max-w-md font-serif leading-relaxed">
              Detective-level AI detection technology to help you identify artificially generated images and videos. 
              Solve the mystery of synthetic content with our cutting-edge machine learning algorithms.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-amber-400 hover:text-amber-200 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-amber-400 hover:text-amber-200 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-amber-400 hover:text-amber-200 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-serif text-amber-300">Investigation Services</h3>
            <ul className="space-y-2 text-amber-200 font-serif">
              <li><a href="#" className="hover:text-amber-100 transition-colors">Image Detection</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">Video Analysis</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">Batch Processing</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">API Access</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-serif text-amber-300">Case Files & Support</h3>
            <ul className="space-y-2 text-amber-200 font-serif">
              <li><a href="#" className="hover:text-amber-100 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">Contact Detective</a></li>
              <li><a href="#" className="hover:text-amber-100 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Scroll className="w-5 h-5 text-amber-400 animate-pulse" />
              <p className="text-amber-400 text-sm font-serif">
                © 2025 SherlockAI Detective Agency. All mysteries solved.
              </p>
            </div>
            <p className="text-amber-400 text-sm font-serif italic">
              "The game is afoot!" - Powered by Victorian precision & modern AI
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}