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
  body: string;
  resources: SeedResource[];
  questions: SeedQuestion[];
}
