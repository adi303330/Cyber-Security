
import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import Card from './shared/Card';

const MotivationView: React.FC = () => {
  const { motivation_strategies } = planData;

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold text-cyber-primary mb-2">Motivation & Progress</h1>
        <p className="text-cyber-text-dim">This is a marathon, not a sprint. Use these strategies to stay motivated, track your progress, and avoid burnout.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <h2 className="text-xl font-bold text-cyber-secondary mb-3">Progress Tracking</h2>
            <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
                {motivation_strategies.progress_tracking.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </Card>
        
        <Card>
            <h2 className="text-xl font-bold text-cyber-secondary mb-3">Community Engagement</h2>
            <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
                {motivation_strategies.community_engagement.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </Card>

        <Card>
            <h2 className="text-xl font-bold text-cyber-secondary mb-3">Avoiding Burnout</h2>
            <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
                {motivation_strategies.avoiding_burnout.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </Card>

        <Card>
            <h2 className="text-xl font-bold text-cyber-secondary mb-3">Weekly Checkpoints</h2>
            <ul className="list-disc list-inside space-y-2 text-cyber-text-dim">
                {Object.entries(motivation_strategies.weekly_checkpoints).map(([week, goal]) => (
                    <li key={week}><span className="font-semibold text-cyber-text capitalize">{week.replace('_', ' ')}:</span> {goal}</li>
                ))}
            </ul>
        </Card>
      </div>
    </div>
  );
};

export default MotivationView;
