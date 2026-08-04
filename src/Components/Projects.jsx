import React from 'react';

const Projects = () => (
  <section id="projects" className="py-16 px-6 bg-gray-50">
    <h2 className="text-3xl font-bold mb-8">Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white p-4 shadow rounded">
          <h3 className="text-xl font-semibold mb-2">Project {i}</h3>
          <p className="text-gray-600">React template with Tailwind CSS</p>
          <a href="#" className="text-blue-500 mt-2 inline-block">View Live</a>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
