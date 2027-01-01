import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Inference from sample statistics and margin of error';

export const lesson3_6: SeedModule = {
  title: '3.6 Samples and margin of error',
  body: md`## What you will learn

Nobody can ask every voter or weigh every fish in a lake. Instead, researchers study a **sample** and use it to estimate something about the whole **population**. This lesson shows you how to make those estimates and how to say how sure you are.

By the end of this lesson you will be able to:

- scale a sample result up to a population
- turn a margin of error into a range of likely values
- know what a margin of error does and doesn't tell you

### Two words to know

- **Population:** everyone or everything you want to know about.
- **Sample:** the smaller group you actually study.

If the sample was chosen **at random** from the population, the sample result is a good estimate for the population.

### Step by step: estimating a count

1. Find the sample **proportion**: the number in the sample with the feature, divided by the sample size.
2. Multiply that proportion by the population size.

### Worked example 1

*In a random sample of 80 students at a school, 28 walk to school. The school has 1,200 students. About how many walk to school?*

1. Proportion: $\dfrac{28}{80} = 0.35$.
2. Estimate: $0.35 \cdot 1{,}200 = 420$ students.

### Margin of error

A different random sample would give a slightly different answer. The **margin of error** shows how far off the estimate could reasonably be.

$$
\text{estimate} - \text{margin} \quad \text{to} \quad \text{estimate} + \text{margin}
$$

### Worked example 2

*A random sample of adults in a city gives an estimate that 46% support a new park, with a margin of error of 4%. What values are plausible for all adults in the city?*

1. Low end: $46\% - 4\% = 42\%$.
2. High end: $46\% + 4\% = 50\%$.
3. It is plausible that between 42% and 50% of all adults in the city support the park.

"Plausible" means reasonable to believe. It doesn't mean certain.

### What the range is about

The range is about the **population value**: the percentage, or the mean, for the whole group. It is **not** about individual people.

### Worked example 3

*A random sample of apples from an orchard has a mean weight of 150 grams, with a margin of error of 6 grams. Which conclusion is right?*

- **Right:** the mean weight of **all the apples in the orchard** is likely between 144 and 156 grams.
- **Wrong:** every apple weighs between 144 and 156 grams. Single apples can weigh much more or less.
- **Wrong:** the mean for all apples is exactly 150 grams.
- **Wrong:** the mean for apples in **every** orchard is in this range. The sample came from one orchard.

These three wrong answers appear again and again on the SAT.

### What makes the margin smaller?

- **A larger sample** gives a **smaller** margin of error.
- **Less variety** in the data also gives a smaller margin.

A larger sample means more information, so the estimate is more exact.

### Worked example 4

*Two random samples from the same town are used to estimate the mean commute time. Sample A has 50 people. Sample B has 800 people. Which sample probably has the smaller margin of error?*

Sample B, because it is larger.

### Worked example 5: a harder question

*A candidate needs more than 50% of the vote to win. A random sample shows 52% support, with a margin of error of 3%. Does the poll show that the candidate will win?*

1. The plausible range is 49% to 55%.
2. Part of the range is below 50%.
3. So the poll does **not** settle it. Losing is still plausible.

If the margin were 1%, the range would be 51% to 53%, which is all above 50%. Then the poll would be strong evidence that more than half support the candidate.

### Common traps

- **Talking about individuals** instead of the mean or percentage.
- **Going beyond the population** that was sampled.
- **Treating the estimate as exact.**
- **Thinking a larger sample has a larger margin.** It is the reverse.

### Try it yourself

1. In a random sample of 50 light bulbs, 3 are faulty. About how many of 4,000 bulbs are faulty?
2. An estimate is 71 with a margin of error of 2.5. What is the plausible range?
3. How could the researchers make that margin smaller?

**Answers**

1. $\frac{3}{50} \cdot 4{,}000 = 240$ bulbs.
2. From 68.5 to 73.5.
3. Use a larger random sample.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'In a random sample of 50 students at a school, 15 play an instrument. The school has 900 students. What is the best estimate of the number of students at the school who play an instrument?',
      choices: [
        '$300$',
        '$270$',
        '$135$',
        '$865$',
      ],
      answer: 'B',
      explanation: md`The proportion is $\frac{15}{50} = 0.3$. Then $0.3 \cdot 900 = 270$.`,
    },
    {
      skill: SKILL,
      prompt: 'A poll estimates that 62% of voters in a town support a plan, with a margin of error of 5%. Which percentage of all voters in the town is **not** a plausible value, based on the poll?',
      choices: [
        '58%',
        '62%',
        '66%',
        '69%',
      ],
      answer: 'D',
      explanation: 'The plausible range is 57% to 67%. Only 69% is outside it.',
    },
    {
      skill: SKILL,
      prompt: 'The mean weight of a random sample of packages is 4.2 pounds, with a margin of error of 0.3 pounds. Which range gives the plausible values of the mean weight of all the packages?',
      choices: [
        '3.9 to 4.5 pounds',
        '4.2 to 4.5 pounds',
        '3.6 to 4.8 pounds',
        '3.9 to 4.2 pounds',
      ],
      answer: 'A',
      explanation: 'Subtract and add the margin: $4.2 - 0.3 = 3.9$ and $4.2 + 0.3 = 4.5$.',
    },
    {
      skill: SKILL,
      prompt: 'Researchers want a smaller margin of error for an estimate. Which change is most likely to help?',
      choices: [
        'Using a smaller random sample',
        'Using a larger random sample',
        'Asking only people who agree to be called back',
        'Repeating the same survey with the same people',
      ],
      answer: 'B',
      explanation: 'A larger random sample gives more information about the population, so the estimate is more exact.',
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 200 fish from a lake has a mean length of 31 centimeters, with a margin of error of 2 centimeters. Which conclusion is best supported?',
      choices: [
        'Every fish in the lake is between 29 and 33 centimeters long.',
        'The mean length of fish in all lakes is between 29 and 33 centimeters.',
        'The mean length of all the fish in the lake is likely between 29 and 33 centimeters.',
        'The mean length of all the fish in the lake is exactly 31 centimeters.',
      ],
      answer: 'C',
      explanation: 'The margin of error is about the mean of the population that was sampled: the fish in this lake. It says nothing about single fish or other lakes.',
    },
    {
      skill: SKILL,
      prompt: 'In a random sample of 120 customers, 84 said they would return to a store. The store has 3,000 customers. What is the best estimate of the number who would return?',
      choices: [
        '$2100$',
        '$900$',
        '$2520$',
        '$2916$',
      ],
      answer: 'A',
      explanation: md`$\frac{84}{120} = 0.7$, and $0.7 \cdot 3{,}000 = 2{,}100$.`,
    },
    {
      skill: SKILL,
      prompt: 'Two random samples were taken from the same population to estimate the same mean. Sample X has 100 people and Sample Y has 1,000 people. Which statement is most likely true?',
      choices: [
        'The margin of error for Sample X is smaller.',
        'The margin of error for Sample Y is smaller.',
        'The margins of error are equal.',
        'The mean of Sample Y is 10 times the mean of Sample X.',
      ],
      answer: 'B',
      explanation: 'The larger sample usually has the smaller margin of error.',
    },
    {
      skill: SKILL,
      prompt: 'An estimate of a population mean has plausible values from 47 to 59. What is the margin of error?',
      choices: [
        '$12$',
        '$53$',
        '$6$',
        '$3$',
      ],
      answer: 'C',
      explanation: 'The range is $59 - 47 = 12$ wide. The margin of error is half of that, 6. The estimate is 53.',
    },
    {
      skill: SKILL,
      prompt: 'A poll finds that 48% of a random sample of voters support a law, with a margin of error of 3%. Which statement is best supported?',
      choices: [
        'It is certain that fewer than half of all voters support the law.',
        'Exactly 48% of all voters support the law.',
        'Between 3% and 48% of all voters support the law.',
        'It is plausible that more than half of all voters support the law.',
      ],
      answer: 'D',
      explanation: 'The plausible range is 45% to 51%. Since part of the range is above 50%, a majority is plausible but not certain.',
    },
    {
      skill: SKILL,
      prompt: 'A scientist marks 60 birds on an island and releases them. Later, in a random sample of 90 birds from the island, 12 are marked. Which is the best estimate of the number of birds on the island?',
      choices: [
        '$720$',
        '$162$',
        '$18$',
        '$450$',
      ],
      answer: 'D',
      explanation: md`The sample suggests that $\frac{12}{90}$ of all the birds are marked. So $\frac{60}{N} = \frac{12}{90}$, which gives $N = 450$.`,
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 400 residents of Oak County was asked about exercise. To which group can the results best be applied?',
      choices: [
        'All residents of Oak County',
        'All residents of the state that includes Oak County',
        'Only the 400 residents who were asked',
        'All people who exercise',
      ],
      answer: 'A',
      explanation: 'A random sample represents the population it was chosen from. Here that is the residents of Oak County.',
    },
    {
      skill: SKILL,
      prompt: 'In a random sample of 250 phones from a factory, 2% were faulty. The factory made 18,000 phones. What is the best estimate of the number of faulty phones?',
      choices: [
        '$5$',
        '$72$',
        '$360$',
        '$3600$',
      ],
      answer: 'C',
      explanation: md`$0.02 \cdot 18{,}000 = 360$. The choice 5 is the number of faulty phones in the sample.`,
    },
    {
      skill: SKILL,
      prompt: 'Based on a random sample, the mean sleep time of students at a college is estimated to be 6.8 hours, with a margin of error of 0.4 hours. Which statement is **not** supported?',
      choices: [
        'Most students at the college sleep between 6.4 and 7.2 hours.',
        'The mean sleep time of all students at the college is plausibly 7 hours.',
        'The mean sleep time of all students at the college is plausibly 6.5 hours.',
        'It is unlikely that the mean sleep time of all students at the college is 8 hours.',
      ],
      answer: 'A',
      explanation: "The range 6.4 to 7.2 is for the **mean** of all students. It doesn't tell us how many individual students sleep for that long.",
    },
    {
      skill: SKILL,
      prompt: "From a random sample, 35% of a town's 20,000 residents are estimated to own a bicycle, with a margin of error of 2%. Which is a plausible number of residents who own a bicycle?",
      choices: [
        '$7600$',
        '$7200$',
        '$6400$',
        '$3500$',
      ],
      answer: 'B',
      explanation: 'The plausible range is 33% to 37% of 20,000, or 6,600 to 7,400. Only 7,200 is in that range.',
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 60 trees in a forest has a mean height of 18 meters, with a margin of error of 1.5 meters. A second random sample, of 600 trees, is taken from the same forest. Which result is most likely for the second sample?',
      choices: [
        'A mean close to 180 meters and the same margin of error',
        'A mean close to 18 meters and a smaller margin of error',
        'A mean close to 18 meters and a larger margin of error',
        'A mean of exactly 18 meters and no margin of error',
      ],
      answer: 'B',
      explanation: 'The estimate should be similar because the forest is the same. The larger sample should have a smaller margin, but a sample always leaves some uncertainty.',
    },
    {
      skill: SKILL,
      prompt: 'In a random sample of 75 books from a library, 9 are damaged. If the library has 5,000 books, about how many are **not** damaged?',
      choices: [
        '$4400$',
        '$600$',
        '$4991$',
        '$4250$',
      ],
      answer: 'A',
      explanation: md`The proportion that is not damaged is $\frac{66}{75} = 0.88$, and $0.88 \cdot 5{,}000 = 4{,}400$.`,
    },
    {
      skill: SKILL,
      prompt: 'A company claims that the mean battery life of its phones is 20 hours. A random sample of the phones gives an estimate of 17.5 hours, with a margin of error of 1.2 hours. What does the sample suggest about the claim?',
      choices: [
        'The claim is probably true, because 20 is inside the plausible range.',
        'The claim must be true, because the margin of error is small.',
        'Nothing, because a sample can never be compared with a claim.',
        'The claim is probably not true, because 20 is outside the plausible range.',
      ],
      answer: 'D',
      explanation: 'The plausible range is 16.3 to 18.7 hours, and 20 is outside it.',
    },
    {
      skill: SKILL,
      prompt: 'A poll of a random sample gives candidate A 51% and candidate B 49%, and each result has a margin of error of 4%. What is the best conclusion?',
      choices: [
        'Candidate A is certain to have more support than candidate B.',
        'Candidate B has more support, because of the margin of error.',
        'The poll does not clearly show which candidate has more support.',
        'The poll is not valid, because the results add to 100%.',
      ],
      answer: 'C',
      explanation: "Candidate A's range is 47% to 55%, and candidate B's is 45% to 53%. The ranges overlap a lot, so either could be ahead.",
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 40 of the 320 employees at a company has a mean commute of 24 minutes. What is the best estimate of the total commute time, in minutes, of all 320 employees for one trip?',
      choices: [
        '$960$',
        '$192$',
        '$7680$',
        '$344$',
      ],
      answer: 'C',
      explanation: md`The best estimate of the mean for all employees is 24 minutes, so the total is $24 \cdot 320 = 7{,}680$.`,
    },
    {
      skill: SKILL,
      prompt: 'In a random sample of voters, 55% support a bond, with a margin of error of 3%. The bond passes if at least 60% of all voters support it. What does the poll suggest?',
      choices: [
        'The bond is likely to pass, because more than half support it.',
        'The bond is certain to pass, because 55% plus 3% is close to 60%.',
        'The poll gives no information about whether the bond will pass.',
        'The bond is unlikely to pass if the vote matches current opinion.',
      ],
      answer: 'D',
      explanation: 'The plausible range is 52% to 58%. All of it is below 60%.',
    },
  ],
};
