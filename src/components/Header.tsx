import React from 'react';
import { Search, Zap, Crown } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 shadow-xl border-b-4 border-amber-200 relative overflow-hidden">
      {/* Victorian Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 relative z-10">
          <div className="flex items-center space-x-3">
            {/* Enhanced Detective Logo */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-amber-100 to-yellow-100 p-3 rounded-full border-2 border-amber-300 shadow-lg">
                <Search className="w-8 h-8 text-amber-800 animate-bounce" />
                <Zap className="w-3 h-3 text-red-600 absolute -top-1 -right-1 animate-ping" />
                <Crown className="w-2 h-2 text-amber-600 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-800 via-red-700 to-amber-900 bg-clip-text text-transparent animate-pulse font-serif">
                SherlockAI
              </h1>
              <p className="text-xs text-amber-700 font-medium tracking-wide uppercase">Detective Intelligence</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-amber-800 hover:text-red-700 transition-colors font-medium font-serif tracking-wide hover:underline decoration-2 decoration-amber-400">
              Features
            </a>
            <a href="#about" className="text-amber-800 hover:text-red-700 transition-colors font-medium font-serif tracking-wide hover:underline decoration-2 decoration-amber-400">
              About
            </a>
          </nav>

          <button className="md:hidden p-2 rounded-md text-amber-800 hover:text-red-700 bg-amber-100 hover:bg-amber-200 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}