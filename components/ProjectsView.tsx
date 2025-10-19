import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import { Project } from '../types';
import Accordion from './shared/Accordion';
import Card from './shared/Card';
import Checkbox from './shared/Checkbox';
import ProgressBar from './shared/ProgressBar';
import { useProgress } from '../context/ProgressContext';
import { SparklesIcon } from './icons/Icons';

interface ProjectsViewProps {
  onProjectInquiry: (projectTitle: string) => void;
}

const ProjectCard: React.FC<{ project: Project; onInquiry: (title: string) => void }> = ({ project, onInquiry }) => {
    const { progress, toggleProjectStep } = useProgress();
    
    const completedSteps = progress.projects[project.title]?.length || 0;
    const totalSteps = project.implementation_steps?.length || 0;
    const percentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <Card className="p-0 overflow-hidden flex flex-col">
        <div className="p-6 flex-grow">
            <h2 className="text-xl font-bold text-cyber-primary">{project.title}</h2>
            <span className="text-sm text-cyber-text-dim italic">{project.timeline}</span>
            <p className="mt-3 mb-4 text-cyber-text-dim">{project.description}</p>
            <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                    <span key={tech} className="text-xs bg-cyber-border text-cyber-text px-2 py-1 rounded">
                        {tech}
                    </span>
                ))}
            </div>
        </div>

      {project.implementation_steps && project.implementation_steps.length > 0 && (
         <div className="border-t border-cyber-border">
             <div className="p-4">
                <ProgressBar percentage={percentage} />
             </div>
             <Accordion title={<span className="font-semibold text-sm">Implementation Steps ({completedSteps}/{totalSteps})</span>}>
                <div className="space-y-2">
                    {project.implementation_steps.map((step, i) => (
                        <Checkbox
                            key={i}
                            id={`project-${project.title}-${i}`}
                            label={step}
                            checked={progress.projects[project.title]?.includes(step) || false}
                            onChange={() => toggleProjectStep(project.title, step)}
                        />
                    ))}
                </div>
             </Accordion>
         </div>
      )}
      <div className="p-4 mt-auto border-t border-cyber-border">
        <button
          onClick={() => onInquiry(project.title)}
          className="w-full text-center py-2 px-4 rounded-md bg-cyber-secondary/20 text-cyber-secondary hover:bg-cyber-secondary/40 transition-colors text-sm font-semibold flex items-center justify-center gap-2"
        >
          <SparklesIcon className="h-4 w-4" />
          <span>How to build this? Ask AI Mentor</span>
        </button>
      </div>
    </Card>
  );
};

const ProjectsView: React.FC<ProjectsViewProps> = ({ onProjectInquiry }) => {
  const { projects } = planData;

  return (
    <div>
      <h1 className="text-3xl font-bold text-cyber-primary mb-2">Portfolio Projects</h1>
      <p className="text-cyber-text-dim mb-6">Building projects is crucial for learning and showcasing your skills. Start with one and build your way up.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.title} project={project} onInquiry={onProjectInquiry} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;