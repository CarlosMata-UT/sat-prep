import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'One-variable data: distributions and measures of center and spread';
const SKILL_2 = 'Probability and conditional probability';
const SKILL_3 = 'Inference from sample statistics and margin of error';
const SKILL_4 = 'Evaluating statistical claims: observational studies and experiments';

export const statisticsModule: SeedModule = {
  title: '3.9 Review: Statistics and probability',
  formerTitle: 'Statistics and probability',
  body: md`## What you will learn

These questions use little calculation and a lot of careful reading. You will practice describing data, finding probabilities from tables, and deciding what a survey or an experiment really proves.

### 1. Center: mean and median

- The **mean** is the total divided by how many values there are.
- The **median** is the middle value once the data is **in order**. With an even number of values, it is the mean of the two middle values.

**The most useful idea about means:** $\text{total} = \text{mean} \times \text{number of values}$.

**Worked example.** Four numbers have a mean of 15. Three of them are 10, 18 and 20. What is the fourth?

1. Total needed: $4 \times 15 = 60$.
2. Total so far: $10 + 18 + 20 = 48$.
3. Fourth number: $60 - 48 = 12$.

**Combining groups.** Do not average two means unless the groups are the same size. Find each group's total, add the totals, and divide by the number of people.

### 2. Median from a frequency table

$$
\begin{array}{|l|c|c|c|c|} \hline \text{Pets} & 0 & 1 & 2 & 3 \\ \hline \text{Students} & 5 & 8 & 4 & 2 \\ \hline \end{array}
$$

There are $5 + 8 + 4 + 2 = 19$ students, so the median is the 10th value. Count along: the first 5 students have 0 pets, and students 6 to 13 have 1 pet. The 10th student has 1 pet, so the median is **1**.

The bottom row says how many **people**. The top row holds the **data**.

### 3. Spread: range and standard deviation

- The **range** is the greatest value minus the least.
- The **standard deviation** measures how far the values usually are from the mean.

You will not need to calculate a standard deviation. You only need to compare: values packed close to the mean have a **small** one, and values spread far out have a **large** one.

**Outliers.** One extreme value pulls the **mean** and the range a lot. It barely moves the **median**.

**Shifting the data.** Adding the same number to every value moves the mean and median by that number. The range and the standard deviation do not change, because the values are still the same distance apart.

### 4. Probability from a table

$$
\text{probability} = \frac{\text{outcomes you want}}{\text{all outcomes allowed}}
$$

Find the **bottom** number first. It depends on who is being chosen from.

$$
\begin{array}{|l|c|c|c|} \hline & \text{Tea} & \text{Coffee} & \text{Total} \\ \hline \text{Morning} & 12 & 28 & 40 \\ \hline \text{Evening} & 18 & 7 & 25 \\ \hline \text{Total} & 30 & 35 & 65 \\ \hline \end{array}
$$

- A random customer ordered tea **and** came in the evening: $\frac{18}{65}$. Everyone is allowed.
- A random **evening** customer ordered tea: $\frac{18}{25}$. Only the evening row is allowed.
- A random **tea** customer came in the evening: $\frac{18}{30}$. Only the tea column is allowed.

The top number is 18 every time. Only the group changes. Words such as **given that**, **of the** and **if the customer chosen is** tell you to use one row or column.

### 5. Samples and margin of error

A **sample** is a small group used to learn about a larger **population**.

**Estimating.** If 30% of a random sample like something, the best estimate is that about 30% of the population does too.

**Margin of error.** An estimate of 48% with a margin of error of 4% means the true value for the whole population is plausibly between **44% and 52%**. It does not mean:

- that every person is in that range
- that the true value must be exactly 48%

A **larger** random sample gives a **smaller** margin of error.

### 6. What can a study prove?

Ask two separate questions.

**Was the sample chosen at random?** If so, the result applies to the population it was chosen from, and **no further**. A random sample of one school's students tells you about that school, not about all teenagers. Volunteers, or people found in one place, are not a random sample.

**Were people assigned to groups at random?** If so, the study is an **experiment** and it can show **cause and effect**. If the researchers only observed what people already do, it can show only an **association**.

**Worked example.** Researchers surveyed 500 randomly chosen adults in a city. Those who owned a dog walked more. Can they say that owning a dog causes people to walk more?

No. Nobody was *assigned* a dog. Perhaps people who already like walking are more likely to get one. They can say only that dog ownership and walking are associated among adults in that city.

### Common traps

- Finding the median without putting the data in order
- Averaging two averages from groups of different sizes
- Dividing by the whole table when the question names one group
- Choosing "causes" for a study with no random assignment
- Stretching a result to people who were never in the population

### Before the quiz

1. Which changes more when an outlier is added, the mean or the median? *(The mean)*
2. What does random **assignment** allow you to claim? *(Cause and effect)*
3. What does random **selection** allow you to claim? *(The result applies to the population)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: 'After five quizzes, Ines has a mean score of 84. Four of her scores are 78, 90, 85 and 81. What is her fifth score?',
      choices: [
        md`$83.5$`,
        md`$86$`,
        md`$84$`,
        md`$88$`,
      ],
      answer: 'B',
      explanation: md`The five scores must total $5 \times 84 = 420$. The four known scores total 334, so the fifth is $420 - 334 = 86$. The choice 83.5 is the mean of the four known scores.`,
    },
    {
      skill: SKILL_1,
      prompt: md`The table shows the number of siblings of each student in a class.

$$
\begin{array}{|l|c|c|c|c|c|} \hline \text{Siblings} & 0 & 1 & 2 & 3 & 4 \\ \hline \text{Students} & 4 & 9 & 7 & 5 & 2 \\ \hline \end{array}
$$

What is the median number of siblings?`,
      choices: [
        md`$2$`,
        md`$1$`,
        md`$3$`,
        md`$7$`,
      ],
      answer: 'A',
      explanation: 'There are 27 students, so the median is the 14th value. The first 13 students have 0 or 1 sibling, so the 14th has 2. The choice 7 is a number of students, not a number of siblings.',
    },
    {
      skill: SKILL_1,
      prompt: md`Eleven houses on a street have values between \$210,000 and \$260,000. A twelfth house, worth \$2,000,000, is built on the street. Which statement best describes the effect on the mean and the median of the house values?`,
      choices: [
        'The mean increases much more than the median does.',
        'The median increases much more than the mean does.',
        'The mean and the median increase by the same amount.',
        'The mean increases and the median must decrease.',
      ],
      answer: 'A',
      explanation: 'An extreme value adds a large amount to the total, so the mean rises a lot. The median depends only on the middle of the ordered list, so it moves very little.',
    },
    {
      skill: SKILL_1,
      prompt: 'Data set X is 10, 10, 11, 12, 12. Data set Y is 5, 8, 11, 14, 17. Which statement compares the two data sets correctly?',
      choices: [
        'The means are equal, and the standard deviation of X is greater.',
        'The mean of Y is greater, and the standard deviations are equal.',
        'The means are equal, and the standard deviations are equal.',
        'The means are equal, and the standard deviation of Y is greater.',
      ],
      answer: 'D',
      explanation: 'Both sets total 55, so both means are 11. The values in Y are much farther from 11, so Y has the greater standard deviation.',
    },
    {
      skill: SKILL_1,
      prompt: 'A teacher adds 5 points to every score on a test. How do the mean and the standard deviation of the scores change?',
      choices: [
        'The mean increases by 5, and the standard deviation increases by 5.',
        'The mean does not change, and the standard deviation increases by 5.',
        'Neither the mean nor the standard deviation changes.',
        'The mean increases by 5, and the standard deviation does not change.',
      ],
      answer: 'D',
      explanation: 'Every score moves up by 5, so the mean does too. The scores are still the same distance from each other and from the mean, so the spread does not change.',
    },
    {
      skill: SKILL_1,
      prompt: 'The 12 students in one class have a mean score of 80. The 18 students in another class have a mean score of 90. What is the mean score of all 30 students?',
      choices: [
        md`$84$`,
        md`$85$`,
        md`$88$`,
        md`$86$`,
      ],
      answer: 'D',
      explanation: md`Add the totals: $12(80) + 18(90) = 960 + 1620 = 2580$. Then $2580 \div 30 = 86$. The choice 85 averages the two means, but the classes are different sizes.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The table shows how 150 students travel to school.

$$
\begin{array}{|l|c|c|c|c|} \hline & \text{Bus} & \text{Walk} & \text{Car} & \text{Total} \\ \hline \text{Juniors} & 30 & 12 & 18 & 60 \\ \hline \text{Seniors} & 20 & 16 & 54 & 90 \\ \hline \text{Total} & 50 & 28 & 72 & 150 \\ \hline \end{array}
$$

If a senior is chosen at random, what is the probability that the senior walks to school?`,
      choices: [
        md`$\dfrac{16}{28}$`,
        md`$\dfrac{16}{90}$`,
        md`$\dfrac{16}{150}$`,
        md`$\dfrac{28}{90}$`,
      ],
      answer: 'B',
      explanation: md`Only seniors can be chosen, so the bottom number is 90. Of them, 16 walk. The choice $\frac{16}{28}$ is the probability that a student who walks is a senior.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The table shows how 150 students travel to school.

$$
\begin{array}{|l|c|c|c|c|} \hline & \text{Bus} & \text{Walk} & \text{Car} & \text{Total} \\ \hline \text{Juniors} & 30 & 12 & 18 & 60 \\ \hline \text{Seniors} & 20 & 16 & 54 & 90 \\ \hline \text{Total} & 50 & 28 & 72 & 150 \\ \hline \end{array}
$$

If a student who takes the bus is chosen at random, what is the probability that the student is a junior?`,
      choices: [
        md`$\dfrac{1}{5}$`,
        md`$\dfrac{1}{3}$`,
        md`$\dfrac{3}{5}$`,
        md`$\dfrac{1}{2}$`,
      ],
      answer: 'C',
      explanation: md`Only the 50 students who take the bus can be chosen, and 30 of them are juniors: $\frac{30}{50} = \frac{3}{5}$. The choice $\frac{1}{2}$ is the probability that a junior takes the bus.`,
    },
    {
      skill: SKILL_2,
      prompt: 'A bag contains 6 red marbles, 9 blue marbles and 5 green marbles. If one marble is chosen at random, what is the probability that it is **not** blue?',
      choices: [
        md`$\dfrac{1}{4}$`,
        md`$\dfrac{11}{20}$`,
        md`$\dfrac{3}{10}$`,
        md`$\dfrac{9}{20}$`,
      ],
      answer: 'B',
      explanation: md`There are 20 marbles, and $6 + 5 = 11$ of them are not blue. The choice $\frac{9}{20}$ is the probability that the marble is blue.`,
    },
    {
      skill: SKILL_2,
      prompt: 'A shop has 640 used books. If one of the books is chosen at random, the probability that it is a mystery is 0.15. How many of the books are mysteries?',
      choices: [
        md`$64$`,
        md`$150$`,
        md`$96$`,
        md`$544$`,
      ],
      answer: 'C',
      explanation: md`Multiply the probability by the total: $0.15 \times 640 = 96$. The choice 544 is the number of books that are not mysteries.`,
    },
    {
      skill: SKILL_2,
      prompt: md`A box contains 8 red tiles and 12 white tiles. How many red tiles must be added so that the probability of choosing a red tile at random is $\frac{1}{2}$?`,
      choices: [
        md`$2$`,
        md`$8$`,
        md`$12$`,
        md`$4$`,
      ],
      answer: 'D',
      explanation: md`Half the tiles must be red, so the number of red tiles must equal the number of white tiles, 12. That takes $12 - 8 = 4$ more. The choice 2 forgets that adding tiles also raises the total.`,
    },
    {
      skill: SKILL_3,
      prompt: 'In a random sample of 1,000 voters in a state, 62% support building a new bridge. The margin of error is 3 percentage points. Which conclusion is best supported?',
      choices: [
        'It is plausible that between 59% and 65% of all voters in the state support the bridge.',
        'Exactly 62% of all voters in the state support the bridge.',
        'At least 65% of all voters in the state support the bridge.',
        'It is certain that between 59% and 65% of the 1,000 voters in the sample support the bridge.',
      ],
      answer: 'A',
      explanation: md`The margin of error gives a plausible range for the **population**: $62 - 3 = 59$ to $62 + 3 = 65$. The result for the sample is already known to be 62%, so it needs no range.`,
    },
    {
      skill: SKILL_3,
      prompt: 'A college has 4,200 students. In a random sample of 150 of them, 36 said they ride a bicycle to campus. Based on the sample, what is the best estimate of the number of students at the college who ride a bicycle to campus?',
      choices: [
        md`$36$`,
        md`$1{,}008$`,
        md`$875$`,
        md`$3{,}192$`,
      ],
      answer: 'B',
      explanation: md`The sample proportion is $\frac{36}{150} = 0.24$. Apply it to the college: $0.24 \times 4200 = 1008$. The choice 3,192 estimates the students who do **not** ride.`,
    },
    {
      skill: SKILL_3,
      prompt: 'A researcher estimates the mean height of the sunflowers in a large field from a random sample of 50 flowers. Which change would most likely make the margin of error smaller?',
      choices: [
        'Using a random sample of 20 flowers',
        'Measuring only the 50 tallest flowers',
        'Using a random sample of 200 flowers',
        'Measuring the same 50 flowers in inches instead of centimeters',
      ],
      answer: 'C',
      explanation: 'A larger random sample gives a more precise estimate, so the margin of error gets smaller. Choosing the tallest flowers would make the sample biased.',
    },
    {
      skill: SKILL_3,
      prompt: 'A researcher selected 300 residents of the town of Brookhollow at random and asked how many hours they sleep. The mean was 6.9 hours, with a margin of error of 0.2 hours. To which group can the result be applied?',
      choices: [
        'Only the 300 residents who were asked',
        'All residents of the country where Brookhollow is located',
        'All residents of Brookhollow',
        'All people who sleep about 6.9 hours a night',
      ],
      answer: 'C',
      explanation: 'A random sample supports a conclusion about the population it was chosen from, which is the residents of Brookhollow. It says nothing reliable about people in other towns.',
    },
    {
      skill: SKILL_4,
      prompt: 'Researchers surveyed a random sample of adults in a city. They found that adults who eat breakfast every day report less stress than adults who do not. Which conclusion is best supported?',
      choices: [
        'Among adults in the city, there is an association between eating breakfast daily and reporting less stress.',
        'Among adults in the city and elsewhere, eating breakfast daily is a direct cause of feeling less stress.',
        'Among adults in the city, feeling less stress is the reason that people are able to eat breakfast every day.',
        'Eating breakfast every day will lower stress for adults in any city.',
      ],
      answer: 'A',
      explanation: 'Nobody was assigned to eat or skip breakfast, so the study cannot show a cause. Because the sample was random, the association applies to adults in the city, but not to other cities.',
    },
    {
      skill: SKILL_4,
      prompt: 'To test a new training plan, a coach recruited 80 volunteer runners and assigned each one at random to follow either the new plan or the usual plan for 8 weeks. The new-plan group improved significantly more. Which conclusion is best supported?',
      choices: [
        'The new plan would cause greater improvement for all runners.',
        'The new plan is associated with greater improvement, but no cause can be shown.',
        'The new plan caused greater improvement among the runners in the study.',
        'No conclusion is possible, because the runners were volunteers.',
      ],
      answer: 'C',
      explanation: 'Random **assignment** supports a claim of cause and effect. But the runners were volunteers, not a random sample of all runners, so the result applies only to the runners in the study (or others like them).',
    },
    {
      skill: SKILL_4,
      prompt: 'A city council wants to estimate the percent of all city residents who would use a new swimming pool. Which method is most likely to give a reliable estimate?',
      choices: [
        'Surveying 400 people who are leaving a large sporting goods store in the city',
        'Surveying 400 people chosen at random from a list of all city residents',
        'Surveying 1,000 members of local swim teams',
        'Posting an online survey and counting the first 1,000 replies',
      ],
      answer: 'B',
      explanation: 'Only the first method gives every resident a fair chance of being chosen. Swim team members and people who choose to reply may feel differently from most residents. A larger sample does not fix a biased one.',
    },
    {
      skill: SKILL_4,
      prompt: 'A scientist noticed that houseplants kept near a radio grew taller than houseplants in quiet rooms. Which change to the study would best allow the scientist to decide whether the sound **causes** the difference?',
      choices: [
        'Assigning similar plants at random to rooms with and without sound, and keeping other conditions the same',
        "Measuring a much larger number of houseplants that already sit near radios in people's homes",
        'Asking plant owners whether they believe that sound helps plants grow',
        'Measuring the same plants again a month later',
      ],
      answer: 'A',
      explanation: 'Random assignment with other conditions held equal means that sound is the only systematic difference between the groups. The other changes still leave explanations such as better light near the radios.',
    },
    {
      skill: SKILL_4,
      prompt: 'Researchers chose 600 students at random from all the students at a large university. They then assigned each one at random to take notes either by hand or on a laptop. The handwriting group scored significantly higher on a test. Which conclusion is best supported?',
      choices: [
        'For all university students in the country, taking notes by hand caused higher scores.',
        'For students at the university, note-taking method and scores are associated, but no cause can be shown.',
        'The result applies only to the 600 students in the study.',
        'For students at the university, taking notes by hand caused higher scores on the test.',
      ],
      answer: 'D',
      explanation: 'Random **selection** lets the result apply to all students at the university, and random **assignment** lets it show a cause. It cannot be applied to other universities, because their students had no chance of being chosen.',
    },
  ],
};
