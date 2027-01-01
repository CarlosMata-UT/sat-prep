import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'One-variable data: distributions and measures of center and spread';

export const lesson3_3: SeedModule = {
  title: '3.3 Center and spread',
  body: md`## What you will learn

A list of numbers is hard to take in. Statistics sum it up with two ideas: where the **center** is, and how **spread out** the values are. The SAT cares less about long calculations and more about how these numbers behave when the data changes.

By the end of this lesson you will be able to:

- find the mean, median and range, including from a frequency table
- compare standard deviations without a formula
- predict the effect of an outlier

### Measures of center

- **Mean:** add all the values and divide by how many there are. It is the "fair share".
- **Median:** the middle value when the list is **in order**. With an even number of values, average the two in the middle.

### Measures of spread

- **Range:** greatest minus least.
- **Standard deviation:** roughly, how far a typical value is from the mean. You never have to calculate it. You only need to see whether the values are bunched together (small) or spread out (large).

### Worked example 1

*Data: 7, 3, 12, 7, 6.*

1. Put them in order: 3, 6, 7, 7, 12.
2. Median: the third of the five values is 7.
3. Mean: $\dfrac{3 + 6 + 7 + 7 + 12}{5} = \dfrac{35}{5} = 7$.
4. Range: $12 - 3 = 9$.

### The total trick

$$
\text{total} = \text{mean} \times \text{number of values}
$$

Most mean questions are really about the total.

### Worked example 2

*The mean of 5 test scores is 82. After a sixth test, the mean is 84. What was the sixth score?*

1. Total of the first five: $5 \cdot 82 = 410$.
2. Total of all six: $6 \cdot 84 = 504$.
3. Sixth score: $504 - 410 = 94$.

### Step by step: reading a frequency table

$$
\begin{array}{|c|c|}
\hline
\text{Pets} & \text{Number of homes} \\
\hline
0 & 6 \\
\hline
1 & 9 \\
\hline
2 & 3 \\
\hline
3 & 2 \\
\hline
\end{array}
$$

Each row stands for many homes. The second row is nine 1s.

1. **Count the homes:** $6 + 9 + 3 + 2 = 20$.
2. **Mean:** multiply across, add, and divide by 20. $0 + 9 + 6 + 6 = 21$, and $21 \div 20 = 1.05$ pets.
3. **Median:** with 20 values, average the 10th and 11th. Count down: the first 6 are 0s, and the 7th to 15th are 1s. Both are 1, so the median is 1.

Dividing by 4, the number of rows, is the most common mistake.

### Outliers

An **outlier** is a value far from the rest.

- It pulls the **mean** toward it.
- It barely moves the **median**.
- It increases the **range** and the **standard deviation**.

### Worked example 3

*Five homes on a street cost \$200,000, \$210,000, \$220,000, \$230,000 and \$240,000. A mansion worth \$2,000,000 is built. Which changes more, the mean or the median?*

The median moves from \$220,000 to \$225,000. The mean jumps from \$220,000 to more than \$500,000. The mean changes much more.

That is also why, in data with a long tail on the **high** side, the mean is **greater** than the median.

### Worked example 4: comparing spread

*Set A: 48, 49, 50, 51, 52. Set B: 10, 30, 50, 70, 90.*

Both have a mean of 50. Set B's values are much farther from 50, so Set B has the greater standard deviation.

### Changing every value

- **Add the same number to every value:** the mean and median go up by that number. The range and standard deviation **stay the same**, because the distances don't change.
- **Multiply every value by the same number:** all of them are multiplied.

### Worked example 5: a harder question

*The mean height of 12 players is 180 cm. Of these, 4 are guards with a mean height of 172 cm. What is the mean height of the other 8 players?*

1. Total for all: $12 \cdot 180 = 2{,}160$.
2. Total for guards: $4 \cdot 172 = 688$.
3. Total for the others: $2{,}160 - 688 = 1{,}472$.
4. Mean: $1{,}472 \div 8 = 184$ cm.

Never average two means directly unless the groups are the same size.

### Common traps

- **Finding the median of an unsorted list.**
- **Dividing by the number of rows** in a frequency table.
- **Mixing up range and greatest value.**
- **Thinking a higher mean means more spread.** Center and spread are separate.

### Try it yourself

1. Find the median of 9, 2, 5, 11.
2. The mean of four numbers is 15. Three of them are 10, 12 and 20. What is the fourth?
3. Every score on a test is raised by 5 points. What happens to the standard deviation?

**Answers**

1. In order: 2, 5, 9, 11. The median is $\frac{5 + 9}{2} = 7$.
2. The total is 60, and $60 - 42 = 18$.
3. Nothing. The distances between scores don't change.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What is the mean of 4, 9, 11, 6 and 10?',
      choices: [
        '$8$',
        '$9$',
        '$7$',
        '$40$',
      ],
      answer: 'A',
      explanation: md`The sum is 40, and $40 \div 5 = 8$. The choice 9 is the median.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the median of 15, 8, 22, 10 and 13?',
      choices: [
        '$13$',
        '$22$',
        '$13.6$',
        '$10$',
      ],
      answer: 'A',
      explanation: 'In order: 8, 10, 13, 15, 22. The middle value is 13. The choice 22 is the middle of the unsorted list.',
    },
    {
      skill: SKILL,
      prompt: 'What is the median of 3, 18, 7, 12, 5 and 9?',
      choices: [
        '$7$',
        '$9$',
        '$8$',
        '$9.5$',
      ],
      answer: 'C',
      explanation: md`In order: 3, 5, 7, 9, 12, 18. Average the two middle values: $\frac{7 + 9}{2} = 8$.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the range of the data set 14, 6, 21, 9, 17?',
      choices: [
        '$21$',
        '$3$',
        '$15$',
        '$14$',
      ],
      answer: 'C',
      explanation: 'Greatest minus least: $21 - 6 = 15$.',
    },
    {
      skill: SKILL,
      prompt: 'The mean of 6 numbers is 14. What is the sum of the numbers?',
      choices: [
        '$20$',
        '$2.3$',
        '$70$',
        '$84$',
      ],
      answer: 'D',
      explanation: md`Total equals the mean times the count: $14 \cdot 6 = 84$.`,
    },
    {
      skill: SKILL,
      prompt: 'The mean of 4 numbers is 25. Three of the numbers are 18, 30 and 27. What is the fourth number?',
      choices: [
        '$100$',
        '$25$',
        '$75$',
        '$22$',
      ],
      answer: 'B',
      explanation: md`The total is $4 \cdot 25 = 100$, and $100 - 75 = 25$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows the number of books read by 20 students in a month.

$$
\begin{array}{|c|c|}
\hline
\text{Books} & \text{Students} \\
\hline
1 & 5 \\
\hline
2 & 8 \\
\hline
3 & 4 \\
\hline
4 & 3 \\
\hline
\end{array}
$$

What is the mean number of books read per student?`,
      choices: [
        '$2.25$',
        '$2.5$',
        '$11.25$',
        '$2$',
      ],
      answer: 'A',
      explanation: 'Multiply across and add: $5 + 16 + 12 + 12 = 45$. Divide by 20 students to get 2.25. The choice 2.5 ignores how many students are in each row.',
    },
    {
      skill: SKILL,
      prompt: md`The table shows the number of siblings of 15 students.

$$
\begin{array}{|c|c|}
\hline
\text{Siblings} & \text{Students} \\
\hline
0 & 4 \\
\hline
1 & 3 \\
\hline
2 & 6 \\
\hline
3 & 2 \\
\hline
\end{array}
$$

What is the median number of siblings?`,
      choices: [
        '$1$',
        '$2$',
        '$1.5$',
        '$1.4$',
      ],
      answer: 'B',
      explanation: 'The median is the 8th of 15 values. The first 4 are 0 and the next 3 are 1, which makes 7. The 8th value is 2.',
    },
    {
      skill: SKILL,
      prompt: 'A data set has five values: 20, 22, 23, 25 and 30. The value 30 is replaced by 80. Which statement is true?',
      choices: [
        'The median increases and the mean stays the same.',
        'Both the mean and the median increase.',
        'Neither the mean nor the median changes.',
        'The mean increases and the median stays the same.',
      ],
      answer: 'D',
      explanation: 'The middle value is still 23. The sum goes up by 50, so the mean goes up by 10.',
    },
    {
      skill: SKILL,
      prompt: 'Which data set has the greatest standard deviation?',
      choices: [
        '23, 24, 25, 26, 27',
        '5, 15, 25, 35, 45',
        '25, 25, 25, 25, 25',
        '20, 24, 25, 26, 30',
      ],
      answer: 'B',
      explanation: 'All four sets have a mean of 25. The values 5, 15, 25, 35 and 45 are the farthest from 25.',
    },
    {
      skill: SKILL,
      prompt: 'Every value in a data set is increased by 10. Which statement about the new data set is true?',
      choices: [
        'The mean does not change and the standard deviation increases by 10.',
        'Both the mean and the standard deviation increase by 10.',
        'The mean increases by 10 and the standard deviation does not change.',
        'Neither the mean nor the standard deviation changes.',
      ],
      answer: 'C',
      explanation: 'The center moves up by 10. The distances between the values stay the same, so the spread does not change.',
    },
    {
      skill: SKILL,
      prompt: 'The mean score on a quiz for 10 students is 70. A new student scores 92. What is the mean for all 11 students?',
      choices: [
        '$81$',
        '$74.2$',
        '$72$',
        '$70.2$',
      ],
      answer: 'C',
      explanation: md`The total is $700 + 92 = 792$, and $792 \div 11 = 72$. The choice 81 averages 70 and 92 as if the groups were equal.`,
    },
    {
      skill: SKILL,
      prompt: md`The incomes of most families in a town are between \$40,000 and \$70,000, but a few families earn more than \$1,000,000. Which statement is most likely true?`,
      choices: [
        'The median income is greater than the mean income.',
        'The mean and the median are equal.',
        md`The range is less than \$30,000.`,
        'The mean income is greater than the median income.',
      ],
      answer: 'D',
      explanation: 'A few very high values pull the mean up, while the median stays near the typical family.',
    },
    {
      skill: SKILL,
      prompt: 'Class A has 20 students with a mean score of 75. Class B has 30 students with a mean score of 85. What is the mean score of all 50 students?',
      choices: [
        '$80$',
        '$79$',
        '$82$',
        '$81$',
      ],
      answer: 'D',
      explanation: 'The total is $20(75) + 30(85) = 1{,}500 + 2{,}550 = 4{,}050$. Divide by 50 to get 81.',
    },
    {
      skill: SKILL,
      prompt: 'The values $x$, 8, 12, 15 and 20 have a mean of 13. What is the value of $x$?',
      choices: [
        '$13$',
        '$65$',
        '$10$',
        '$9$',
      ],
      answer: 'C',
      explanation: md`The total must be $5 \cdot 13 = 65$. The known values add to 55, so $x = 10$.`,
    },
    {
      skill: SKILL,
      prompt: 'In a list of seven different whole numbers, the median is 20. The greatest number is increased by 100. What happens to the median?',
      choices: [
        'It increases by 100.',
        'It increases by about 14.',
        'It cannot be determined.',
        'It stays the same.',
      ],
      answer: 'D',
      explanation: "The median is the fourth number in order. Making the greatest number even greater doesn't change the order or the middle value.",
    },
    {
      skill: SKILL,
      prompt: 'The dot plot of a data set has 3 dots above 10, 5 dots above 11, 3 dots above 12 and 1 dot above 20. If the value 20 is removed, which measure decreases the most?',
      choices: [
        'The median',
        'The range',
        'The number of dots above 11',
        'The least value',
      ],
      answer: 'B',
      explanation: 'The range drops from $20 - 10 = 10$ to $12 - 10 = 2$. The median is 11 before and after.',
    },
    {
      skill: SKILL,
      prompt: 'The mean of 8 numbers is 30. When one number is removed, the mean of the remaining 7 numbers is 28. Which number was removed?',
      choices: [
        '$2$',
        '$44$',
        '$58$',
        '$32$',
      ],
      answer: 'B',
      explanation: md`The totals are $8 \cdot 30 = 240$ and $7 \cdot 28 = 196$. The difference is 44.`,
    },
    {
      skill: SKILL,
      prompt: 'Data set X is 2, 4, 6, 8, 10. Data set Y is made by multiplying each value of X by 3. Which statement is true?',
      choices: [
        'The range of Y is 3 times the range of X.',
        'The range of Y is equal to the range of X.',
        'The range of Y is 3 more than the range of X.',
        'The mean of Y is equal to the mean of X.',
      ],
      answer: 'A',
      explanation: 'Y is 6, 12, 18, 24, 30. Its range is 24, and the range of X is 8.',
    },
    {
      skill: SKILL,
      prompt: 'The five values in a data set are positive integers with a median of 9 and a mean of 8. What is the greatest possible value in the data set?',
      choices: [
        '$20$',
        '$22$',
        '$21$',
        '$13$',
      ],
      answer: 'A',
      explanation: 'The total is 40. Make the other values as small as possible: the two below the median are 1 and 1, the median is 9, and the fourth is at least 9. So the greatest is $40 - 1 - 1 - 9 - 9 = 20$.',
    },
  ],
};
