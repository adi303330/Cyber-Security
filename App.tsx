import React, { useState } from 'react';
import Header from './components/Header';
import BottomNavBar from './components/SideNav';
import ProgressView from './components/ProgressView';
import BootcampView from './components/BootcampView';
import ToolsView from './components/ToolsView';
import PortswiggerView from './components/PortswiggerView';
import PlatformsView from './components/PlatformsView';
import ProjectsView from './components/ProjectsView';
import WorkflowView from './components/WorkflowView';
import InterviewPrepView from './components/InterviewPrepView';
import MotivationView from './components/MotivationView';
import ResourcesView from './components/ResourcesView';
import AIMentorView from './components/AIMentorView';
import { ProgressProvider } from './context/ProgressContext';

export type ViewType = 'progress' | 'ai_mentor' | 'bootcamp' | 'tools' | 'portswigger' | 'platforms' | 'projects' | 'workflow' | 'interview' | 'motivation' | 'resources';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('projects');
  const [aiMentorInitialPrompt, setAiMentorInitialPrompt] = useState<string | null>(null);

  const handleProjectInquiry = (projectTitle: string) => {
    setAiMentorInitialPrompt(
      `Give me a detailed, step-by-step guide on how to build the "${projectTitle}" project. Include key concepts to learn, code snippets in Python, and suggest specific libraries to use.`
    );
    setActiveView('ai_mentor');
  };

  const renderView = () => {
    switch (activeView) {
      case 'progress':
        return <ProgressView />;
      case 'ai_mentor':
        return <AIMentorView initialPrompt={aiMentorInitialPrompt} setInitialPrompt={setAiMentorInitialPrompt} />;
      case 'bootcamp':
        return <BootcampView />;
      case 'tools':
        return <ToolsView />;
      case 'portswigger':
        return <PortswiggerView />;
      case 'platforms':
        return <PlatformsView />;
      case 'projects':
        return <ProjectsView onProjectInquiry={handleProjectInquiry} />;
      case 'workflow':
        return <WorkflowView />;
      case 'interview':
        return <InterviewPrepView />;
      case 'motivation':
        return <MotivationView />;
      case 'resources':
        return <ResourcesView />;
      default:
        return <BootcampView />;
    }
  };
  
  const viewTitles: { [key in ViewType]: string } = {
    progress: 'Progress Overview',
    ai_mentor: 'AI Mentor',
    bootcamp: '7-Day Bootcamp',
    tools: 'Tools Checklist',
    portswigger: 'PortSwigger Path',
    platforms: 'Bug Bounty Platforms',
    projects: 'Portfolio Projects',
    workflow: 'Bug Bounty Workflow',
    interview: 'Interview Prep',
    motivation: 'Motivation',
    resources: 'Resources',
  };

  return (
    <ProgressProvider>
      <div className="flex flex-col h-screen bg-cyber-bg text-cyber-text font-mono">
        <Header title={viewTitles[activeView]} />
        <main className="flex-1 overflow-y-auto pb-24">
          <div className="container mx-auto p-4">
            {renderView()}
          </div>
        </main>
        <BottomNavBar activeView={activeView} setActiveView={setActiveView} />
      </div>
    </ProgressProvider>
  );
};

export default App;