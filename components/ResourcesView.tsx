
import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import Card from './shared/Card';

const ResourcesView: React.FC = () => {
  const { resources } = planData;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-cyber-primary mb-2">Resource Compilation</h1>
        <p className="text-cyber-text-dim">A curated list of high-quality resources to supplement your learning. Continuous learning is key in cybersecurity.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-xl font-bold text-cyber-secondary mb-3">Free Courses</h2>
          <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
            {resources.free_courses.map((course, i) => (
              <li key={i}>{course.name} <span className="text-xs text-cyber-text-dim/70">({course.platform})</span></li>
            ))}
          </ul>
        </Card>
        
        <Card>
          <h2 className="text-xl font-bold text-cyber-secondary mb-3">YouTube Channels</h2>
          <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
            {resources.youtube_channels.map((channel, i) => <li key={i}>{channel}</li>)}
          </ul>
        </Card>
        
        <Card>
          <h2 className="text-xl font-bold text-cyber-secondary mb-3">Practice Platforms</h2>
          <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
            {resources.practice_platforms.map((platform, i) => <li key={i}>{platform}</li>)}
          </ul>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-cyber-secondary mb-3">Essential Books</h2>
          <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
            {resources.books.map((book, i) => <li key={i}>{book}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default ResourcesView;
