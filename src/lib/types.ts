export type CaseStudy = {
  id: string;
  title: string;
  description: string;
  clientInfo: string;
  presentingProblem: string;
  disorder: string;
  tags: string[];
  imageId: string;
  interventionChoices: {
    id: string;
    text: string;
  }[];
};

export type DialogueTurn = {
  speaker: 'client';
  text: string;
  responseOptions: {
    id: string;
    text: string;
  }[];
} | {
  speaker: 'therapist' | 'feedback';
  text: string;
  responseOptions?: never;
};


export type RolePlayScenario = {
  id: string;
  title: string;
  description: string;
  caseStudyId: string;
  dialogue: DialogueTurn[];
};

export type ProgressData = {
  casesCompleted: number;
  skillsMastered: number;
  averageScore: number;
  skillImprovement: {
    month: string;
    "Empathy": number;
    "Cognitive Restructuring": number;
    "Behavioral Activation": number;
  }[];
  completedCases: {
    id: string;
    title: string;
    date: string;
    score: number;
  }[];
};
