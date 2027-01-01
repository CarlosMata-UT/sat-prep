// The whole course in order: one-skill lessons, then mixed reviews of each unit.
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
import { lesson1_1 } from './lessons/1-1.ts';
import { lesson1_2 } from './lessons/1-2.ts';
import { lesson1_3 } from './lessons/1-3.ts';
import { lesson1_4 } from './lessons/1-4.ts';
import { lesson1_5 } from './lessons/1-5.ts';
import { lesson2_1 } from './lessons/2-1.ts';
import { lesson2_2 } from './lessons/2-2.ts';
import { lesson2_3 } from './lessons/2-3.ts';
import { lesson2_4 } from './lessons/2-4.ts';
import { lesson2_5 } from './lessons/2-5.ts';
import { lesson2_6 } from './lessons/2-6.ts';
import { lesson2_7 } from './lessons/2-7.ts';
import { lesson3_1 } from './lessons/3-1.ts';
import { lesson3_2 } from './lessons/3-2.ts';
import { lesson3_3 } from './lessons/3-3.ts';
import { lesson3_4 } from './lessons/3-4.ts';
import { lesson3_5 } from './lessons/3-5.ts';
import { lesson3_6 } from './lessons/3-6.ts';
import { lesson3_7 } from './lessons/3-7.ts';
import { lesson4_1 } from './lessons/4-1.ts';
import { lesson4_2 } from './lessons/4-2.ts';
import { lesson4_3 } from './lessons/4-3.ts';
import { lesson4_4 } from './lessons/4-4.ts';
import { lesson5_1 } from './lessons/5-1.ts';
import { lesson5_2 } from './lessons/5-2.ts';
import { lesson5_3 } from './lessons/5-3.ts';
import { lesson5_4 } from './lessons/5-4.ts';
import { lesson6_1 } from './lessons/6-1.ts';
import { lesson6_2 } from './lessons/6-2.ts';
import { lesson6_3 } from './lessons/6-3.ts';
import { lesson7_1 } from './lessons/7-1.ts';
import { lesson7_2 } from './lessons/7-2.ts';
import { lesson8_1 } from './lessons/8-1.ts';
import { lesson8_2 } from './lessons/8-2.ts';
import { lesson8_3 } from './lessons/8-3.ts';
import { lesson8_4 } from './lessons/8-4.ts';
import type { SeedModule } from './types.ts';

export const seedModules: SeedModule[] = [
  lesson1_1, lesson1_2, lesson1_3, lesson1_4, lesson1_5, linearModule, inequalitiesModule,
  lesson2_1, lesson2_2, lesson2_3, lesson2_4, lesson2_5, lesson2_6, lesson2_7, quadraticsModule,
  lesson3_1, lesson3_2, lesson3_3, lesson3_4, lesson3_5, lesson3_6, lesson3_7, ratiosModule, statisticsModule,
  lesson4_1, lesson4_2, lesson4_3, lesson4_4, geometryModule,
  lesson5_1, lesson5_2, lesson5_3, lesson5_4, evidenceModule,
  lesson6_1, lesson6_2, lesson6_3, craftModule,
  lesson7_1, lesson7_2,
  lesson8_1, lesson8_2, lesson8_3, lesson8_4, grammarModule, writingModule,
];
