import React from 'react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-cyber-surface/80 backdrop-blur-sm border-b border-cyber-border sticky top-0 z-20 flex-shrink-0">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-lg font-bold text-cyber-text">
              CyberPath<span className="text-cyber-primary text-glow">_</span>
            </h1>
            <p className="text-xs text-cyber-text-dim">{title}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;