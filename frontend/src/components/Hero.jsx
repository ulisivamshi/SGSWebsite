import React from 'react';
import { ArrowRight, Sparkles, Coins, Star, Trophy } from 'lucide-react';
import { studioInfo } from '../data/mock';
import { Button } from './ui/button';

export const Hero = () => {
  const scrollToGames = () => {
    const element = document.querySelector('#games');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element absolute top-20 left-10 opacity-30">
          <Coins className="w-16 h-16 text-yellow-400 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
        </div>
        <div className="floating-element absolute top-40 right-20 opacity-30">
          <Star className="w-12 h-12 text-purple-400 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }} />
        </div>
        <div className="floating-element absolute bottom-40 left-20 opacity-30">
          <Trophy className="w-14 h-14 text-pink-400 animate-bounce" style={{ animationDelay: '1s', animationDuration: '3.5s' }} />
        </div>
        <div className="floating-element absolute bottom-20 right-40 opacity-30">
          <Sparkles className="w-10 h-10 text-blue-400 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4.5s' }} />
        </div>
        <div className="floating-element absolute top-1/2 right-10 opacity-30">
          <Star className="w-8 h-8 text-yellow-400 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3s' }} />
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-2 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Welcome to {studioInfo.name}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              {studioInfo.tagline}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {studioInfo.description}
          </p>

          {/* CTA Button */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              onClick={scrollToGames}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 transform hover:scale-105 group"
            >
              Explore Our Games
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {[
              { label: 'Games Published', value: '60+' },
              { label: 'Total Downloads', value: '10M+' },
              { label: 'Active Players', value: '100K+' },
              { label: 'Countries', value: '50+' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-purple-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
