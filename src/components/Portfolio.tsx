import React from 'react';
const projects = [{
  title: 'E-Commerce Platform',
  category: 'Web Development',
  image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800'
}, {
  title: 'Mobile Banking App',
  category: 'Mobile App',
  image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800'
}, {
  title: 'Brand Identity',
  category: 'Design',
  image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800'
}, {
  title: 'SaaS Dashboard',
  category: 'Web Development',
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'
}, {
  title: 'Fitness Tracker',
  category: 'Mobile App',
  image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800'
}, {
  title: 'Marketing Campaign',
  category: 'Digital Marketing',
  image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800'
}];
export function Portfolio() {
  return <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcasing projects that make an impact
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => <div key={index} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <img src={project.image} alt={project.title} className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-blue-400 text-sm font-semibold mb-2">
                  {project.category}
                </p>
                <h3 className="text-white text-2xl font-bold">
                  {project.title}
                </h3>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}