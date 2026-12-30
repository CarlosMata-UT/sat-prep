// Every module the seed script loads, in the order it loads them.
import { craftModule } from './craft.ts';
import { evidenceModule } from './evidence.ts';
import { geometryModule } from './geometry.ts';
import { grammarModule } from './grammar.ts';
import { inequalitiesModule } from './inequalities.ts';
import { linearModule } from './linear.ts';
import { quadraticsModule } from './quadratics.ts';
import { ratiosModule } from './ratios.ts';
import { statisticsModule } from './statistics.ts';
import { writingModule } from './writing.ts';
import type { SeedModule } from './types.ts';

export const seedModules: SeedModule[] = [
  linearModule,
  inequalitiesModule,
  quadraticsModule,
  ratiosModule,
  statisticsModule,
  geometryModule,
  grammarModule,
  writingModule,
  craftModule,
  evidenceModule,
];
