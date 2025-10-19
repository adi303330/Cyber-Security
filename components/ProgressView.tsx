import React from 'react';
import Card from './shared/Card';
import ProgressBar from './shared/ProgressBar';
import { useProgress } from '../context/ProgressContext';
import { ViewType } from '../App';

const ProgressView: React.FC = () => {
    const { completionPercentages } = useProgress();

    const progressItems = [
        { label: 'Bootcamp', percentage: completionPercentages.bootcamp },
        { label: 'Tools', percentage: completionPercentages.tools },
        { label: 'PortSwigger', percentage: completionPercentages.portswigger },
        { label: 'Projects', percentage: completionPercentages.projects },
    ];

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-cyber-primary text-glow mb-2">Progress Matrix</h1>
                <p className="text-lg text-cyber-text-dim">Visualize your evolution from novice to hunter.</p>
            </div>

            <Card className="!p-0">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-cyber-secondary mb-4 text-center">Total Mission Completion</h2>
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-full">
                            <ProgressBar percentage={completionPercentages.total} className="h-4" />
                        </div>
                        <div className="text-4xl font-bold text-cyber-primary text-glow">
                            {completionPercentages.total}%
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-cyber-border">
                    {progressItems.map(item => (
                        <div key={item.label} className="p-4 text-center border-r border-cyber-border last:border-r-0">
                            <p className="font-bold text-xl text-cyber-text">{item.percentage}%</p>
                            <p className="text-xs text-cyber-text-dim">{item.label}</p>
                        </div>
                    ))}
                </div>
            </Card>

             <Card>
                <h2 className="text-2xl font-bold text-cyber-secondary mb-4">4-Month Roadmap</h2>
                <div className="relative pl-6 border-l-2 border-cyber-border">
                     <div className="absolute -left-[calc(1px)] w-full h-full top-0">
                        {/* Vertical line glow */}
                        <div className="absolute -left-[1px] top-0 h-full w-[1px] bg-cyber-primary/50 shadow-glow-primary"></div>
                    </div>

                    <div className="space-y-8">
                         {[
                            { month: 1, title: 'Foundations', description: 'Master networking, Linux, core security concepts, and Python scripting.' },
                            { month: 2, title: 'Core Skills', description: "Dive deep into web security, ethical hacking, vulnerability assessment, and cryptography." },
                            { month: 3, title: 'Bug Bounty Hunting', description: 'Learn advanced recon, exploitation techniques, and practice on real bug bounty programs.' },
                            { month: 4, title: 'Career Launch', description: 'Prepare for Security+ certification, polish your portfolio, and start applying for jobs.' }
                        ].map(item => (
                            <div key={item.month} className="relative">
                                <div className="absolute -left-[30px] top-1 h-4 w-4 rounded-full bg-cyber-primary shadow-glow-primary border-2 border-cyber-bg"></div>
                                <h3 className="font-semibold text-cyber-text text-lg">{`Month ${item.month}: ${item.title}`}</h3>
                                <p className="text-cyber-text-dim text-sm">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

        </div>
    );
};

export default ProgressView;