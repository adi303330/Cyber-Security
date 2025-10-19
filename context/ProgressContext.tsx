import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// FIX: Import missing types used in calculateCompletion.
import { Progress, BootcampDay, PortswiggerTopic, Project } from '../types';
import { planData } from '../data/cybersecurityPlan';

const initialProgress: Progress = {
  bootcamp: planData.bootcamp_template.reduce((acc, day) => {
    acc[day.day] = [];
    return acc;
  }, {} as Progress['bootcamp']),
  tools: [],
  portswigger: planData.portswigger_path.reduce((acc, topic) => {
    acc[topic.topic] = { apprentice: 0, practitioner: 0, expert: 0 };
    return acc;
  }, {} as Progress['portswigger']),
  projects: planData.projects.reduce((acc, project) => {
    acc[project.title] = [];
    return acc;
  }, {} as Progress['projects']),
};

interface ProgressContextType {
  progress: Progress;
  toggleBootcampHour: (day: number, hour: number) => void;
  toggleTool: (toolName: string) => void;
  updatePortswigger: (topic: string, labType: 'apprentice' | 'practitioner' | 'expert', value: number) => void;
  toggleProjectStep: (projectTitle: string, step: string) => void;
  completionPercentages: {
    bootcamp: number;
    tools: number;
    portswigger: number;
    projects: number;
    total: number;
  };
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      const savedProgressJSON = localStorage.getItem('cybersecProgress');
      if (!savedProgressJSON) {
        return initialProgress;
      }

      const savedProgress: Progress = JSON.parse(savedProgressJSON);
      
      // Create a deep copy of the fresh initialProgress to avoid mutation
      const mergedProgress = JSON.parse(JSON.stringify(initialProgress));

      // Merge Bootcamp progress
      for (const day in mergedProgress.bootcamp) {
          if (savedProgress.bootcamp && savedProgress.bootcamp[day]) {
              mergedProgress.bootcamp[day] = savedProgress.bootcamp[day];
          }
      }
      
      // Merge Tools progress (filter out tools that no longer exist)
      const allToolNames = new Set(planData.tools_checklist.map(t => t.name));
      if (savedProgress.tools) {
          mergedProgress.tools = savedProgress.tools.filter(toolName => allToolNames.has(toolName));
      }

      // Merge Portswigger progress
      for (const topic in mergedProgress.portswigger) {
          if (savedProgress.portswigger && savedProgress.portswigger[topic]) {
              mergedProgress.portswigger[topic] = savedProgress.portswigger[topic];
          }
      }

      // Merge Projects progress
      for (const title in mergedProgress.projects) {
          if (savedProgress.projects && savedProgress.projects[title]) {
              mergedProgress.projects[title] = savedProgress.projects[title];
          }
      }

      return mergedProgress;

    } catch (error) {
      console.error("Could not load or merge progress from localStorage", error);
      return initialProgress;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cybersecProgress', JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save progress to localStorage", error);
    }
  }, [progress]);

  const toggleBootcampHour = (day: number, hour: number) => {
    setProgress(prev => {
      const currentHours = prev.bootcamp[day] || [];
      const newHours = currentHours.includes(hour)
        ? currentHours.filter(h => h !== hour)
        : [...currentHours, hour];
      return { ...prev, bootcamp: { ...prev.bootcamp, [day]: newHours } };
    });
  };

  const toggleTool = (toolName: string) => {
    setProgress(prev => {
      const newTools = prev.tools.includes(toolName)
        ? prev.tools.filter(t => t !== toolName)
        : [...prev.tools, toolName];
      return { ...prev, tools: newTools };
    });
  };

  const updatePortswigger = (topic: string, labType: 'apprentice' | 'practitioner' | 'expert', value: number) => {
    setProgress(prev => {
      const topicData = planData.portswigger_path.find(t => t.topic === topic);
      if (!topicData) return prev;
      
      const maxLabs = topicData[`${labType}_labs`];
      const clampedValue = Math.max(0, Math.min(value, maxLabs));

      const newPortswigger = {
        ...prev.portswigger,
        [topic]: {
          ...prev.portswigger[topic],
          [labType]: clampedValue
        }
      };
      return { ...prev, portswigger: newPortswigger };
    });
  };

  const toggleProjectStep = (projectTitle: string, step: string) => {
    setProgress(prev => {
        const currentSteps = prev.projects[projectTitle] || [];
        const newSteps = currentSteps.includes(step)
            ? currentSteps.filter(s => s !== step)
            : [...currentSteps, step];
        return { ...prev, projects: { ...prev.projects, [projectTitle]: newSteps } };
    });
  };

  const calculateCompletion = () => {
    const totalBootcampHours = planData.bootcamp_template.reduce((sum: number, day: BootcampDay) => sum + day.hourly_breakdown.length, 0);
    const completedBootcampHours = Object.values(progress.bootcamp).reduce((sum: number, hours: number[]) => sum + hours.length, 0);
    const bootcampPercentage = totalBootcampHours > 0 ? (completedBootcampHours / totalBootcampHours) * 100 : 0;

    const totalTools = planData.tools_checklist.length;
    const toolsPercentage = totalTools > 0 ? (progress.tools.length / totalTools) * 100 : 0;

    // FIX: Explicitly type 'sum' and 't' parameters to prevent type inference issues.
    const totalLabs = planData.portswigger_path.reduce((sum: number, t: PortswiggerTopic) => sum + t.apprentice_labs + t.practitioner_labs + t.expert_labs, 0);
    const completedLabs = Object.values(progress.portswigger).reduce((sum: number, t: { apprentice: number; practitioner: number; expert: number }) => sum + t.apprentice + t.practitioner + t.expert, 0);
    const portswiggerPercentage = totalLabs > 0 ? (completedLabs / totalLabs) * 100 : 0;

    // FIX: Explicitly type 'sum' and 'p' parameters to prevent type inference issues.
    const totalProjectSteps = planData.projects.reduce((sum: number, p: Project) => sum + (p.implementation_steps?.length || 0), 0);
    const completedProjectSteps = Object.values(progress.projects).reduce((sum: number, steps: string[]) => sum + steps.length, 0);
    const projectsPercentage = totalProjectSteps > 0 ? (completedProjectSteps / totalProjectSteps) * 100 : 0;
    
    const totalPercentage = (bootcampPercentage + toolsPercentage + portswiggerPercentage + projectsPercentage) / 4;

    return {
      bootcamp: Math.round(bootcampPercentage),
      tools: Math.round(toolsPercentage),
      portswigger: Math.round(portswiggerPercentage),
      projects: Math.round(projectsPercentage),
      total: Math.round(totalPercentage)
    };
  };

  const completionPercentages = calculateCompletion();


  const value = { progress, toggleBootcampHour, toggleTool, updatePortswigger, toggleProjectStep, completionPercentages };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
