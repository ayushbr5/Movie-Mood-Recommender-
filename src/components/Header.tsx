import React from 'react';
import { Film, Heart, Home } from 'lucide-react';

interface HeaderProps {
  currentView: 'home' | 'watchlist';
  onViewChange: (view: 'home' | 'watchlist') => void;
  watchlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, watchlistCount }) => {
  return (
    <header className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 p-2 rounded-lg">
              <Film className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Movie Mood</h1>
          </div>
          
          <nav className="flex items-center gap-4">
            <button
              onClick={() => onViewChange('home')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'home'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Discover</span>
            </button>
            <button
              onClick={() => onViewChange('watchlist')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 relative ${
                currentView === 'watchlist'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="hidden sm:inline">Watchlist</span>
              {watchlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {watchlistCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};