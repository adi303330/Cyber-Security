export interface HourlyBreakdown {
  hour: number;
  activity: string;
  actions: string[];
  tools_needed: string[];
}

export interface BootcampDay {
  day: number;
  title: string;
  focus: string;
  hourly_breakdown: HourlyBreakdown[];
  deliverables: string[];
  resources: string[];
}

export interface Tool {
  category: string;
  name: string;
  purpose: string;
  install: string;
  free: string | boolean;
}

export interface PortswiggerTopic {
  topic: string;
  apprentice_labs: number;
  practitioner_labs: number;
  expert_labs: number;
  bug_bounty_relevance: string;
  priority: number;
}

export interface Platform {
  platform: string;
  best_for: string;
  programs: string;
  avg_payout: string;
  beginner_friendly: boolean;
  public_programs: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  timeline: string;
  implementation_steps?: string[];
}

export interface WorkflowTest {
  vuln: string;
  payload: string;
  where: string;
}

export interface Workflow {
  target_selection: {
    criteria: string[];
    tools: string[];
  };
  reconnaissance: {
    subdomain_enum: string;
    live_hosts: string;
    content_discovery: string;
    js_analysis: string;
  };
  testing_checklist: WorkflowTest[];
  report_template: {
    title: string;
    severity: string;
    sections: string[];
  };
}

export interface InterviewQuestion {
  q: string;
  topics?: string[];
  framework?: string;
  tips?: string[];
}

export interface Motivation {
    progress_tracking: string[];
    community_engagement: string[];
    avoiding_burnout: string[];
    weekly_checkpoints: {
        [key: string]: string;
    };
}

export interface Resource {
    name: string;
    platform?: string;
}

export interface Resources {
    free_courses: Resource[];
    youtube_channels: string[];
    practice_platforms: string[];
    books: string[];
}

export interface PlanData {
  bootcamp_template: BootcampDay[];
  tools_checklist: Tool[];
  portswigger_path: PortswiggerTopic[];
  bug_bounty_platforms: Platform[];
  projects: Project[];
  bug_bounty_workflow: Workflow;
  interview_prep: {
    technical_questions: InterviewQuestion[];
    behavioral_questions: InterviewQuestion[];
  };
  motivation_strategies: Motivation;
  resources: Resources;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Progress {
  bootcamp: { [day: number]: number[] }; // Map of day number to completed hour numbers
  tools: string[]; // Array of completed tool names
  portswigger: { [topic: string]: { apprentice: number; practitioner: number; expert: number } };
  projects: { [title: string]: string[] }; // Map of project title to completed steps
}