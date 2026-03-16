import React from 'react';
import { Smartphone, Download, Star, ExternalLink, Apple } from 'lucide-react';
import { games } from '../data/mock';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export const Games = () => {
  return (
    <section id="games" className="py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Games
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover our portfolio of addictive mobile games loved by players worldwide
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {games.map((game, index) => (
            <div 
              key={game.id}
              className="group bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:transform hover:-translate-y-2"
            >
              {/* Game Icon/Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-purple-600/30 via-pink-600/30 to-blue-600/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                <Smartphone className="w-20 h-20 text-white/60 relative z-10" />
                {game.featured && (
                  <div className="absolute top-4 right-4 z-20">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

              {/* Game Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                  {game.name}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-3">
                  {game.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-semibold text-white">{game.downloads}</span>
                  </div>
                  {game.rating > 0 && (
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-semibold text-white">{game.rating}</span>
                    </div>
                  )}
                </div>

                {/* Platform Badges */}
                <div className="flex gap-2 mb-4">
                  {game.platforms.map((platform, idx) => (
                    <Badge 
                      key={idx}
                      variant="outline"
                      className="border-purple-500/50 text-purple-400"
                    >
                      {platform}
                    </Badge>
                  ))}
                </div>

                {/* Store Links */}
                {game.featured ? (
                  <div className="flex gap-2">
                    <Button 
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white border-0"
                      onClick={() => window.open(game.playStoreLink, '_blank')}
                    >
                      <Smartphone className="w-4 h-4 mr-2" />
                      Play Store
                    </Button>
                    <Button 
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0"
                      onClick={() => window.open(game.appStoreLink, '_blank')}
                    >
                      <Apple className="w-4 h-4 mr-2" />
                      App Store
                    </Button>
                  </div>
                ) : (
                  <Button 
                    variant="outline"
                    className="w-full border-gray-600 text-gray-400 hover:border-purple-500 hover:text-purple-400 hover:bg-purple-500/10"
                    disabled
                  >
                    Coming Soon
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* More Games Coming */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            More exciting games are in development. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
};
