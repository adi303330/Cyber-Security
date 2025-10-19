
import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import { Platform } from '../types';
import Card from './shared/Card';

const PlatformCard: React.FC<{ platform: Platform }> = ({ platform }) => (
  <Card>
    <h2 className="text-2xl font-bold text-cyber-primary mb-3">{platform.platform}</h2>
    <div className="space-y-2 text-cyber-text-dim">
      <p><span className="font-semibold text-cyber-text">Best For:</span> {platform.best_for}</p>
      <p><span className="font-semibold text-cyber-text">Programs:</span> {platform.programs}</p>
      <p><span className="font-semibold text-cyber-text">Avg. Payout:</span> {platform.avg_payout}</p>
      <p><span className="font-semibold text-cyber-text">Public Programs:</span> {platform.public_programs}</p>
      {platform.beginner_friendly && (
        <div className="pt-2">
            <span className="text-xs bg-green-500/20 text-green-300 font-semibold px-3 py-1 rounded-full">
                Beginner Friendly
            </span>
        </div>
      )}
    </div>
  </Card>
);

const PlatformsView: React.FC = () => {
  const { bug_bounty_platforms } = planData;

  return (
    <div>
      <h1 className="text-3xl font-bold text-cyber-primary mb-2">Bug Bounty Platforms</h1>
      <p className="text-cyber-text-dim mb-6">Compare the top bug bounty platforms to find the best fit for you. Start with beginner-friendly platforms to gain experience.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bug_bounty_platforms.map(platform => (
          <PlatformCard key={platform.platform} platform={platform} />
        ))}
      </div>
    </div>
  );
};

export default PlatformsView;
