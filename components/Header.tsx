import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center gap-3">
        <span className="text-3xl" role="img" aria-label="Sparkles">✨</span>
        <h1 className="text-xl md:text-2xl font-bold text-primary">
          Hawker Menu Image Enhancer
        </h1>
      </div>
    </header>
  );
};

export default Header;
