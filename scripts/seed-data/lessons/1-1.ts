import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Linear equations in one variable';

export const lesson1_1: SeedModule = {
  title: '1.1 Solving linear equations',
  body: md`## What you will learn

A linear equation in one variable is a balance with one unknown, such as $5x - 8 = 27$. The SAT asks you to solve these equations, to build them from a short story, and to say how many solutions they have.

By the end of this lesson you will be able to:

- solve any linear equation in the same five steps
- turn a word problem into an equation
- tell when an equation has one solution, no solution or infinitely many

### The idea

An equation says that two sides are equal. It stays true as long as you do **the same thing to both sides**. Solving means undoing whatever was done to $x$ until $x$ stands alone.

Undo operations in the reverse order. In $5x - 8 = 27$, $x$ was multiplied by 5 and then 8 was subtracted. So you first add 8, and then divide by 5.

### Step by step

1. **Clear parentheses.** Multiply the number outside by every term inside.
2. **Clear fractions.** Multiply every term on both sides by the common denominator.
3. **Combine like terms** on each side.
4. **Collect the variable** on one side and the plain numbers on the other.
5. **Divide** by the number in front of the variable.

Then look back at the question. It may want $x$, or it may want something like $3x + 1$.

### Worked example 1: variables on both sides

Solve $4(x - 3) + 5 = 2x + 9$.

1. Clear parentheses: $4x - 12 + 5 = 2x + 9$.
2. Combine like terms: $4x - 7 = 2x + 9$.
3. Subtract $2x$ from both sides: $2x - 7 = 9$.
4. Add 7: $2x = 16$.
5. Divide by 2: $x = 8$.

**Check:** the left side is $4(5) + 5 = 25$. The right side is $2(8) + 9 = 25$. They match.

### Worked example 2: fractions

Solve $\dfrac{x}{3} + \dfrac{x}{4} = 14$.

The common denominator of 3 and 4 is 12. Multiply **every** term by 12:

$$
4x + 3x = 168
$$

So $7x = 168$ and $x = 24$.

### Worked example 3: a word problem

*A streaming service charges \$12 a month. New members pay a one-time fee of \$15. Dana has paid \$111 in total. For how many months has Dana been a member?*

1. Name the unknown: let $m$ be the number of months.
2. Find the part that repeats: \$12 each month is $12m$.
3. Find the part that happens once: \$15.
4. Write the total: $12m + 15 = 111$.
5. Solve: $12m = 96$, so $m = 8$.

Words such as **per**, **each** and **every** point to the number that multiplies the variable.

### Worked example 4: how many solutions?

Simplify both sides and compare them.

- **Different $x$-terms:** one solution. Example: $3x + 1 = 5x + 7$.
- **Same $x$-terms, different numbers:** no solution. Example: $3x + 1 = 3x + 7$ would mean $1 = 7$, which is never true.
- **Same $x$-terms, same numbers:** infinitely many solutions. Example: $2(3x + 1) = 6x + 2$.

*In $kx + 9 = 4(2x + 3)$, $k$ is a constant. The equation has no solution. What is $k$?*

The right side is $8x + 12$. For no solution, the $x$-terms must match, so $k = 8$. The numbers 9 and 12 differ, so this really does give no solution.

### Worked example 5: a harder question

*The equation $\dfrac{ax + 6}{3} = 4x + b$, where $a$ and $b$ are constants, has infinitely many solutions. What is $a + b$?*

1. Infinitely many solutions means both sides must be identical once simplified.
2. Split the fraction: $\dfrac{a}{3}x + 2 = 4x + b$.
3. Match the $x$-terms: $\dfrac{a}{3} = 4$, so $a = 12$.
4. Match the plain numbers: $b = 2$.
5. Answer the question: $a + b = 14$.

You never solve for $x$ here. The words "infinitely many" tell you to **match the two sides** instead.

### A shortcut worth knowing

If a question gives $2x + 3 = 11$ and asks for $6x + 9$, don't solve for $x$. Notice that $6x + 9$ is 3 times $2x + 3$, so the answer is $3 \cdot 11 = 33$.

### Common traps

- **Distributing to only the first term.** $-2(x - 5)$ is $-2x + 10$, not $-2x - 5$ or $-2x - 10$.
- **Multiplying only some terms** when clearing fractions.
- **Stopping too early.** The value of $x$ is often a wrong choice when the question asks for $x + 4$ or $2x$.
- **Mixing up "no solution" and "$x = 0$".** Zero is a perfectly good solution.

### Try it yourself

1. Solve $7 - 3x = 22$.
2. Solve $\frac{2}{5}x = 12$.
3. How many solutions does $5(x + 2) = 5x + 2$ have?

**Answers**

1. Subtract 7 to get $-3x = 15$, so $x = -5$.
2. Multiply by $\frac{5}{2}$ to get $x = 30$.
3. The left side is $5x + 10$. The $x$-terms match but $10 \ne 2$, so there is no solution.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What value of $x$ is the solution to $6x - 11 = 31$?',
      choices: [
        '$7$',
        '$5$',
        '$20$',
        '$42$',
      ],
      answer: 'A',
      explanation: 'Add 11 to get $6x = 42$. Divide by 6 to get $x = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'If $5(x + 2) = 45$, what is the value of $x$?',
      choices: [
        '$9$',
        '$11$',
        '$7$',
        '$35$',
      ],
      answer: 'C',
      explanation: 'Divide both sides by 5 to get $x + 2 = 9$, so $x = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'What value of $y$ is the solution to $9 - 4y = 33$?',
      choices: [
        '$6$',
        '$-10.5$',
        '$-6$',
        '$24$',
      ],
      answer: 'C',
      explanation: 'Subtract 9 to get $-4y = 24$. Divide by $-4$ to get $y = -6$.',
    },
    {
      skill: SKILL,
      prompt: 'What value of $x$ is the solution to $7x + 4 = 3x - 20$?',
      choices: [
        '$-4$',
        '$4$',
        '$-6$',
        '$6$',
      ],
      answer: 'C',
      explanation: 'Subtract $3x$ and subtract 4 to get $4x = -24$, so $x = -6$.',
    },
    {
      skill: SKILL,
      prompt: 'If $3x - 5 = 16$, what is the value of $9x - 15$?',
      choices: [
        '$48$',
        '$7$',
        '$33$',
        '$63$',
      ],
      answer: 'A',
      explanation: '$9x - 15$ is 3 times $3x - 5$, so its value is $3(16) = 48$. The choice 7 is the value of $x$.',
    },
    {
      skill: SKILL,
      prompt: md`What value of $x$ is the solution to $\frac{3}{4}x - 2 = 10$?`,
      choices: [
        '$9$',
        '$12$',
        '$48$',
        '$16$',
      ],
      answer: 'D',
      explanation: md`Add 2 to get $\frac{3}{4}x = 12$. Multiply by $\frac{4}{3}$ to get $x = 16$.`,
    },
    {
      skill: SKILL,
      prompt: 'If $-2(x - 6) = 3x + 2$, what is the value of $x$?',
      choices: [
        '$-2$',
        md`$\frac{14}{5}$`,
        '$2$',
        '$10$',
      ],
      answer: 'C',
      explanation: 'Distribute to get $-2x + 12 = 3x + 2$. Then $10 = 5x$, so $x = 2$. Remember that $-2$ times $-6$ is positive 12.',
    },
    {
      skill: SKILL,
      prompt: md`What value of $x$ is the solution to $\frac{x}{2} + \frac{x}{5} = 21$?`,
      choices: [
        '$15$',
        '$30$',
        '$42$',
        '$73.5$',
      ],
      answer: 'B',
      explanation: 'Multiply every term by 10 to get $5x + 2x = 210$. Then $7x = 210$, so $x = 30$.',
    },
    {
      skill: SKILL,
      prompt: md`A plumber charges \$65 for a visit plus \$48 for each hour of work. One bill came to \$257. How many hours did the plumber work?`,
      choices: [
        '$4$',
        '$3$',
        '$5$',
        '$6$',
      ],
      answer: 'A',
      explanation: 'Solve $65 + 48h = 257$. Subtract 65 to get $48h = 192$, so $h = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'How many solutions does the equation $4(2x - 1) = 8x - 4$ have?',
      choices: [
        'Infinitely many',
        'Zero',
        'Exactly one',
        'Exactly two',
      ],
      answer: 'A',
      explanation: 'The left side becomes $8x - 4$, which is identical to the right side. Every value of $x$ works.',
    },
    {
      skill: SKILL,
      prompt: 'How many solutions does the equation $6x + 5 = 2(3x - 4)$ have?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Infinitely many',
        'Zero',
      ],
      answer: 'D',
      explanation: md`The right side is $6x - 8$. The $x$-terms match, but $5 \ne -8$, so no value of $x$ works.`,
    },
    {
      skill: SKILL,
      prompt: 'In the equation $ax + 12 = 3(5x - 1)$, $a$ is a constant. If the equation has no solution, what is the value of $a$?',
      choices: [
        '$15$',
        '$3$',
        '$5$',
        '$-15$',
      ],
      answer: 'A',
      explanation: md`The right side is $15x - 3$. There is no solution when the $x$-terms match and the constants differ. Since $12 \ne -3$, $a = 15$.`,
    },
    {
      skill: SKILL,
      prompt: 'In the equation $2(4x + k) = 8x + 18$, $k$ is a constant. If the equation has infinitely many solutions, what is the value of $k$?',
      choices: [
        '$18$',
        '$16$',
        '$36$',
        '$9$',
      ],
      answer: 'D',
      explanation: 'The left side is $8x + 2k$. Both sides are identical when $2k = 18$, so $k = 9$.',
    },
    {
      skill: SKILL,
      prompt: 'The sum of three consecutive integers is 84. What is the greatest of the three integers?',
      choices: [
        '$27$',
        '$28$',
        '$30$',
        '$29$',
      ],
      answer: 'D',
      explanation: 'Let the integers be $n$, $n + 1$ and $n + 2$. Then $3n + 3 = 84$, so $n = 27$. The greatest is $27 + 2 = 29$.',
    },
    {
      skill: SKILL,
      prompt: md`A school sold 300 tickets to a play. Student tickets cost \$5 and adult tickets cost \$9. If ticket sales totaled \$1,980, which equation gives the number of adult tickets, $a$?`,
      choices: [
        '$9a + 5(300 + a) = 1{,}980$',
        '$9a + 5(300 - a) = 1{,}980$',
        '$5a + 9(300 - a) = 1{,}980$',
        '$14a = 1{,}980$',
      ],
      answer: 'B',
      explanation: md`If $a$ adult tickets were sold, then $300 - a$ student tickets were sold. Adult sales are $9a$ and student sales are $5(300 - a)$. Together they make \$1,980.`,
    },
    {
      skill: SKILL,
      prompt: md`If $\frac{2x + 1}{3} = \frac{x + 8}{4}$, what is the value of $x$?`,
      choices: [
        md`$\frac{7}{5}$`,
        '$4$',
        '$5$',
        '$20$',
      ],
      answer: 'B',
      explanation: 'Cross-multiply to get $4(2x + 1) = 3(x + 8)$. Then $8x + 4 = 3x + 24$, so $5x = 20$ and $x = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'If $0.3x + 1.2 = 0.5x - 0.6$, what is the value of $x$?',
      choices: [
        '$0.9$',
        '$3$',
        '$2.25$',
        '$9$',
      ],
      answer: 'D',
      explanation: 'Subtract $0.3x$ and add 0.6 to get $1.8 = 0.2x$. Divide by 0.2 to get $x = 9$.',
    },
    {
      skill: SKILL,
      prompt: 'Tank A holds 50 liters of water and fills at 4 liters per minute. Tank B holds 170 liters and drains at 6 liters per minute. After how many minutes do the tanks hold the same amount of water?',
      choices: [
        '$11$',
        '$22$',
        '$12$',
        '$60$',
      ],
      answer: 'C',
      explanation: 'Set the amounts equal: $50 + 4t = 170 - 6t$. Then $10t = 120$, so $t = 12$.',
    },
    {
      skill: SKILL,
      prompt: 'If $7(x - 2) - 3(x - 2) = 20$, what is the value of $x - 2$?',
      choices: [
        '$7$',
        '$5$',
        '$2$',
        '$20$',
      ],
      answer: 'B',
      explanation: 'Treat $x - 2$ as one block: 7 blocks minus 3 blocks is 4 blocks. So $4(x - 2) = 20$ and $x - 2 = 5$. The choice 7 is the value of $x$.',
    },
    {
      skill: SKILL,
      prompt: 'A rectangle has a length that is 3 centimeters more than twice its width. Its perimeter is 54 centimeters. What is the length of the rectangle, in centimeters?',
      choices: [
        '$8$',
        '$19$',
        '$17$',
        '$24$',
      ],
      answer: 'B',
      explanation: 'Let the width be $w$. Then $2w + 2(2w + 3) = 54$, so $6w + 6 = 54$ and $w = 8$. The length is $2(8) + 3 = 19$. The choice 8 is the width.',
    },
  ],
};
