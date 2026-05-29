export interface ParticipantSession {
  id: string;
  startedAt: string;
  lastStep: string;
  completedSteps: string[];
  consentAccepted: boolean;
  pretestAnswers: Record<string, string>;
  posttestAnswers: Record<string, string>;
  evaluationAnswers: Record<string, any>;
  completedAt?: string;
}

export type StepId = 
  | 'landing' 
  | 'consent' 
  | 'pretest' 
  | 'education-dashboard'
  | 'education-module'
  | 'posttest' 
  | 'evaluation' 
  | 'thank-you';

export interface EducationSection {
  title: string;
  content: string;
  highlight?: string;
}

export interface EducationModule {
  id: string;
  slug: string;
  title: string;
  summary: string;
  iconName: string;
  sections: EducationSection[];
  keyTakeaways: string[];
  illustration?: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer?: string;
}

export interface EvaluationQuestion {
  id: string;
  type: 'likert' | 'multiple_choice' | 'short_text';
  question: string;
  options?: string[];
}
