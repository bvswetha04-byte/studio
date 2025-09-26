import type { CaseStudy, RolePlayScenario, ProgressData } from '@/lib/types';

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Managing Anxiety in Young Adults',
    description: 'A case study focusing on a 22-year-old college student experiencing severe social anxiety.',
    clientInfo: 'Client is a 22-year-old male, "Alex", a junior in college. He reports feeling intense fear in social situations, avoiding classes and social gatherings.',
    presentingProblem: 'Alex presents with symptoms of social anxiety disorder, including panic attacks, avoidance behavior, and negative self-talk. He is at risk of failing his semester.',
    disorder: 'Social Anxiety Disorder',
    tags: ['Anxiety', 'Young Adult', 'CBT'],
    imageId: 'case-anxiety',
    interventionChoices: [
      { id: 'cbt', text: 'Cognitive Behavioral Therapy (CBT) focusing on cognitive restructuring and exposure therapy.' },
      { id: 'psychodynamic', text: 'Psychodynamic therapy to explore unresolved childhood conflicts.' },
      { id: 'medication', text: 'Referral to a psychiatrist for anti-anxiety medication evaluation.' },
    ],
  },
  {
    id: '2',
    title: 'Navigating Persistent Depressive Disorder',
    description: 'A 45-year-old office worker struggles with long-term, low-grade depression affecting work and family life.',
    clientInfo: '"Sarah," a 45-year-old married woman with two teenage children. Works as an accountant. Reports feeling "down" and fatigued for over two years.',
    presentingProblem: 'Sarah describes a persistent low mood, lack of interest in hobbies, difficulty concentrating, and feelings of hopelessness. Her performance at work is declining and she feels disconnected from her family.',
    disorder: 'Persistent Depressive Disorder (Dysthymia)',
    tags: ['Depression', 'Mid-life', 'Behavioral Activation'],
    imageId: 'case-depression',
    interventionChoices: [
      { id: 'ba', text: 'Behavioral Activation (BA) to increase engagement in rewarding activities.' },
      { id: 'interpersonal', text: 'Interpersonal Therapy (IPT) to address relationship and role conflicts.' },
      { id: 'mindfulness', text: 'Mindfulness-Based Cognitive Therapy (MBCT) to prevent relapse.' },
    ],
  },
  {
    id: '3',
    title: 'Trauma and Recovery: A PTSD Case',
    description: 'A 34-year-old military veteran dealing with post-traumatic stress disorder after returning from deployment.',
    clientInfo: '"Mark," a 34-year-old veteran who served two tours overseas. He is currently unemployed and reports significant distress.',
    presentingProblem: 'Mark experiences flashbacks, nightmares, severe anxiety, and emotional numbness related to combat experiences. He is socially withdrawn and has angry outbursts.',
    disorder: 'Post-Traumatic Stress Disorder (PTSD)',
    tags: ['PTSD', 'Trauma', 'Veterans'],
    imageId: 'case-ptsd',
    interventionChoices: [
      { id: 'tf-cbt', text: 'Trauma-Focused Cognitive Behavioral Therapy (TF-CBT).' },
      { id: 'emdr', text: 'Eye Movement Desensitization and Reprocessing (EMDR).' },
      { id: 'group', text: 'Group therapy with other veterans.' },
    ],
  },
    {
    id: '4',
    title: 'Obsessive-Compulsive Disorder in the Workplace',
    description: 'A 30-year-old graphic designer whose obsessive thoughts and compulsive behaviors are impacting their career.',
    clientInfo: '"Chloe," a 30-year-old graphic designer, known for her meticulous work but is now missing deadlines.',
    presentingProblem: 'Chloe has intrusive thoughts about making mistakes in her designs, leading to compulsive checking rituals that take up hours each day. She fears being fired.',
    disorder: 'Obsessive-Compulsive Disorder (OCD)',
    tags: ['OCD', 'Workplace', 'ERP'],
    imageId: 'case-ocd',
    interventionChoices: [
      { id: 'erp', text: 'Exposure and Response Prevention (ERP).' },
      { id: 'act', text: 'Acceptance and Commitment Therapy (ACT) to increase psychological flexibility.' },
      { id: 'family', text: 'Family therapy to address how rituals are affecting her home life.' },
    ],
  },
];

export const rolePlayScenarios: RolePlayScenario[] = [
  {
    id: '1',
    title: 'First Session with Alex',
    description: 'Practice your initial interaction with Alex, the student with social anxiety.',
    caseStudyId: '1',
    dialogue: [
      {
        speaker: 'client',
        text: "I... I don't know why I'm even here. My professor made me come. It's probably just a waste of time. I can't even talk to people.",
        responseOptions: [
          { id: '1a', text: "It sounds like you're feeling really discouraged. It took a lot of courage to come in today." },
          { id: '1b', text: "Your professor was right to send you. Social anxiety is a serious issue we need to address." },
          { id: '1c', text: "Lots of students feel that way. You just need to push yourself more." },
        ],
      },
      {
        speaker: 'client',
        text: "Courage? I don't feel courageous. I feel terrified. My heart is pounding just sitting here with you.",
        responseOptions: [
            { id: '2a', text: "I understand. That feeling of terror is very real. Can you tell me more about what that's like for you in moments like this?" },
            { id: '2b', text: "Let's try a breathing exercise right now to calm you down." },
            { id: '2c', text: "You don't look terrified. You seem to be handling it well." },
        ]
      },
      {
        speaker: 'client',
        text: "It's... it's like all the air gets sucked out of the room. I feel like everyone is staring at me, judging every word I say. I'm just waiting to mess up.",
        responseOptions: [
            { id: '3a', text: "That sounds incredibly overwhelming. That 'spotlight effect' is a common experience in social anxiety. We can work on strategies to challenge those thoughts." },
            { id: '3b', text: "Who do you think is judging you?" },
            { id: '3c', text: "You need to realize that people are not actually paying that much attention to you." },
        ]
      }
    ],
  },
];

export const progressData: ProgressData = {
  casesCompleted: 2,
  skillsMastered: 4,
  averageScore: 88,
  skillImprovement: [
    { month: 'Jan', "Empathy": 60, "Cognitive Restructuring": 45, "Behavioral Activation": 30 },
    { month: 'Feb', "Empathy": 65, "Cognitive Restructuring": 55, "Behavioral Activation": 40 },
    { month: 'Mar', "Empathy": 75, "Cognitive Restructuring": 70, "Behavioral Activation": 60 },
    { month: 'Apr', "Empathy": 80, "Cognitive Restructuring": 75, "Behavioral Activation": 72 },
    { month: 'May', "Empathy": 85, "Cognitive Restructuring": 82, "Behavioral Activation": 80 },
    { month: 'Jun', "Empathy": 90, "Cognitive Restructuring": 88, "Behavioral Activation": 85 },
  ],
  completedCases: [
    { id: '1', title: 'Managing Anxiety in Young Adults', date: '2024-06-15', score: 92 },
    { id: '4', title: 'OCD in the Workplace', date: '2024-05-28', score: 84 },
  ],
};
