import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import { PortswiggerTopic } from '../types';
import { useProgress } from '../context/ProgressContext';
import ProgressBar from './shared/ProgressBar';

const LabProgressControl: React.FC<{ 
    topic: string;
    labType: 'apprentice' | 'practitioner' | 'expert';
    total: number;
}> = ({ topic, labType, total }) => {
    const { progress, updatePortswigger } = useProgress();
    const completed = progress.portswigger[topic]?.[labType] || 0;

    const handleChange = (increment: number) => {
        updatePortswigger(topic, labType, completed + increment);
    };

    return (
        <div className="flex items-center justify-center space-x-2">
            <button onClick={() => handleChange(-1)} disabled={completed <= 0} className="px-2 rounded bg-cyber-border disabled:opacity-50 hover:bg-cyber-border/50">-</button>
            <span className="w-16 text-center text-sm">{completed}/{total}</span>
            <button onClick={() => handleChange(1)} disabled={completed >= total} className="px-2 rounded bg-cyber-border disabled:opacity-50 hover:bg-cyber-border/50">+</button>
        </div>
    );
};

const PortswiggerView: React.FC = () => {
  const { portswigger_path } = planData;
  const { progress } = useProgress();

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'bg-red-500/20 text-red-300';
      case 2: return 'bg-yellow-500/20 text-yellow-300';
      default: return 'bg-green-500/20 text-green-300';
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-cyber-primary mb-2">PortSwigger Mastery Path</h1>
      <p className="text-cyber-text-dim mb-6">Master web application security with PortSwigger's Web Security Academy. Follow this prioritized path for maximum bug bounty impact.</p>
      
      <div className="bg-cyber-surface border border-cyber-border rounded-lg overflow-x-auto">
        <table className="w-full min-w-max text-left">
          <thead className="border-b border-cyber-border">
            <tr>
              <th className="p-4">Topic</th>
              <th className="p-4 text-center">Apprentice</th>
              <th className="p-4 text-center">Practitioner</th>
              <th className="p-4 text-center">Expert</th>
              <th className="p-4">Topic Progress</th>
              <th className="p-4 text-center">Priority</th>
            </tr>
          </thead>
          <tbody>
            {portswigger_path.map((topic: PortswiggerTopic) => {
                const completed = progress.portswigger[topic.topic];
                const totalLabsForTopic = topic.apprentice_labs + topic.practitioner_labs + topic.expert_labs;
                const completedLabsForTopic = completed ? completed.apprentice + completed.practitioner + completed.expert : 0;
                const topicPercentage = totalLabsForTopic > 0 ? (completedLabsForTopic / totalLabsForTopic) * 100 : 0;
              return (
                <tr key={topic.topic} className="border-t border-cyber-border/50 hover:bg-cyber-bg/30">
                  <td className="p-4 font-semibold text-cyber-secondary">{topic.topic}</td>
                  <td className="p-4 text-center">
                    <LabProgressControl topic={topic.topic} labType="apprentice" total={topic.apprentice_labs} />
                  </td>
                  <td className="p-4 text-center">
                    <LabProgressControl topic={topic.topic} labType="practitioner" total={topic.practitioner_labs} />
                  </td>
                  <td className="p-4 text-center">
                    <LabProgressControl topic={topic.topic} labType="expert" total={topic.expert_labs} />
                  </td>
                  <td className="p-4 w-48">
                    <ProgressBar percentage={topicPercentage} />
                  </td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${getPriorityColor(topic.priority)}`}>
                      P{topic.priority}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PortswiggerView;