import React from 'react';
import { Lightbulb, Palette, Target } from 'lucide-react';
import { studioInfo } from '../data/mock';

export const About = () => {
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Pushing boundaries with creative game mechanics"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Creativity",
      description: "Crafting unique and memorable experiences"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Player Focus",
      description: "Designing for engagement and retention"
    }
  ];

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About the Studio
              </span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-300">
              <p>
                <span className="font-semibold text-white">Stubborn Gaming Studios</span> is an independent mobile game development studio based in India. We specialize in creating addictive casual and puzzle games designed for global audiences.
              </p>
              <p>
                Our focus is on <span className="text-purple-400 font-medium">engaging gameplay</span>, <span className="text-pink-400 font-medium">polished design</span>, and <span className="text-blue-400 font-medium">high player retention</span>.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:transform hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-purple-400 group-hover:text-pink-400 transition-colors duration-300">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
