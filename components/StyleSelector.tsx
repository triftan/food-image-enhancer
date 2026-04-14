
import React from 'react';
import { IMAGE_STYLES } from '../constants';
import type { ImageStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: ImageStyle;
  onSelectStyle: (style: ImageStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {IMAGE_STYLES.map((style) => (
        <button
          key={style.id}
          type="button"
          onClick={() => onSelectStyle(style)}
          className={`p-3 border rounded-lg text-left transition-all duration-200 ${
            selectedStyle.id === style.id
              ? 'bg-primary-light border-primary ring-2 ring-primary shadow-lg'
              : 'bg-white border-gray-300 hover:border-gray-400 hover:shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${selectedStyle.id === style.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>
              {style.icon}
            </div>
            <div>
              <p className={`font-semibold ${selectedStyle.id === style.id ? 'text-primary-dark' : 'text-secondary'}`}>
                {style.name}
              </p>
              <p className="text-xs text-gray-500">{style.description}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default StyleSelector;
