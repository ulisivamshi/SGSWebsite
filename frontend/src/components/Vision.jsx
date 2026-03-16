import React from 'react';
import { Target, Heart, Users } from 'lucide-react';
import { studioInfo } from '../data/mock';

export const Vision = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-pink-900/10 to-blue-900/10"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Content */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mb-6 animate-pulse">
              <Target className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Vision
              </span>
            </h2>
            <p className="text-2xl md:text-3xl text-gray-200 font-medium leading-relaxed">
              "{studioInfo.mission}"
            </p>
          </div>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Player First",
                description: "Every decision we make is centered around creating the best experience for our players"
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "Quality Focus",
                description: "We believe in polished, well-crafted games that stand the test of time"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Global Reach",
                description: "Creating games that transcend borders and connect players worldwide"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-purple-400 group-hover:text-pink-400 transition-colors duration-300">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
