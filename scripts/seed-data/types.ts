export type Letter = 'A' | 'B' | 'C' | 'D';

export interface SeedQuestion
{
  skill: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: Letter;
  explanation: string;
  // A faulty explanation from an older version, which the seed script replaces.
  formerExplanation?: string;
}

export interface SeedResource
{
  type: 'youtube' | 'khan' | 'link';
  title: string;
  url: string;
}

export interface SeedModule
{
  title: string;
  // The title an earlier version of the seed script used, so it can rename the module.
  formerTitle?: string;
  // SHA-256 of the lesson it saved then. The seed script replaces only an unedited lesson.
  formerBodyHash?: string;
  // Questions per quiz. The default is 10, and unit exams use 20.
  quizSize?: 10 | 20;
  body: string;
  resources: SeedResource[];
  questions: SeedQuestion[];
}
