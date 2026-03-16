import React from 'react';
import { Download, Star } from 'lucide-react';
import { games, storeLinks } from '../data/mock';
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
          {games.map((game, index) => (
            <div 
              key={game.id}
              className="group bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:transform hover:-translate-y-2"
            >
              {/* Game Icon/Image */}
              <div className="relative h-48 bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-blue-600/20 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                {game.icon ? (
                  <img 
                    src={game.icon} 
                    alt={game.name}
                    className="w-32 h-32 object-cover rounded-2xl relative z-10 shadow-lg group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center relative z-10">
                    <span className="text-white text-2xl font-bold">{game.name[0]}</span>
                  </div>
                )}
                {game.featured && (
                  <div className="absolute top-4 right-4 z-20">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                      ⭐ Featured
                    </Badge>
                  </div>
                )}
              </div>

              {/* Game Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300 line-clamp-1">
                  {game.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm line-clamp-3 leading-relaxed">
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
                      className="border-purple-500/50 text-purple-400 text-xs"
                    >
                      {platform}
                    </Badge>
                  ))}
                </div>

                {/* Store Links */}
                <div className="flex gap-2">
                  <Button 
                    size="sm"
                    className="flex-1 bg-transparent hover:bg-white/5 border-0 p-0 h-auto"
                    onClick={() => window.open(game.playStoreLink, '_blank')}
                  >
                    <img 
                      src="https://customer-assets.emergentagent.com/job_mobile-game-studio-21/artifacts/a21nyyf5_google-play.png"
                      alt="Get it on Google Play"
                      className="h-10 w-auto object-contain hover:scale-105 transition-transform duration-200"
                    />
                  </Button>
                  <Button 
                    size="sm"
                    className="flex-1 bg-transparent hover:bg-white/5 border-0 p-0 h-auto"
                    onClick={() => window.open(game.appStoreLink, '_blank')}
                  >
                    <img 
                      src="https://customer-assets.emergentagent.com/job_mobile-game-studio-21/artifacts/0b7icpre_app-store.png"
                      alt="Download on the App Store"
                      className="h-10 w-auto object-contain hover:scale-105 transition-transform duration-200"
                    />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Store Account Links */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-4xl mx-auto">
          <Button 
            size="lg"
            className="w-full sm:w-auto bg-transparent hover:bg-white/5 border-0 p-0 h-auto transition-all duration-300 transform hover:scale-105"
            onClick={() => window.open(storeLinks.playStore, '_blank')}
          >
            <img 
              src="https://customer-assets.emergentagent.com/job_mobile-game-studio-21/artifacts/ote38ycm_GetItOnGooglePlay_Badge_Web_color_English.png"
              alt="Get it on Google Play"
              className="h-16 w-auto object-contain"
            />
          </Button>
          <Button 
            size="lg"
            className="w-full sm:w-auto bg-transparent hover:bg-white/5 border-0 p-0 h-auto transition-all duration-300 transform hover:scale-105"
            onClick={() => window.open(storeLinks.appStore, '_blank')}
          >
            <img 
              src="https://customer-assets.emergentagent.com/job_mobile-game-studio-21/artifacts/u47hkt7g_Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
              alt="Download on the App Store"
              className="h-16 w-auto object-contain"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
