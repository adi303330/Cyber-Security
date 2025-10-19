import React from 'react';
import { ViewType } from '../App';
import { ShieldIcon, ToolIcon, SparklesIcon, BriefcaseIcon, ChartBarIcon } from './icons/Icons';

interface BottomNavBarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    view: ViewType;
    activeView: ViewType;
    onClick: (view: ViewType) => void;
}> = ({ icon, label, view, activeView, onClick }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs transition-all duration-200 ${
        isActive
          ? 'text-cyber-primary'
          : 'text-cyber-text-dim hover:text-cyber-text'
      }`}
    >
      <div className={`transition-all duration-200 ${isActive ? 'scale-110' : 'scale-100'}`}>
        {icon}
      </div>
      <span className={`mt-1 font-bold ${isActive ? 'text-glow' : ''}`}>{label}</span>
    </button>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeView, setActiveView }) => {
    const navItems = [
        { icon: <ShieldIcon className="h-6 w-6"/>, label: 'Bootcamp', view: 'bootcamp' as ViewType },
        { icon: <ToolIcon className="h-6 w-6"/>, label: 'Tools', view: 'tools' as ViewType },
        { icon: <SparklesIcon className="h-6 w-6"/>, label: 'AI Mentor', view: 'ai_mentor' as ViewType },
        { icon: <BriefcaseIcon className="h-6 w-6"/>, label: 'Projects', view: 'projects' as ViewType },
        { icon: <ChartBarIcon className="h-6 w-6"/>, label: 'Progress', view: 'progress' as ViewType },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-20 bg-cyber-surface/80 backdrop-blur-sm border-t border-cyber-border z-50">
            <div className="container mx-auto h-full">
                <div className="flex justify-around items-center h-full">
                    {navItems.map(item => (
                        <NavItem key={item.view} {...item} activeView={activeView} onClick={setActiveView} />
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default BottomNavBar;