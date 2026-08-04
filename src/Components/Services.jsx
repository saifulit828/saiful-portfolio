import React from 'react';

const Services = () => (
  <section id="services" className="py-16 px-6 bg-white">
    <h2 className="text-3xl font-bold mb-8">Services</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-4 shadow rounded bg-gray-50">
        <h3 className="text-xl font-bold mb-2">React Template Design</h3>
        <p>Custom React templates with Tailwind/Bootstrap</p>
      </div>
      <div className="p-4 shadow rounded bg-gray-50">
        <h3 className="text-xl font-bold mb-2">PSD to HTML</h3>
        <p>Convert designs to pixel-perfect responsive code</p>
      </div>
      <div className="p-4 shadow rounded bg-gray-50">
        <h3 className="text-xl font-bold mb-2">Landing Page Design</h3>
        <p>Modern and optimized landing pages for businesses</p>
      </div>
    </div>
  </section>
);

export default Services;
