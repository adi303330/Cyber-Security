import React from 'react';

interface ProgressBarProps {
  percentage: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage, className = '' }) => {
  const safePercentage = Math.max(0, Math.min(100, percentage));

  return (
    <div className={`w-full bg-cyber-border rounded-full h-2.5 ${className}`}>
      <div
        className="bg-cyber-primary h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${safePercentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
