export type Letter = 'A' | 'B' | 'C' | 'D';

export interface SeedQuestion
{
  skill: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: Letter;
  explanation: string;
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
  body: string;
  resources: SeedResource[];
  questions: SeedQuestion[];
}
