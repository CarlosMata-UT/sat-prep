import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  r: 'Ratios, rates, proportional relationships, and units',
  p: 'Percentages',
  o: 'One-variable data: distributions and measures of center and spread',
  t: 'Two-variable data: models and scatterplots',
  b: 'Probability and conditional probability',
  m: 'Inference from sample statistics and margin of error',
  c: 'Evaluating statistical claims: observational studies and experiments',
};

export const exam3: SeedModule = {
  title: 'Unit 3 exam: Problem-solving and data',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- ratios, rates and units
- percentages
- center and spread
- scatterplots and models
- probability
- samples and margin of error
- studies and claims

### Before you start

1. Look back at the "Common traps" part of each lesson in the unit.
2. Redo one worked example from any lesson that felt hard, without looking at the steps.
3. Get paper, a pencil and a calculator.

### While you work

- There is no timer. On the real test you would have about 32 minutes for 20 questions.
- Answer everything. A blank counts as wrong, so a guess can only help.
- Check that you answered what was asked. Solving for $x$ when the question wants $2x$ is the easiest way to lose a point.

### After you finish

Read the explanation for every question you missed. If you missed two or more on the same topic, go back to that lesson before you move on.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.r,
      prompt: 'The ratio of cats to dogs at a shelter is $7:4$. If there are 28 dogs, how many cats are there?',
      choices: [
        '$49$',
        '$16$',
        '$31$',
        '$77$',
      ],
      answer: 'A',
      explanation: md`The 4 parts for dogs equal 28, so one part is 7. Cats are 7 parts: $7 \cdot 7 = 49$.`,
    },
    {
      skill: SKILLS.r,
      prompt: 'A printer prints 45 pages in 3 minutes. At this rate, how many minutes does it take to print 210 pages?',
      choices: [
        '$15$',
        '$14$',
        '$70$',
        '$4.7$',
      ],
      answer: 'B',
      explanation: md`The rate is $45 \div 3 = 15$ pages per minute, and $210 \div 15 = 14$.`,
    },
    {
      skill: SKILLS.r,
      prompt: 'A car travels at 72 kilometers per hour. What is its speed in meters per second? (1 kilometer = 1,000 meters)',
      choices: [
        '$20$',
        '$1{,}200$',
        '$259.2$',
        '$7.2$',
      ],
      answer: 'A',
      explanation: md`$72 \cdot 1{,}000 = 72{,}000$ meters per hour. Divide by 3,600 seconds to get 20 meters per second.`,
    },
    {
      skill: SKILLS.r,
      prompt: 'On a map, 2 centimeters represent 15 kilometers. Two towns are 7 centimeters apart on the map. What is the actual distance between them, in kilometers?',
      choices: [
        '$105$',
        '$20$',
        '$30$',
        '$52.5$',
      ],
      answer: 'D',
      explanation: md`Each centimeter represents $15 \div 2 = 7.5$ kilometers, and $7 \cdot 7.5 = 52.5$.`,
    },
    {
      skill: SKILLS.r,
      prompt: 'A rectangular wall measures 12 feet by 9 feet. What is its area in square yards? (1 yard = 3 feet)',
      choices: [
        '$36$',
        '$108$',
        '$12$',
        '$7$',
      ],
      answer: 'C',
      explanation: 'The wall is 4 yards by 3 yards, so its area is 12 square yards. Dividing 108 square feet by 3 instead of 9 gives the wrong answer 36.',
    },
    {
      skill: SKILLS.r,
      prompt: 'The quantity $y$ is proportional to $x$. When $x = 12$, $y = 30$. What is the value of $y$ when $x = 20$?',
      choices: [
        '$50$',
        '$38$',
        '$8$',
        '$60$',
      ],
      answer: 'A',
      explanation: md`The constant is $30 \div 12 = 2.5$, so $y = 2.5 \cdot 20 = 50$.`,
    },
    {
      skill: SKILLS.p,
      prompt: 'What is 35% of 260?',
      choices: [
        '$91$',
        '$9.1$',
        '$169$',
        '$225$',
      ],
      answer: 'A',
      explanation: md`$0.35 \cdot 260 = 91$.`,
    },
    {
      skill: SKILLS.p,
      prompt: md`A coat costs \$84 after a 40% discount. What was the price before the discount, in dollars?`,
      choices: [
        '$117.60$',
        '$124$',
        '$140$',
        '$210$',
      ],
      answer: 'C',
      explanation: md`The sale price is 60% of the original: $84 \div 0.6 = 140$. Adding 40% to \$84 gives \$117.60, which is wrong.`,
    },
    {
      skill: SKILLS.p,
      prompt: 'The number of visitors to a park rose from 2,500 to 3,100. What was the percent increase?',
      choices: [
        md`$24\%$`,
        md`$19.4\%$`,
        md`$6\%$`,
        md`$124\%$`,
      ],
      answer: 'A',
      explanation: md`The increase is 600, and $600 \div 2{,}500 = 0.24$.`,
    },
    {
      skill: SKILLS.p,
      prompt: 'The price of a ticket is raised by 25% and then lowered by 20%. How does the final price compare with the original price?',
      choices: [
        'It is the same as the original price.',
        'It is 5% higher than the original price.',
        'It is 5% lower than the original price.',
        'It is 45% higher than the original price.',
      ],
      answer: 'A',
      explanation: md`Multiply the changes: $1.25 \cdot 0.80 = 1.00$. The final price equals the original.`,
    },
    {
      skill: SKILLS.p,
      prompt: 'In a town, 45% of the adults own a dog. Of the adults who own a dog, 20% also own a cat. What percent of the adults own both?',
      choices: [
        md`$65\%$`,
        md`$25\%$`,
        md`$44\%$`,
        md`$9\%$`,
      ],
      answer: 'D',
      explanation: md`Take 20% of 45%: $0.20 \cdot 0.45 = 0.09$.`,
    },
    {
      skill: SKILLS.p,
      prompt: 'The number $a$ is 60% less than the number $b$. Which equation gives $a$ in terms of $b$?',
      choices: [
        '$a = 0.6b$',
        '$a = 0.4b$',
        '$a = 1.6b$',
        '$a = b - 60$',
      ],
      answer: 'B',
      explanation: '60% less than $b$ leaves 40% of $b$, so $a = 0.4b$.',
    },
    {
      skill: SKILLS.o,
      prompt: 'What is the median of 14, 3, 9, 21, 6, 9 and 17?',
      choices: [
        '$21$',
        '$11.3$',
        '$14$',
        '$9$',
      ],
      answer: 'D',
      explanation: 'In order, the values are 3, 6, 9, 9, 14, 17, 21. The middle one is 9.',
    },
    {
      skill: SKILLS.o,
      prompt: 'The mean of 5 numbers is 18. When a sixth number is added, the mean of all 6 numbers is 20. What is the sixth number?',
      choices: [
        '$20$',
        '$22$',
        '$30$',
        '$38$',
      ],
      answer: 'C',
      explanation: md`The first five add to $5 \cdot 18 = 90$. All six add to $6 \cdot 20 = 120$. The sixth number is $120 - 90 = 30$.`,
    },
    {
      skill: SKILLS.o,
      prompt: 'Data set A is 10, 11, 12, 13, 14. Data set B is 4, 8, 12, 16, 20. Which statement is true?',
      choices: [
        'The means are equal, and A has the greater standard deviation.',
        'The means are equal, and B has the greater standard deviation.',
        'B has the greater mean and the greater standard deviation.',
        'The means and the standard deviations of the two sets are equal.',
      ],
      answer: 'B',
      explanation: 'Both sets have a mean of 12. The values in B are farther from 12, so its standard deviation is greater.',
    },
    {
      skill: SKILLS.o,
      prompt: md`The table shows the number of goals a team scored in 20 games.

$$
\begin{array}{|l|c|c|c|c|}
\hline
\text{Goals} & 0 & 1 & 2 & 3 \\ \hline
\text{Games} & 4 & 8 & 5 & 3 \\ \hline
\end{array}
$$

What was the mean number of goals per game?`,
      choices: [
        '$1.5$',
        '$1.35$',
        '$1$',
        '$6.75$',
      ],
      answer: 'B',
      explanation: md`The total is $0(4) + 1(8) + 2(5) + 3(3) = 27$ goals. Then $27 \div 20 = 1.35$.`,
    },
    {
      skill: SKILLS.o,
      prompt: 'A box plot of test scores shows a minimum of 52, a first quartile of 64, a median of 75, a third quartile of 83 and a maximum of 98. What is the interquartile range of the scores?',
      choices: [
        '$46$',
        '$19$',
        '$11$',
        '$23$',
      ],
      answer: 'B',
      explanation: 'The interquartile range is the third quartile minus the first: $83 - 64 = 19$. The choice 46 is the range.',
    },
    {
      skill: SKILLS.o,
      prompt: md`Nine employees at a company earn between \$38,000 and \$46,000 a year. A director who earns \$310,000 joins them. Which statement about the salaries is true?`,
      choices: [
        'The mean increases by more than the median does.',
        'The median increases by more than the mean does.',
        'The mean and the median increase by the same amount.',
        'The mean increases and the median must stay the same.',
      ],
      answer: 'A',
      explanation: 'One very large value pulls the mean up strongly. The median only moves toward the next middle value, so it changes by little.',
    },
    {
      skill: SKILLS.t,
      prompt: 'The line of best fit for a data set is $y = -1.5x + 48$. What value of $y$ does the line predict when $x = 12$?',
      choices: [
        '$66$',
        '$24$',
        '$30$',
        '$18$',
      ],
      answer: 'C',
      explanation: '$-1.5(12) + 48 = -18 + 48 = 30$.',
    },
    {
      skill: SKILLS.t,
      prompt: 'The line of best fit $y = 6.2x + 15$ relates the age of a plant in weeks, $x$, to its height in centimeters, $y$. What is the best interpretation of the slope?',
      choices: [
        'The plant was predicted to be 6.2 centimeters tall at week 0.',
        'The predicted height increases by 15 centimeters each week.',
        'The plant takes 6.2 weeks to grow by each 15 centimeters.',
        'The predicted height increases by 6.2 centimeters each week.',
      ],
      answer: 'D',
      explanation: 'The slope is the change in predicted height for each extra week. The number 15 is the predicted height at week 0.',
    },
    {
      skill: SKILLS.t,
      prompt: 'A line of best fit is $y = 2.4x + 7$. One data point is $(10, 29)$. How does the actual value of $y$ at this point compare with the predicted value?',
      choices: [
        'It is 2 more than predicted.',
        'It is 5 less than predicted.',
        'It is 2 less than predicted.',
        'It is the same as predicted.',
      ],
      answer: 'C',
      explanation: 'The prediction is $2.4(10) + 7 = 31$. The actual value, 29, is 2 less.',
    },
    {
      skill: SKILLS.t,
      prompt: 'In a scatterplot, the points fall close to a straight line that goes down from left to right. Which best describes the relationship between $x$ and $y$?',
      choices: [
        'A strong positive linear relationship',
        'A weak negative linear relationship',
        'A strong negative linear relationship',
        'An exponential growth relationship',
      ],
      answer: 'C',
      explanation: 'Going down from left to right means negative. Points close to the line mean strong.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The table shows the number of users of an app at the end of each month.

$$
\begin{array}{|l|c|c|c|c|}
\hline
\text{Month} & 1 & 2 & 3 & 4 \\ \hline
\text{Users} & 200 & 402 & 799 & 1{,}603 \\ \hline
\end{array}
$$

Which type of model fits the data best?`,
      choices: [
        'Exponential, because the number of users roughly doubles each month',
        'Linear, because the number of users rises by about 200 each month',
        'Exponential, because the number of users rises by about 200 each month',
        'Linear, because the number of users roughly doubles each month',
      ],
      answer: 'A',
      explanation: 'Each value is about twice the one before. A constant factor means exponential, and a constant difference would mean linear.',
    },
    {
      skill: SKILLS.t,
      prompt: 'A line of best fit passes through the points $(2, 50)$ and $(10, 18)$. What value of $y$ does the line predict when $x = 5$?',
      choices: [
        '$38$',
        '$34$',
        '$42$',
        '$30$',
      ],
      answer: 'A',
      explanation: md`The slope is $\frac{18 - 50}{10 - 2} = -4$. From $x = 2$ to $x = 5$, $y$ changes by $3(-4) = -12$, so $y = 38$.`,
    },
    {
      skill: SKILLS.b,
      prompt: md`The table shows the lunch choices of 200 students.

$$
\begin{array}{|l|c|c|c|c|}
\hline
 & \text{Pizza} & \text{Salad} & \text{Soup} & \text{Total} \\ \hline
\text{Grade 9} & 50 & 20 & 30 & 100 \\ \hline
\text{Grade 10} & 40 & 35 & 25 & 100 \\ \hline
\text{Total} & 90 & 55 & 55 & 200 \\ \hline
\end{array}
$$

If a student is chosen at random, what is the probability that the student is in grade 10 and chose salad?`,
      choices: [
        md`$\frac{35}{100}$`,
        md`$\frac{35}{55}$`,
        md`$\frac{55}{200}$`,
        md`$\frac{35}{200}$`,
      ],
      answer: 'D',
      explanation: 'There are 35 such students out of all 200.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The table shows the lunch choices of 200 students.

$$
\begin{array}{|l|c|c|c|c|}
\hline
 & \text{Pizza} & \text{Salad} & \text{Soup} & \text{Total} \\ \hline
\text{Grade 9} & 50 & 20 & 30 & 100 \\ \hline
\text{Grade 10} & 40 & 35 & 25 & 100 \\ \hline
\text{Total} & 90 & 55 & 55 & 200 \\ \hline
\end{array}
$$

If a student who chose soup is chosen at random, what is the probability that the student is in grade 9?`,
      choices: [
        md`$\frac{30}{55}$`,
        md`$\frac{30}{100}$`,
        md`$\frac{30}{200}$`,
        md`$\frac{25}{55}$`,
      ],
      answer: 'A',
      explanation: 'Only the 55 students who chose soup count. Of these, 30 are in grade 9.',
    },
    {
      skill: SKILLS.b,
      prompt: 'A spinner has 12 equal sections numbered 1 to 12. What is the probability that it lands on a number greater than 8?',
      choices: [
        md`$\frac{5}{12}$`,
        md`$\frac{2}{3}$`,
        md`$\frac{1}{4}$`,
        md`$\frac{1}{3}$`,
      ],
      answer: 'D',
      explanation: md`The numbers 9, 10, 11 and 12 are greater than 8, so the probability is $\frac{4}{12} = \frac{1}{3}$.`,
    },
    {
      skill: SKILLS.b,
      prompt: 'A bag holds only red, blue and green beads. The probability of choosing a red bead at random is 0.35, and the probability of choosing a blue bead is 0.4. What is the probability of choosing a green bead?',
      choices: [
        '$0.75$',
        '$0.65$',
        '$0.25$',
        '$0.6$',
      ],
      answer: 'C',
      explanation: 'The three probabilities add to 1: $1 - 0.35 - 0.4 = 0.25$. The choice 0.75 is the probability of red or blue.',
    },
    {
      skill: SKILLS.b,
      prompt: 'In a group of 40 people, 22 speak French, 15 speak German and 7 speak both. If one person is chosen at random, what is the probability that the person speaks neither language?',
      choices: [
        md`$\frac{3}{40}$`,
        md`$\frac{3}{4}$`,
        md`$\frac{7}{40}$`,
        md`$\frac{1}{4}$`,
      ],
      answer: 'D',
      explanation: md`Those who speak at least one number $22 + 15 - 7 = 30$. So 10 speak neither, and $\frac{10}{40} = \frac{1}{4}$.`,
    },
    {
      skill: SKILLS.b,
      prompt: md`A drawer has 9 black socks and some white socks. The probability of choosing a black sock at random is $\frac{3}{8}$. How many white socks are in the drawer?`,
      choices: [
        '$24$',
        '$15$',
        '$5$',
        '$6$',
      ],
      answer: 'B',
      explanation: md`If 9 is $\frac{3}{8}$ of the total, the total is 24. So there are $24 - 9 = 15$ white socks.`,
    },
    {
      skill: SKILLS.m,
      prompt: 'In a random sample of 80 light bulbs from a shipment, 3 were broken. The shipment has 4,000 bulbs. About how many broken bulbs should be expected in the shipment?',
      choices: [
        '$120$',
        '$50$',
        '$150$',
        '$1{,}333$',
      ],
      answer: 'C',
      explanation: md`$\frac{3}{80}$ of 4,000 is $3 \cdot 50 = 150$.`,
    },
    {
      skill: SKILLS.m,
      prompt: 'A random sample gives an estimated mean of 34 minutes with a margin of error of 3 minutes. Which value is a plausible mean for the whole population?',
      choices: [
        '30 minutes',
        '38 minutes',
        '40 minutes',
        '32 minutes',
      ],
      answer: 'D',
      explanation: 'Plausible values run from $34 - 3 = 31$ to $34 + 3 = 37$. Only 32 is in that interval.',
    },
    {
      skill: SKILLS.m,
      prompt: 'Two random samples were taken from the same city to estimate the percentage of residents who recycle. Sample A had 200 people and sample B had 2,000. Which statement is most likely true?',
      choices: [
        'Sample A gives an estimate with a smaller margin of error.',
        'Sample B gives an estimate with a smaller margin of error.',
        'Both samples give estimates with the same margin of error.',
        'Sample B has no margin of error, because the sample is large.',
      ],
      answer: 'B',
      explanation: 'A larger random sample usually gives a smaller margin of error. The margin only disappears if everyone is surveyed.',
    },
    {
      skill: SKILLS.m,
      prompt: 'In a random sample of residents, 46% support a new park, with a margin of error of 4%. Which conclusion is best supported?',
      choices: [
        'Exactly 46% of all of the residents support the new park.',
        'Most of the residents in the city are against the new park.',
        'Between 46% and 50% of all residents plausibly support the park.',
        'Between 42% and 50% of all residents plausibly support the park.',
      ],
      answer: 'D',
      explanation: "Subtract and add the margin: 42% to 50%. The sample can't give an exact figure, and it doesn't show how many oppose the park.",
    },
    {
      skill: SKILLS.m,
      prompt: 'A random sample of 50 trees from a forest had a mean height of 18 meters. To which group can this estimate be applied?',
      choices: [
        'Only the 50 trees that were measured',
        'All the trees in the country',
        'All the forests with 50 or more trees',
        'All the trees in that forest',
      ],
      answer: 'D',
      explanation: 'A random sample represents the group it was drawn from, which here is the trees in that forest.',
    },
    {
      skill: SKILLS.c,
      prompt: 'Researchers recruited 120 volunteers and randomly assigned half of them to drink green tea each day. After a month, the tea drinkers slept better than the others. Which conclusion is best supported?',
      choices: [
        'Drinking green tea will cause better sleep for all adults in the world.',
        'Drinking green tea caused better sleep among the volunteers in the study.',
        'Green tea and sleep are linked, but the study can never show a cause.',
        'Better sleep caused the volunteers in the study to drink green tea.',
      ],
      answer: 'B',
      explanation: 'Random assignment allows a conclusion about cause. Because the people were volunteers and not a random sample, it applies only to people like them.',
    },
    {
      skill: SKILLS.c,
      prompt: 'A survey of a random sample of adults in a country found that people who own pianos have higher incomes. Which conclusion is best supported?',
      choices: [
        'In that country, buying a piano causes a person to earn more.',
        'In that country, earning more causes a person to buy a piano.',
        'In that country, piano ownership and higher income are associated.',
        'In every country, people who own pianos have higher incomes.',
      ],
      answer: 'C',
      explanation: 'The sample was random, so the result applies to that country. Nobody was randomly assigned a piano, so it shows a link and not a cause.',
    },
    {
      skill: SKILLS.c,
      prompt: 'A student wants to know what share of all students at the school eat breakfast. Which sample is most likely to represent the school?',
      choices: [
        '50 students who are in the cafeteria before the first class',
        '50 students chosen at random from a list of the whole school',
        '50 members of the sports teams chosen at random by their coach',
        '50 students who choose to answer a question posted online',
      ],
      answer: 'B',
      explanation: 'Every student must have the same chance of being chosen. The other samples favor certain groups.',
    },
    {
      skill: SKILLS.c,
      prompt: 'To test whether a new fertilizer makes tomato plants grow taller, which design is best?',
      choices: [
        'Give the fertilizer to all of the plants and measure them after a month',
        'Give the fertilizer to the tallest plants and none to the shortest',
        'Randomly assign some plants to get the fertilizer and the rest to get none',
        'Ask gardeners whether their plants grew taller with the fertilizer',
      ],
      answer: 'C',
      explanation: 'An experiment needs a comparison group and random assignment, so that the two groups are alike except for the fertilizer.',
    },
    {
      skill: SKILLS.c,
      prompt: 'A website asked its readers to vote on whether schools should start later, and 92% of the 10,000 votes said yes. Why might this result not represent the whole country?',
      choices: [
        'The number of people who voted was too small to give any estimate.',
        'The voters chose to take part, so they may differ from other people.',
        'The result was above 90%, which is too high for a survey result.',
        'The voters were not randomly assigned to start school later.',
      ],
      answer: 'B',
      explanation: "People who choose to answer often have strong opinions. A large number of votes doesn't fix that.",
    },
  ],
};
