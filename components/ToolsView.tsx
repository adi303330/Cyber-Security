import React, { useState, useMemo } from 'react';
import { planData } from '../data/cybersecurityPlan';
import { Tool } from '../types';
import Card from './shared/Card';
import Checkbox from './shared/Checkbox';
import { useProgress } from '../context/ProgressContext';
import ProgressBar from './shared/ProgressBar';

const ToolCard: React.FC<{ tool: Tool }> = ({ tool }) => {
  const { progress, toggleTool } = useProgress();
  const isChecked = progress.tools.includes(tool.name);

  return (
    <Card className={`flex flex-col h-full transition-all duration-200 ${isChecked ? 'bg-cyber-primary/5 border-cyber-primary/30' : ''}`}>
      <div className="flex-grow">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-cyber-primary">{tool.name}</h3>
          <span className="text-xs bg-cyber-secondary/20 text-cyber-secondary font-semibold px-2 py-1 rounded-full">{tool.category}</span>
        </div>
        <p className="text-cyber-text-dim mt-2 mb-4">{tool.purpose}</p>
      </div>
      <div className="mt-auto">
        <p className="text-sm font-mono bg-cyber-bg p-2 rounded break-words text-cyber-text-dim mb-4">{tool.install}</p>
         <Checkbox
            id={`tool-${tool.name}`}
            label="Mark as mastered"
            checked={isChecked}
            onChange={() => toggleTool(tool.name)}
        />
      </div>
    </Card>
  );
};

const ToolsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => 
    ['All', ...Array.from(new Set(planData.tools_checklist.map(t => t.category)))]
  , []);

  const filteredTools = useMemo(() => {
    return planData.tools_checklist.filter(tool => {
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const matchesSearch = searchTerm === '' || 
                            tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            tool.purpose.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-cyber-primary mb-2">Tools Checklist</h1>
      <p className="text-cyber-text-dim mb-6">An essential list of tools for your cybersecurity journey. Get familiar with them and install them as needed.</p>
      
      <div className="sticky top-16 bg-cyber-bg/80 backdrop-blur-sm py-4 z-10 mb-6 border-b border-cyber-border">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search tools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/3 p-2 rounded bg-cyber-surface border border-cyber-border focus:outline-none focus:ring-2 focus:ring-cyber-primary"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-1/4 p-2 rounded bg-cyber-surface border border-cyber-border focus:outline-none focus:ring-2 focus:ring-cyber-primary"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.length > 0 ? (
          filteredTools.map(tool => <ToolCard key={tool.name} tool={tool} />)
        ) : (
          <p className="col-span-full text-center text-cyber-text-dim">No tools found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default ToolsView;