import React, { useState } from 'react';
import { planData } from '../data/cybersecurityPlan';
import { BootcampDay, HourlyBreakdown } from '../types';
import { useProgress } from '../context/ProgressContext';
import { ClockIcon } from './icons/Icons';

const HourCard: React.FC<{ item: HourlyBreakdown, day: number }> = ({ item, day }) => {
    const { progress, toggleBootcampHour } = useProgress();
    const isCompleted = progress.bootcamp[day]?.includes(item.hour);

    return (
        <div className={`bg-cyber-bg/50 p-4 rounded-lg border border-cyber-border transition-all duration-300 ${isCompleted ? 'border-cyber-primary/50 bg-cyber-primary/10' : ''}`}>
            <div className="flex items-start">
                <div className="flex items-center flex-shrink-0 pt-1">
                    <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleBootcampHour(day, item.hour)}
                        className="w-5 h-5 text-cyber-primary bg-cyber-surface border-cyber-border rounded-sm focus:ring-cyber-primary focus:ring-2 cursor-pointer"
                    />
                </div>
                <div className="flex-grow ml-4">
                    <h4 className={`font-bold ${isCompleted ? 'text-cyber-text line-through' : 'text-cyber-text'}`}>Hour {item.hour}: {item.activity}</h4>
                     <ul className="list-['-_'] list-inside mt-2 text-cyber-text-dim text-sm space-y-1">
                        {item.actions.map((action, i) => <li key={i}>{action}</li>)}
                    </ul>
                    {item.tools_needed.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            <span className="text-xs text-cyber-text-dim mr-2">Tools:</span>
                            {item.tools_needed.map(tool => (
                                <span key={tool} className="text-xs bg-cyber-border text-cyber-secondary px-2 py-1 rounded-md">
                                    {tool}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


const DayAccordion: React.FC<{ dayData: BootcampDay }> = ({ dayData }) => {
    const [isOpen, setIsOpen] = useState(dayData.day === 1);
    const { progress } = useProgress();

    const completedHours = progress.bootcamp[dayData.day]?.length || 0;
    const totalHours = dayData.hourly_breakdown.length;
    const isDayComplete = completedHours === totalHours;

    return (
        <div className={`border border-cyber-border rounded-lg mb-4 bg-cyber-surface/50 overflow-hidden transition-all ${isDayComplete ? 'border-cyber-primary shadow-glow-primary' : ''}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
            >
                <div className="flex items-center gap-4">
                    <span className={`border text-cyber-text-dim font-bold px-3 py-1 rounded-md text-sm ${isDayComplete ? 'bg-cyber-primary text-cyber-bg border-cyber-primary' : 'bg-cyber-surface border-cyber-border'}`}>Day {dayData.day}</span>
                    <div>
                        <h3 className="font-bold text-lg text-cyber-text">{dayData.title}</h3>
                        <p className="text-sm text-cyber-text-dim">{dayData.focus}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-cyber-text-dim hidden md:block">{completedHours}/{totalHours} hours</span>
                    <svg
                    className={`w-6 h-6 transform transition-transform duration-300 text-cyber-primary ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>
            </button>
            {isOpen && (
                <div className="p-4 border-t border-cyber-border bg-cyber-bg">
                    <div className="space-y-4">
                        {dayData.hourly_breakdown.map(item => <HourCard key={item.hour} item={item} day={dayData.day} />)}
                    </div>
                </div>
            )}
        </div>
    );
};

const BootcampView: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-cyber-primary mb-1 text-glow">7-Day Intensive Bootcamp</h1>
      <p className="text-lg text-cyber-text-dim mb-6">Your first week. A high-intensity sprint to build a solid foundation.</p>
      
      <div className="mt-6">
        {planData.bootcamp_template.map(day => (
            <DayAccordion key={day.day} dayData={day} />
        ))}
      </div>
    </div>
  );
};

export default BootcampView;