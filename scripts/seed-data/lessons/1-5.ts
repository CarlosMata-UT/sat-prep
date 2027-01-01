import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Linear inequalities in one or two variables';

export const lesson1_5: SeedModule = {
  title: '1.5 Linear inequalities',
  body: md`## What you will learn

An equation asks "when are these equal?" An inequality asks "when is this bigger, or smaller?" Inequalities describe limits: at most \$50, at least 18 points, no more than 12 people.

By the end of this lesson you will be able to:

- solve inequalities in one variable
- translate limits into inequalities
- test points against one inequality or a system of two

### The symbols in words

- $x < 5$: less than 5
- $x > 5$: more than 5
- $x \le 5$: **at most** 5, no more than 5, a maximum of 5
- $x \ge 5$: **at least** 5, no less than 5, a minimum of 5

"At least" sounds small but means "this much **or more**". Test it with a number: if you need at least \$20, is \$25 fine? Yes, so it is $\ge$.

### Step by step: one variable

1. Solve it just like an equation.
2. **If you multiply or divide both sides by a negative number, flip the symbol.**
3. Check with one number from your answer.

Why the flip? We know $2 < 6$. Multiply both by $-1$ and you get $-2$ and $-6$. Now $-2$ is the larger one, so $-2 > -6$.

### Worked example 1

Solve $7 - 3x \ge 19$.

1. Subtract 7: $-3x \ge 12$.
2. Divide by $-3$ and flip: $x \le -4$.
3. Check with $x = -5$: $7 + 15 = 22$, and $22 \ge 19$ is true.

### Worked example 2: a limit in a story

*A van can carry at most 1,500 pounds. The driver weighs 180 pounds and each box weighs 55 pounds. What is the greatest number of boxes the van can carry?*

1. Write the total weight: $180 + 55b$.
2. "At most 1,500" means $180 + 55b \le 1{,}500$.
3. Solve: $55b \le 1{,}320$, so $b \le 24$.

The van can carry 24 boxes.

If the answer had come out as $b \le 24.7$, the answer would still be 24, because 25 boxes would be too heavy. For a "minimum number needed" question you round **up** instead. Let the story decide.

### Inequalities in two variables

The solutions of $y > 2x + 1$ fill a whole region on one side of a line.

- $y >$ means the region **above** the line. $y <$ means the region **below** it.
- $<$ and $>$ use a **dashed** line, because points on the line do not count.
- $\le$ and $\ge$ use a **solid** line, because points on the line do count.

If the inequality is not solved for $y$, solve it first, and watch for the flip.

### Worked example 3: testing points

*Which point is a solution to the system $y \le 3x - 2$ and $x + y > 4$: $(1, 1)$, $(2, 3)$ or $(3, 8)$?*

A solution must make **both** true.

- $(1, 1)$: $1 \le 1$ is true, but $1 + 1 > 4$ is false.
- $(2, 3)$: $3 \le 4$ is true, and $2 + 3 > 4$ is true. **This works.**
- $(3, 8)$: $8 \le 7$ is false.

Testing the choices is nearly always faster than drawing the regions.

### Worked example 4: a system from a story

*Lee works no more than 20 hours a week. Babysitting pays \$15 an hour and yard work pays \$18 an hour. Lee wants to earn at least \$320. Write a system for $b$ hours of babysitting and $y$ hours of yard work.*

There are two limits, one on **hours** and one on **money**:

$$
\begin{aligned}
b + y &\le 20 \\
15b + 18y &\ge 320
\end{aligned}
$$

Keep hours with hours and dollars with dollars.

### Worked example 5: a harder question

*A tutor offers two plans. Plan A costs \$45 per session. Plan B costs a \$120 fee plus \$30 per session. For what numbers of sessions is Plan B cheaper?*

1. Cost of A for $n$ sessions: $45n$. Cost of B: $120 + 30n$.
2. "B is cheaper" means $120 + 30n < 45n$.
3. Subtract $30n$: $120 < 15n$.
4. Divide by 15: $8 < n$, which is the same as $n > 8$.

Plan B is cheaper for 9 or more sessions. At exactly 8 sessions both cost \$360. Reading $8 < n$ from right to left helps: "$n$ is greater than 8".

### Common traps

- **Forgetting to flip** the symbol after dividing by a negative. Adding or subtracting a negative never flips it.
- **Reading "at least" as $\le$.**
- **Rounding automatically.** Think about what the number counts.
- **Checking a point in only one** of the two inequalities.

### Try it yourself

1. Solve $5x - 4 < 21$.
2. Solve $-2(x + 1) \le 10$.
3. Is $(0, 0)$ a solution to $3x - 4y < 12$?

**Answers**

1. $5x < 25$, so $x < 5$.
2. $-2x - 2 \le 10$, so $-2x \le 12$. Divide by $-2$ and flip: $x \ge -6$.
3. $0 < 12$ is true, so yes.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'Which inequality gives all the solutions to $4x + 3 < 27$?',
      choices: [
        '$x > 6$',
        '$x < 6$',
        '$x < 7.5$',
        '$x < 24$',
      ],
      answer: 'B',
      explanation: 'Subtract 3 to get $4x < 24$. Divide by 4 to get $x < 6$. Dividing by a positive number does not flip the symbol.',
    },
    {
      skill: SKILL,
      prompt: md`Which inequality gives all the solutions to $10 - 2x \ge 4$?`,
      choices: [
        md`$x \ge 3$`,
        md`$x \le -3$`,
        md`$x \ge 7$`,
        md`$x \le 3$`,
      ],
      answer: 'D',
      explanation: md`Subtract 10 to get $-2x \ge -6$. Divide by $-2$ and flip the symbol: $x \le 3$.`,
    },
    {
      skill: SKILL,
      prompt: 'Which value is a solution to $3x - 8 > 13$?',
      choices: [
        '$7$',
        '$8$',
        '$5$',
        '$-8$',
      ],
      answer: 'B',
      explanation: 'Add 8 and divide by 3 to get $x > 7$. Only 8 is greater than 7. The value 7 itself does not count, because the symbol is $>$.',
    },
    {
      skill: SKILL,
      prompt: 'An elevator can hold at most 2,000 pounds. Which inequality shows the possible total weights $w$, in pounds, that the elevator can hold?',
      choices: [
        md`$w \ge 2{,}000$`,
        '$w < 2{,}000$',
        md`$w \le 2{,}000$`,
        '$w > 2{,}000$',
      ],
      answer: 'C',
      explanation: md`"At most 2,000" means 2,000 or less, so the symbol is $\le$. Exactly 2,000 pounds is allowed.`,
    },
    {
      skill: SKILL,
      prompt: md`Nina has \$85 to spend at a bookstore. She buys one \$25 book and some notebooks that cost \$7 each. What is the greatest number of notebooks she can buy?`,
      choices: [
        '$9$',
        '$12$',
        '$7$',
        '$8$',
      ],
      answer: 'D',
      explanation: md`Solve $25 + 7n \le 85$ to get $7n \le 60$, so $n \le 8.57$. She can buy 8. Nine notebooks would cost \$63, which is too much.`,
    },
    {
      skill: SKILL,
      prompt: md`A club needs to raise at least \$600. It has raised \$210 so far and earns \$45 from each car wash. What is the least number of car washes that will reach the goal?`,
      choices: [
        '$8$',
        '$13$',
        '$14$',
        '$9$',
      ],
      answer: 'D',
      explanation: md`Solve $210 + 45w \ge 600$ to get $45w \ge 390$, so $w \ge 8.67$. Eight car washes are not enough, so the club needs 9.`,
    },
    {
      skill: SKILL,
      prompt: 'Which point $(x, y)$ is a solution to $y > 2x - 1$?',
      choices: [
        '$(2, 3)$',
        '$(1, 4)$',
        '$(3, 1)$',
        '$(0, -1)$',
      ],
      answer: 'B',
      explanation: 'For $(1, 4)$, $4 > 1$ is true. For $(2, 3)$, $3 > 3$ is false. For $(3, 1)$, $1 > 5$ is false. For $(0, -1)$, $-1 > -1$ is false.',
    },
    {
      skill: SKILL,
      prompt: md`Which point $(x, y)$ is a solution to the system $y < x + 2$ and $x + y \ge 5$?`,
      choices: [
        '$(1, 3)$',
        '$(2, 2)$',
        '$(4, 2)$',
        '$(1, 5)$',
      ],
      answer: 'C',
      explanation: md`For $(4, 2)$, $2 < 6$ and $6 \ge 5$ are both true. The points $(1, 3)$ and $(1, 5)$ fail the first inequality, and $(2, 2)$ fails the second because $4 < 5$.`,
    },
    {
      skill: SKILL,
      prompt: 'Which inequality gives all the solutions to $5(x - 2) > 8x + 2$?',
      choices: [
        '$x < -4$',
        '$x > -4$',
        '$x < 4$',
        md`$x > \frac{4}{3}$`,
      ],
      answer: 'A',
      explanation: 'Distribute to get $5x - 10 > 8x + 2$. Then $-3x > 12$. Divide by $-3$ and flip: $x < -4$.',
    },
    {
      skill: SKILL,
      prompt: md`Which inequality gives all the solutions to $-1 \le 2x + 5 < 13$?`,
      choices: [
        md`$-3 \le x < 4$`,
        md`$-3 \le x < 9$`,
        md`$2 \le x < 4$`,
        md`$-6 \le x < 8$`,
      ],
      answer: 'A',
      explanation: md`Subtract 5 from all three parts to get $-6 \le 2x < 8$. Divide each part by 2 to get $-3 \le x < 4$.`,
    },
    {
      skill: SKILL,
      prompt: 'A baker makes $c$ cakes and $p$ pies. Each cake takes 3 hours, each pie takes 2 hours, and the baker has at most 30 hours. Which inequality models this situation?',
      choices: [
        md`$3c + 2p \ge 30$`,
        md`$2c + 3p \le 30$`,
        md`$3c + 2p \le 30$`,
        md`$c + p \le 30$`,
      ],
      answer: 'C',
      explanation: 'Cakes take $3c$ hours and pies take $2p$ hours. The total can be 30 hours or less.',
    },
    {
      skill: SKILL,
      prompt: md`Omar needs at least 40 items for a party and can spend no more than \$100. Cups cost \$2 per pack, plates cost \$3 per pack, and each pack counts as one item. Which system models the number of packs of cups, $c$, and plates, $p$?`,
      choices: [
        md`$c + p \le 40$ and $2c + 3p \ge 100$`,
        md`$c + p \ge 40$ and $2c + 3p \ge 100$`,
        md`$2c + 3p \ge 40$ and $c + p \le 100$`,
        md`$c + p \ge 40$ and $2c + 3p \le 100$`,
      ],
      answer: 'D',
      explanation: md`"At least 40 items" gives $c + p \ge 40$. "No more than \$100" gives $2c + 3p \le 100$.`,
    },
    {
      skill: SKILL,
      prompt: md`In the $xy$-plane, which statement describes the graph of the solutions to $y \ge -x + 6$?`,
      choices: [
        'The region on and above the line $y = -x + 6$',
        'The region on and below the line $y = -x + 6$',
        'The region above the line $y = -x + 6$, not including the line',
        'Only the points on the line $y = -x + 6$',
      ],
      answer: 'A',
      explanation: md`$y \ge$ means $y$ is on the line or above it. The "or equal to" part includes the line.`,
    },
    {
      skill: SKILL,
      prompt: 'If $x > 4$ and $y = 3x - 5$, which inequality must be true?',
      choices: [
        '$y < 7$',
        '$y > 4$ and $y < 7$',
        '$y > 7$',
        '$y > 12$',
      ],
      answer: 'C',
      explanation: 'When $x = 4$, $y = 7$. The slope is positive, so a larger $x$ gives a larger $y$. Therefore $y > 7$.',
    },
    {
      skill: SKILL,
      prompt: 'The inequality $6x + 2y < 18$ is equivalent to which of the following?',
      choices: [
        '$y < -3x + 9$',
        '$y > -3x + 9$',
        '$y < 3x + 9$',
        '$y < -3x + 18$',
      ],
      answer: 'A',
      explanation: 'Subtract $6x$ to get $2y < -6x + 18$. Divide by 2, which is positive, so the symbol stays: $y < -3x + 9$.',
    },
    {
      skill: SKILL,
      prompt: md`A rental truck costs \$40 a day plus \$0.60 for each mile. Mia can spend at most \$100 for one day. What is the greatest number of miles she can drive?`,
      choices: [
        '$60$',
        '$166$',
        '$100$',
        '$233$',
      ],
      answer: 'C',
      explanation: md`Solve $40 + 0.60m \le 100$. Then $0.60m \le 60$, so $m \le 100$.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the least integer value of $x$ that satisfies $7x - 4 > 4x + 17$?',
      choices: [
        '$7$',
        '$8$',
        '$6$',
        '$3$',
      ],
      answer: 'B',
      explanation: 'Subtract $4x$ and add 4 to get $3x > 21$, so $x > 7$. The least integer greater than 7 is 8.',
    },
    {
      skill: SKILL,
      prompt: 'The point $(3, k)$ is a solution to the system $y > x + 1$ and $y < 2x + 3$. Which could be the value of $k$?',
      choices: [
        '$4$',
        '$9$',
        '$3$',
        '$6$',
      ],
      answer: 'D',
      explanation: 'When $x = 3$, the system says $k > 4$ and $k < 9$. Only 6 is strictly between 4 and 9.',
    },
    {
      skill: SKILL,
      prompt: 'The system $y > 2x + 1$ and $y < 2x - 3$ is graphed in the $xy$-plane. Which statement is true?',
      choices: [
        'All points above $y = 2x + 1$ are solutions.',
        'The system has no solutions.',
        'All points between the two lines are solutions.',
        'All points below $y = 2x - 3$ are solutions.',
      ],
      answer: 'B',
      explanation: 'The lines are parallel, with $y = 2x + 1$ above $y = 2x - 3$. No point can be above the higher line and below the lower line at the same time.',
    },
    {
      skill: SKILL,
      prompt: 'Jo has averaged 78 points on her first 4 tests. What is the lowest score she can get on the fifth test to have an average of at least 80 on all 5 tests?',
      choices: [
        '$88$',
        '$82$',
        '$90$',
        '$80$',
      ],
      answer: 'A',
      explanation: md`Her first 4 tests total $4(78) = 312$ points. She needs $312 + s \ge 5(80) = 400$, so $s \ge 88$.`,
    },
  ],
};
