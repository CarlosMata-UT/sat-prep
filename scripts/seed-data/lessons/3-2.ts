import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Percentages';

export const lesson3_2: SeedModule = {
  title: '3.2 Percentages',
  body: md`## What you will learn

Percent means "out of 100". Percents show up in discounts, tax, tips, growth and survey results, and on the SAT they reward one habit: turning every percent into a **multiplier**.

By the end of this lesson you will be able to:

- solve the three basic percent questions
- use multipliers for increases and decreases
- handle percents one after another and work backward to an original amount

### The basic sentence

Every percent question can be written as one sentence:

$$
\text{part} = \text{percent (as a decimal)} \times \text{whole}
$$

In word problems, "is" means $=$ and "of" means $\times$. To write a percent as a decimal, divide by 100: 35% is 0.35, 4% is 0.04, and 150% is 1.5.

### Worked example 1: three questions, one sentence

- *What is 35% of 80?* $0.35 \cdot 80 = 28$.
- *18 is what percent of 72?* $18 = p \cdot 72$, so $p = 0.25$, which is 25%.
- *42 is 60% of what number?* $42 = 0.6 \cdot n$, so $n = 70$.

The word after "of" is the whole.

### Increases and decreases

You start with 100% of an amount.

- **Increase of 15%:** you now have 115%, so multiply by **1.15**.
- **Decrease of 15%:** you now have 85%, so multiply by **0.85**.

One multiplication replaces two steps, and it is what makes the hard questions easy.

### Worked example 2

*A jacket costs \$60. It is 25% off, and then 8% sales tax is added to the sale price. What is the final cost?*

$$
60 \cdot 0.75 \cdot 1.08 = 48.60
$$

The final cost is \$48.60.

### Percent change

$$
\text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \times 100\%
$$

Always divide by the **old** amount. Going from 40 to 50 is a change of $\frac{10}{40} = 25\%$. Going from 50 back to 40 is a change of $\frac{-10}{50} = -20\%$. Same 10, different start.

### Step by step: working backward

When you know the amount **after** a change:

1. Write the multiplier for the change.
2. Write: original $\times$ multiplier $=$ final.
3. **Divide** the final amount by the multiplier.

### Worked example 3

*After a 20% discount, a bike costs \$260. What was the original price?*

1. The multiplier is 0.80.
2. $0.80p = 260$.
3. $p = 260 \div 0.80 = 325$.

The original price was \$325. Adding 20% to \$260 gives \$312, which is wrong, because the 20% was taken from the original price and not from \$260.

### Worked example 4: one percent after another

*A price goes up 10% and then down 10%. What is the overall change?*

Multiply the multipliers: $1.10 \cdot 0.90 = 0.99$. The price is now 99% of the original, so it **fell by 1%**. The two changes don't cancel, because the second 10% is taken from a larger amount.

If no starting value is given, you can also pretend it is 100.

### Worked example 5: a harder question

*In a school, 40% of the students are seniors, and 30% of the seniors take physics. What percent of all students are seniors who take physics?*

Take a percent **of** a percent by multiplying: $0.40 \cdot 0.30 = 0.12$, which is 12%.

### Percent and percentage points

If a rate goes from 20% to 25%, it rises by 5 **percentage points**. But the percent increase is $\frac{5}{20} = 25\%$. Read carefully to see which one is asked.

### Common traps

- **Adding percents** that happen one after another.
- **Dividing by the new amount** in a percent change.
- **Using 0.15** when the multiplier should be 1.15 or 0.85.
- **Writing 4% as 0.4.** It is 0.04.
- **"150% of" and "150% more than".** The first multiplies by 1.5, and the second by 2.5.

### Try it yourself

1. What is 12% of 250?
2. A town grew from 800 to 920 people. What was the percent increase?
3. After a 5% raise, Ana earns \$21 an hour. What did she earn before?

**Answers**

1. $0.12 \cdot 250 = 30$.
2. $\frac{120}{800} = 0.15$, or 15%.
3. $21 \div 1.05 = 20$ dollars an hour.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What is 30% of 150?',
      choices: [
        '$50$',
        '$45$',
        '$105$',
        '$5$',
      ],
      answer: 'B',
      explanation: md`$0.30 \cdot 150 = 45$.`,
    },
    {
      skill: SKILL,
      prompt: '27 is what percent of 90?',
      choices: [
        '27%',
        '33%',
        '3.3%',
        '30%',
      ],
      answer: 'D',
      explanation: md`$27 \div 90 = 0.30$, which is 30%.`,
    },
    {
      skill: SKILL,
      prompt: '36 is 45% of what number?',
      choices: [
        '$16.2$',
        '$81$',
        '$80$',
        '$125$',
      ],
      answer: 'C',
      explanation: md`$0.45n = 36$, so $n = 36 \div 0.45 = 80$.`,
    },
    {
      skill: SKILL,
      prompt: md`A \$45 shirt is on sale for 20% off. What is the sale price, in dollars?`,
      choices: [
        '$36$',
        '$25$',
        '$9$',
        '$54$',
      ],
      answer: 'A',
      explanation: md`Multiply by 0.80: $45 \cdot 0.80 = 36$. The choice 9 is the discount.`,
    },
    {
      skill: SKILL,
      prompt: 'The number of members in a club rose from 50 to 64. What was the percent increase?',
      choices: [
        '14%',
        '21.9%',
        '28%',
        '128%',
      ],
      answer: 'C',
      explanation: md`The change is 14, and $14 \div 50 = 0.28$. Divide by the old amount, 50, and not by the new one.`,
    },
    {
      skill: SKILL,
      prompt: md`The price of a phone fell from \$400 to \$340. By what percent did the price decrease?`,
      choices: [
        '60%',
        '15%',
        '17.6%',
        '85%',
      ],
      answer: 'B',
      explanation: md`$\frac{60}{400} = 0.15$, which is 15%.`,
    },
    {
      skill: SKILL,
      prompt: md`A meal costs \$32 before a 15% tip. What is the total cost with the tip, in dollars?`,
      choices: [
        '$47$',
        '$4.80$',
        '$37.20$',
        '$36.80$',
      ],
      answer: 'D',
      explanation: md`$32 \cdot 1.15 = 36.80$.`,
    },
    {
      skill: SKILL,
      prompt: 'A quantity $x$ is increased by 7%. Which expression gives the new quantity?',
      choices: [
        '$0.07x$',
        '$1.07x$',
        '$x + 0.07$',
        '$1.7x$',
      ],
      answer: 'B',
      explanation: 'The new quantity is 100% of $x$ plus 7% of $x$, or $1.07x$.',
    },
    {
      skill: SKILL,
      prompt: md`After a 30% discount, a pair of shoes costs \$63. What was the original price, in dollars?`,
      choices: [
        '$90$',
        '$81.90$',
        '$93$',
        '$44.10$',
      ],
      answer: 'A',
      explanation: md`$0.70p = 63$, so $p = 63 \div 0.70 = 90$.`,
    },
    {
      skill: SKILL,
      prompt: md`A store raises the price of a \$200 table by 10%, and then raises the new price by 20%. What is the final price, in dollars?`,
      choices: [
        '$260$',
        '$264$',
        '$244$',
        '$230$',
      ],
      answer: 'B',
      explanation: md`$200 \cdot 1.10 \cdot 1.20 = 264$. Adding the percents to get 30% gives 260, which is wrong.`,
    },
    {
      skill: SKILL,
      prompt: 'The price of a stock falls 20% one day and rises 20% the next. What is the overall percent change?',
      choices: [
        'No change',
        'A decrease of 4%',
        'An increase of 4%',
        'A decrease of 2%',
      ],
      answer: 'B',
      explanation: md`$0.80 \cdot 1.20 = 0.96$, so the price is 96% of the original, a decrease of 4%.`,
    },
    {
      skill: SKILL,
      prompt: 'In a company, 60% of the employees work full time. Of the full-time employees, 25% work at night. What percent of all employees work full time at night?',
      choices: [
        '35%',
        '85%',
        '15%',
        '42%',
      ],
      answer: 'C',
      explanation: md`$0.60 \cdot 0.25 = 0.15$, which is 15%.`,
    },
    {
      skill: SKILL,
      prompt: 'The number $a$ is 140% of the number $b$. If $b = 65$, what is the value of $a$?',
      choices: [
        '$91$',
        '$26$',
        '$156$',
        '$46.4$',
      ],
      answer: 'A',
      explanation: md`$a = 1.40 \cdot 65 = 91$. "140% more than" 65 would be 156.`,
    },
    {
      skill: SKILL,
      prompt: 'A solution is 12% acid. How many milliliters of acid are in 350 milliliters of the solution?',
      choices: [
        '$42$',
        '$29.2$',
        '$308$',
        '$338$',
      ],
      answer: 'A',
      explanation: md`$0.12 \cdot 350 = 42$.`,
    },
    {
      skill: SKILL,
      prompt: md`With 6% sales tax, a lamp costs \$74.20 in total. What is the price of the lamp before tax, in dollars?`,
      choices: [
        '$69.75$',
        '$68.20$',
        '$78.65$',
        '$70$',
      ],
      answer: 'D',
      explanation: md`$1.06p = 74.20$, so $p = 70$. Taking 6% off \$74.20 gives about \$69.75, which is wrong.`,
    },
    {
      skill: SKILL,
      prompt: 'The approval rating of a mayor rose from 40% to 46%. By what percent did the rating increase?',
      choices: [
        '6%',
        '13%',
        '15%',
        '46%',
      ],
      answer: 'C',
      explanation: md`The rating rose 6 percentage points, but the percent increase is $\frac{6}{40} = 0.15$, or 15%.`,
    },
    {
      skill: SKILL,
      prompt: 'The length of a rectangle is increased by 20% and its width is decreased by 10%. By what percent does the area change?',
      choices: [
        'It increases by 10%.',
        'It decreases by 2%.',
        'It increases by 30%.',
        'It increases by 8%.',
      ],
      answer: 'D',
      explanation: md`The area is multiplied by $1.20 \cdot 0.90 = 1.08$, an increase of 8%.`,
    },
    {
      skill: SKILL,
      prompt: 'If 40% of a number is 50, what is 120% of the same number?',
      choices: [
        '$60$',
        '$125$',
        '$150$',
        '$100$',
      ],
      answer: 'C',
      explanation: md`120% is 3 times 40%, so the answer is $3 \cdot 50 = 150$. You don't need the number itself, which is 125.`,
    },
    {
      skill: SKILL,
      prompt: 'A library had 5,000 books. It removed 8% of them and then bought 400 new ones. By what percent did the number of books change overall?',
      choices: [
        '8%',
        '4%',
        '0.8%',
        '0%',
      ],
      answer: 'D',
      explanation: '8% of 5,000 is 400. Removing 400 and adding 400 leaves 5,000 books, so there is no change.',
    },
    {
      skill: SKILL,
      prompt: 'In a jar, 75% of the 80 marbles are red. How many red marbles must be removed so that 60% of the marbles left are red?',
      choices: [
        '$30$',
        '$12$',
        '$15$',
        '$20$',
      ],
      answer: 'A',
      explanation: md`There are 60 red and 20 other marbles. The 20 others must be 40% of what is left, so $20 \div 0.40 = 50$ marbles are left. That means removing $80 - 50 = 30$.`,
    },
  ],
};
