import React from 'react';

const Navbar = () => (
  <nav className="bg-white shadow-md fixed w-full z-50">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Saiful Portfolio</h1>
      <div className="space-x-6">
        <a href="#about" className="text-gray-600 hover:text-blue-500">About</a>
        <a href="#projects" className="text-gray-600 hover:text-blue-500">Projects</a>
        <a href="#services" className="text-gray-600 hover:text-blue-500">Services</a>
        <a href="#contact" className="text-gray-600 hover:text-blue-500">Contact</a>
      </div>
    </div>
  </nav>
);

export default Navbar;
