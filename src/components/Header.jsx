import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">Practo</h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#consult" className="text-gray-700 hover:text-blue-600 transition-colors">Video Consultation</a>
            <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors">Find Doctors</a>
            <a href="#surgeries" className="text-gray-700 hover:text-blue-600 transition-colors">Surgeries</a>
            <a href="#admin" className="text-gray-700 hover:text-blue-600 transition-colors">Admin Portal</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600 transition-colors">Login</button>
            <button className="btn-primary">Sign Up</button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              <a href="#consult" className="text-gray-700 hover:text-blue-600 transition-colors">Video Consultation</a>
              <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors">Find Doctors</a>
              <a href="#surgeries" className="text-gray-700 hover:text-blue-600 transition-colors">Surgeries</a>
              <a href="#admin" className="text-gray-700 hover:text-blue-600 transition-colors">Admin Portal</a>
              <button className="text-gray-700 hover:text-blue-600 transition-colors text-left">Login</button>
              <button className="btn-primary w-full">Sign Up</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;