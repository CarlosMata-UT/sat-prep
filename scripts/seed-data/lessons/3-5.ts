import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Probability and conditional probability';

export const lesson3_5: SeedModule = {
  title: '3.5 Probability',
  body: md`## What you will learn

Probability measures how likely something is, on a scale from 0 (impossible) to 1 (certain). On the SAT, most probability questions come with a **two-way table**. If you can pick the right row and column, you can answer them.

By the end of this lesson you will be able to:

- find basic probabilities and use the "not" rule
- read any cell, row or column of a two-way table
- solve conditional probability questions that use "given that"

### The basic rule

$$
\text{probability} = \frac{\text{outcomes you want}}{\text{all possible outcomes}}
$$

A bag has 4 red, 5 blue and 3 green marbles. That is 12 in all. The probability of picking blue at random is $\frac{5}{12}$.

"At random" means every item has the same chance.

### The "not" rule

Something either happens or doesn't, so the two probabilities add to 1.

$$
P(\text{not } A) = 1 - P(A)
$$

If the chance of rain is 0.3, the chance of no rain is 0.7.

### Reading a two-way table

A two-way table sorts people by two questions at once. In this lesson we use one table of 200 students.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Plays a sport} & \text{No sport} & \text{Total} \\
\hline
\text{Grade 11} & 54 & 36 & 90 \\
\hline
\text{Grade 12} & 44 & 66 & 110 \\
\hline
\text{Total} & 98 & 102 & 200 \\
\hline
\end{array}
$$

- The number 54 is **both** grade 11 **and** sport.
- The number 90 is **all** of grade 11.
- The number 200 is everyone.

If a total is missing, add the row or column yourself before you start.

### Step by step: table questions

1. Ask: **who are we choosing from?** That number goes on the bottom.
2. Ask: **which of those do we want?** That number goes on top.
3. Simplify, or change to a decimal to match the choices.

Step 1 is where the points are won or lost.

### Worked example 1: choosing from everyone

*One of the 200 students is chosen at random. What is the probability that the student is in grade 12 and plays a sport?*

1. Choosing from everyone: 200.
2. We want the cell for grade 12 and sport: 44.
3. $\dfrac{44}{200} = 0.22$.

### Worked example 2: "given that"

*One student is chosen at random. What is the probability that the student plays a sport, **given that** the student is in grade 12?*

1. "Given that" shrinks the group. We choose only from grade 12: 110.
2. Of those, 44 play a sport.
3. $\dfrac{44}{110} = 0.4$.

It is the same 44 as before, but a different bottom number.

### Other ways to say "given that"

The SAT often hides a condition in ordinary words. All of these mean "choose only from grade 12":

- "If a grade 12 student is chosen at random, …"
- "**Of the** students in grade 12, what fraction …"
- "A student is selected at random **from those in** grade 12."

### Worked example 3: order matters

*What is the probability that a student is in grade 12, given that the student plays a sport?*

Now we choose only from students who play a sport: 98. Of those, 44 are in grade 12. So the probability is $\dfrac{44}{98} = \dfrac{22}{49}$.

Compare this with example 2. Swapping the two parts changes the answer.

### Worked example 4: "or"

*What is the probability that a student is in grade 11 **or** plays a sport?*

Count each student once. Grade 11 has 90 students. Add the students who play a sport but are **not** in grade 11: 44. That makes $134$, so the probability is $\dfrac{134}{200} = 0.67$.

Adding $90 + 98$ would count the 54 students in both groups twice.

### Worked example 5: a harder question

*A box holds only black pens and blue pens. The probability of picking a blue pen at random is $\frac{2}{7}$. There are 35 black pens. How many pens are in the box?*

1. The probability of black is $1 - \frac{2}{7} = \frac{5}{7}$.
2. So $\frac{5}{7}$ of the total is 35.
3. Total: $35 \div \frac{5}{7} = 49$.

### Common traps

- **Using the grand total** when the question says "given that".
- **Swapping the condition and the event.**
- **Counting people twice** in an "or" question.
- **Giving the probability that it happens** when the question asks for "not".

### Try it yourself

Use the table of 200 students.

1. What is the probability that a student chosen at random doesn't play a sport?
2. What is the probability that a grade 11 student plays a sport?
3. What is the probability that a student is in grade 11, given that the student doesn't play a sport?

**Answers**

1. $\frac{102}{200} = 0.51$.
2. Choose from grade 11: $\frac{54}{90} = 0.6$.
3. Choose from "no sport": $\frac{36}{102} = \frac{6}{17}$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'A bag has 6 red, 4 blue and 10 white marbles. One marble is chosen at random. What is the probability that it is red?',
      choices: [
        md`$\frac{3}{10}$`,
        md`$\frac{3}{7}$`,
        md`$\frac{1}{6}$`,
        md`$\frac{7}{10}$`,
      ],
      answer: 'A',
      explanation: md`There are 20 marbles, and 6 are red: $\frac{6}{20} = \frac{3}{10}$.`,
    },
    {
      skill: SKILL,
      prompt: 'The probability that a bus is late is 0.15. What is the probability that it is not late?',
      choices: [
        '$0.15$',
        '$1.15$',
        '$0.85$',
        '$0.75$',
      ],
      answer: 'C',
      explanation: 'The two probabilities add to 1: $1 - 0.15 = 0.85$.',
    },
    {
      skill: SKILL,
      prompt: 'A number is chosen at random from the whole numbers 1 to 20. What is the probability that it is a multiple of 6?',
      choices: [
        md`$\frac{6}{20}$`,
        md`$\frac{1}{20}$`,
        md`$\frac{1}{6}$`,
        md`$\frac{3}{20}$`,
      ],
      answer: 'D',
      explanation: 'The multiples of 6 are 6, 12 and 18. That is 3 out of 20.',
    },
    {
      skill: SKILL,
      prompt: md`The table shows how 160 people travel to work.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Car} & \text{Bus} & \text{Total} \\
\hline
\text{Lives in the city} & 24 & 56 & 80 \\
\hline
\text{Lives outside the city} & 60 & 20 & 80 \\
\hline
\text{Total} & 84 & 76 & 160 \\
\hline
\end{array}
$$

One person is chosen at random from all 160. What is the probability that the person lives in the city and takes the bus?`,
      choices: [
        '$0.70$',
        '$0.50$',
        '$0.74$',
        '$0.35$',
      ],
      answer: 'D',
      explanation: md`We choose from everyone, so the bottom is 160. The cell for city and bus is 56: $\frac{56}{160} = 0.35$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows how 160 people travel to work.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Car} & \text{Bus} & \text{Total} \\
\hline
\text{Lives in the city} & 24 & 56 & 80 \\
\hline
\text{Lives outside the city} & 60 & 20 & 80 \\
\hline
\text{Total} & 84 & 76 & 160 \\
\hline
\end{array}
$$

What is the probability that a person takes the bus, given that the person lives in the city?`,
      choices: [
        '$0.35$',
        '$0.74$',
        '$0.475$',
        '$0.70$',
      ],
      answer: 'D',
      explanation: md`We choose only from the 80 people who live in the city. Of those, 56 take the bus: $\frac{56}{80} = 0.70$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows how 160 people travel to work.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Car} & \text{Bus} & \text{Total} \\
\hline
\text{Lives in the city} & 24 & 56 & 80 \\
\hline
\text{Lives outside the city} & 60 & 20 & 80 \\
\hline
\text{Total} & 84 & 76 & 160 \\
\hline
\end{array}
$$

If a person who travels by car is chosen at random, what is the probability that the person lives outside the city?`,
      choices: [
        md`$\frac{3}{4}$`,
        md`$\frac{5}{7}$`,
        md`$\frac{3}{8}$`,
        md`$\frac{2}{7}$`,
      ],
      answer: 'B',
      explanation: md`We choose only from the 84 people who go by car. Of those, 60 live outside the city: $\frac{60}{84} = \frac{5}{7}$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows how 160 people travel to work.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Car} & \text{Bus} & \text{Total} \\
\hline
\text{Lives in the city} & 24 & 56 & 80 \\
\hline
\text{Lives outside the city} & 60 & 20 & 80 \\
\hline
\text{Total} & 84 & 76 & 160 \\
\hline
\end{array}
$$

What fraction of the people who live outside the city take the bus?`,
      choices: [
        md`$\frac{1}{4}$`,
        md`$\frac{1}{8}$`,
        md`$\frac{5}{19}$`,
        md`$\frac{1}{3}$`,
      ],
      answer: 'A',
      explanation: md`"Of the people who live outside the city" means we choose from 80. Of those, 20 take the bus: $\frac{20}{80} = \frac{1}{4}$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows how 160 people travel to work.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Car} & \text{Bus} & \text{Total} \\
\hline
\text{Lives in the city} & 24 & 56 & 80 \\
\hline
\text{Lives outside the city} & 60 & 20 & 80 \\
\hline
\text{Total} & 84 & 76 & 160 \\
\hline
\end{array}
$$

One person is chosen at random from all 160. What is the probability that the person lives in the city or travels by car?`,
      choices: [
        md`$\frac{41}{40}$`,
        md`$\frac{7}{8}$`,
        md`$\frac{3}{20}$`,
        md`$\frac{21}{40}$`,
      ],
      answer: 'B',
      explanation: md`The city has 80 people. Add the 60 who go by car and live outside the city: 140. So $\frac{140}{160} = \frac{7}{8}$. Adding 80 and 84 counts 24 people twice.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows the results of a survey about pets.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Has a pet} & \text{No pet} & \text{Total} \\
\hline
\text{House} & 45 & 30 & 75 \\
\hline
\text{Apartment} & 15 & 60 & 75 \\
\hline
\text{Total} & 60 & 90 & 150 \\
\hline
\end{array}
$$

One person from the survey is chosen at random. What is the probability that the person has a pet?`,
      choices: [
        '$0.6$',
        '$0.3$',
        '$0.4$',
        '$0.75$',
      ],
      answer: 'C',
      explanation: md`60 of the 150 people have a pet: $\frac{60}{150} = 0.4$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows the results of a survey about pets.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Has a pet} & \text{No pet} & \text{Total} \\
\hline
\text{House} & 45 & 30 & 75 \\
\hline
\text{Apartment} & 15 & 60 & 75 \\
\hline
\text{Total} & 60 & 90 & 150 \\
\hline
\end{array}
$$

What is the probability that a person has a pet, given that the person lives in an apartment?`,
      choices: [
        '$0.1$',
        '$0.25$',
        '$0.4$',
        '$0.2$',
      ],
      answer: 'D',
      explanation: md`We choose only from the 75 people in apartments. Of those, 15 have a pet: $\frac{15}{75} = 0.2$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows the results of a survey about pets.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Has a pet} & \text{No pet} & \text{Total} \\
\hline
\text{House} & 45 & 30 & 75 \\
\hline
\text{Apartment} & 15 & 60 & 75 \\
\hline
\text{Total} & 60 & 90 & 150 \\
\hline
\end{array}
$$

What is the probability that a person lives in a house, given that the person has a pet?`,
      choices: [
        '$0.6$',
        '$0.75$',
        '$0.3$',
        '$0.5$',
      ],
      answer: 'B',
      explanation: md`We choose only from the 60 people with a pet. Of those, 45 live in a house: $\frac{45}{60} = 0.75$. The choice 0.6 swaps the two parts.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows the results of a survey about pets.

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Has a pet} & \text{No pet} & \text{Total} \\
\hline
\text{House} & 45 & 30 & 75 \\
\hline
\text{Apartment} & 15 & 60 & 75 \\
\hline
\text{Total} & 60 & 90 & 150 \\
\hline
\end{array}
$$

How many times as likely is a person in a house to have a pet as a person in an apartment?`,
      choices: [
        '$2$',
        '$0.6$',
        '$30$',
        '$3$',
      ],
      answer: 'D',
      explanation: md`For a house, the probability is $\frac{45}{75} = 0.6$. For an apartment, it is $\frac{15}{75} = 0.2$. Then $0.6 \div 0.2 = 3$.`,
    },
    {
      skill: SKILL,
      prompt: md`A box has only red and green apples. The probability of choosing a red apple at random is $\frac{3}{8}$. There are 24 red apples. How many apples are in the box?`,
      choices: [
        '$40$',
        '$64$',
        '$9$',
        '$72$',
      ],
      answer: 'B',
      explanation: md`$\frac{3}{8}$ of the total is 24, so the total is $24 \cdot \frac{8}{3} = 64$. The choice 40 is the number of green apples.`,
    },
    {
      skill: SKILL,
      prompt: 'A spinner has 12 equal sections numbered 1 to 12. What is the probability of landing on a number greater than 8 or less than 3?',
      choices: [
        md`$\frac{1}{3}$`,
        md`$\frac{7}{12}$`,
        md`$\frac{1}{2}$`,
        md`$\frac{2}{3}$`,
      ],
      answer: 'C',
      explanation: md`Greater than 8: 9, 10, 11, 12. Less than 3: 1, 2. That is 6 of 12 sections, or $\frac{1}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: 'In a class of 30 students, 18 study Spanish, 10 study French, and 4 of these study both. If one student is chosen at random, what is the probability that the student studies neither language?',
      choices: [
        md`$\frac{1}{15}$`,
        md`$\frac{2}{15}$`,
        md`$\frac{1}{5}$`,
        md`$\frac{4}{5}$`,
      ],
      answer: 'C',
      explanation: md`At least one language: $18 + 10 - 4 = 24$ students. Neither: $30 - 24 = 6$. So $\frac{6}{30} = \frac{1}{5}$.`,
    },
    {
      skill: SKILL,
      prompt: md`A jar has 15 mints and some chocolates. If the probability of choosing a mint at random is $\frac{1}{4}$, how many chocolates are in the jar?`,
      choices: [
        '$45$',
        '$60$',
        '$30$',
        '$19$',
      ],
      answer: 'A',
      explanation: md`The total is $15 \cdot 4 = 60$, so there are $60 - 15 = 45$ chocolates.`,
    },
    {
      skill: SKILL,
      prompt: 'Of the 250 members of a gym, 40% are under 30. Of the members under 30, 35 take a class. If a member under 30 is chosen at random, what is the probability that the member takes a class?',
      choices: [
        '$0.14$',
        '$0.35$',
        '$0.40$',
        '$0.875$',
      ],
      answer: 'B',
      explanation: md`The members under 30 number $0.40 \cdot 250 = 100$. Of those, 35 take a class: $\frac{35}{100} = 0.35$.`,
    },
    {
      skill: SKILL,
      prompt: 'A factory tested 500 bulbs. Machine A made 300 of them, and 9 of those were faulty. Machine B made the rest, and 8 of those were faulty. What is the probability that a faulty bulb chosen at random was made by Machine B?',
      choices: [
        md`$\frac{8}{17}$`,
        md`$\frac{1}{25}$`,
        md`$\frac{2}{125}$`,
        md`$\frac{9}{17}$`,
      ],
      answer: 'A',
      explanation: 'We choose only from the faulty bulbs: $9 + 8 = 17$. Of those, 8 came from Machine B.',
    },
    {
      skill: SKILL,
      prompt: md`A bag contains 5 red tiles and 7 blue tiles. How many red tiles must be added so that the probability of choosing a red tile at random is $\frac{1}{2}$?`,
      choices: [
        '$2$',
        '$1$',
        '$7$',
        '$6$',
      ],
      answer: 'A',
      explanation: md`For a probability of $\frac{1}{2}$, the numbers of red and blue tiles must be equal. There are 7 blue tiles, so add $7 - 5 = 2$ red tiles.`,
    },
    {
      skill: SKILL,
      prompt: 'In a group of 80 people, 50 drink coffee and 30 do not. Of the coffee drinkers, 20 also drink tea. Of the others, 24 drink tea. What is the probability that a tea drinker chosen at random also drinks coffee?',
      choices: [
        md`$\frac{2}{5}$`,
        md`$\frac{1}{4}$`,
        md`$\frac{5}{11}$`,
        md`$\frac{6}{11}$`,
      ],
      answer: 'C',
      explanation: md`There are $20 + 24 = 44$ tea drinkers. Of those, 20 drink coffee: $\frac{20}{44} = \frac{5}{11}$.`,
    },
  ],
};
