import React from 'react';
import { clients } from '../data/mock';

export const Clients = () => {
  return (
    <section id="clients" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Clients
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Trusted by leading companies around the world
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {clients.map((client) => (
            <a
              key={client.id}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 flex items-center justify-center hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:transform hover:-translate-y-2 min-h-[150px] cursor-pointer"
            >
              {client.logo ? (
                <img 
                  src={client.logo} 
                  alt={client.name}
                  className="max-w-full max-h-24 w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-purple-400">{client.name[0]}</span>
                  </div>
                  <p className="text-gray-500 text-sm font-medium group-hover:text-purple-400 transition-colors duration-300">
                    {client.name}
                  </p>
                </div>
              )}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            Want to work with us? <a href="#contact" className="text-purple-400 hover:text-pink-400 font-semibold transition-colors duration-200">Get in touch</a>
          </p>
        </div>
      </div>
    </section>
  );
};
