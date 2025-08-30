import React from 'react';
import { MOODS } from '../utils/constants';
import { Mood } from '../types/movie';

interface MoodSelectorProps {
  selectedMood: Mood | null;
  onMoodSelect: (mood: Mood) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onMoodSelect }) => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        How are you feeling today?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            onClick={() => onMoodSelect(mood)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
              selectedMood?.id === mood.id
                ? 'border-red-500 bg-red-500/20 shadow-lg shadow-red-500/25'
                : 'border-gray-600 bg-gray-800/50 hover:border-gray-500 hover:bg-gray-700/50'
            }`}
          >
            <div className="text-3xl mb-2">{mood.emoji}</div>
            <div className="text-white font-semibold">{mood.name}</div>
            <div className="text-gray-400 text-sm mt-1">{mood.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};