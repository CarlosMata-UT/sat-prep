import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Systems of two linear equations in two variables';

export const lesson1_4: SeedModule = {
  title: '1.4 Systems of linear equations',
  body: md`## What you will learn

A system is two equations that must be true **at the same time**. Its solution is the pair $(x, y)$ that works in both. On a graph, it is the point where the two lines cross.

By the end of this lesson you will be able to:

- solve a system by substitution and by elimination
- set up a system from a word problem
- decide how many solutions a system has without solving it

### Two methods

**Substitution** works best when one variable is already alone, or nearly alone, such as $y = 3x - 2$.

**Elimination** works best when both equations look like $Ax + By = C$. You add or subtract the equations so that one variable disappears.

### Step by step: elimination

1. Line up the equations so the same variables sit above each other.
2. Multiply one or both equations so that one variable has **opposite** numbers in front.
3. Add the equations. One variable disappears.
4. Solve for the variable that is left.
5. Put that value into either original equation to find the other variable.

### Worked example 1: substitution

$$
\begin{aligned}
y &= 2x - 5 \\
3x + y &= 20
\end{aligned}
$$

1. The first equation says $y$ **is** $2x - 5$. Put that into the second: $3x + (2x - 5) = 20$.
2. Solve: $5x = 25$, so $x = 5$.
3. Go back for $y$: $y = 2(5) - 5 = 5$.
4. The solution is $(5, 5)$. Check in the second equation: $15 + 5 = 20$.

### Worked example 2: elimination

$$
\begin{aligned}
4x + 3y &= 10 \\
2x - 5y &= 18
\end{aligned}
$$

1. Multiply the second equation by $-2$: $-4x + 10y = -36$.
2. Add it to the first: $13y = -26$.
3. So $y = -2$.
4. Put it into the first equation: $4x - 6 = 10$, so $x = 4$.

The solution is $(4, -2)$.

### Worked example 3: a word problem

*A parking lot holds cars and motorcycles. There are 40 vehicles and 136 wheels. How many motorcycles are there?*

Word problems usually give **two totals**. Each total makes one equation.

1. Name the unknowns: $c$ cars and $m$ motorcycles.
2. Count the vehicles: $c + m = 40$.
3. Count the wheels: $4c + 2m = 136$.
4. Multiply the first equation by 4: $4c + 4m = 160$.
5. Subtract the second: $2m = 24$, so $m = 12$.

There are 12 motorcycles and 28 cars.

### How many solutions?

Write both lines as $y = mx + b$ and compare.

- **Different slopes:** the lines cross once, so there is **one** solution.
- **Same slope, different intercepts:** the lines are parallel, so there is **no** solution.
- **Same slope, same intercept:** it is the same line twice, so there are **infinitely many** solutions.

### Worked example 4: a missing constant

*The system $3x + 2y = 7$ and $9x + ky = 10$ has no solution. Find $k$.*

For parallel lines, the numbers in front of $x$ and $y$ must be in the same ratio. Going from 3 to 9 multiplies by 3, so $k = 2 \cdot 3 = 6$. The right sides do **not** follow the same ratio, since $7 \cdot 3 = 21$ and not 10. So the lines are parallel and never meet.

If the second equation had been $9x + 6y = 21$, it would be the same line, with infinitely many solutions.

### Worked example 5: a harder question

*A store sells small candles for \$6 and large candles for \$10. On Saturday it sold 3 times as many small candles as large ones and took in \$364. How many candles did it sell in total?*

1. Let $s$ and $l$ be the numbers of small and large candles.
2. "3 times as many small as large" means $s = 3l$. Test it: if $l$ is 1, $s$ is 3, so there are more small ones. Good.
3. The money gives $6s + 10l = 364$.
4. Substitute: $18l + 10l = 364$, so $28l = 364$ and $l = 13$.
5. Then $s = 39$, and the total is $39 + 13 = 52$.

Writing $3s = l$ is the classic mistake. Testing with easy numbers catches it.

### A shortcut: add first, think later

If a question asks for $x + y$ or $5x - y$, try adding or subtracting the equations before you solve. With $3x + 2y = 11$ and $2x + 3y = 14$, adding gives $5x + 5y = 25$, so $x + y = 5$ immediately.

### Common traps

- **Giving $x$ when the question asks for $y$.**
- **Multiplying only the left side** of an equation.
- **Sign mistakes when subtracting.** Multiplying by a negative and adding is safer.
- **Saying "no solution" too early.** If you reach $0 = 0$, there are infinitely many. If you reach $0 = 5$, there are none.

### Try it yourself

1. Solve $x + y = 9$ and $x - y = 3$.
2. Solve $y = 4x$ and $x + 2y = 27$.
3. How many solutions do $y = 3x + 1$ and $6x - 2y = -2$ have?

**Answers**

1. Add the equations: $2x = 12$, so $x = 6$ and $y = 3$.
2. Substitute: $x + 8x = 27$, so $x = 3$ and $y = 12$.
3. Solve the second for $y$: $-2y = -6x - 2$, so $y = 3x + 1$. It is the same line, so there are infinitely many.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What is the solution $(x, y)$ to the system $y = x + 4$ and $2x + y = 19$?',
      choices: [
        '$(9, 5)$',
        '$(5, 1)$',
        '$(15, 19)$',
        '$(5, 9)$',
      ],
      answer: 'D',
      explanation: 'Substitute: $2x + x + 4 = 19$, so $3x = 15$ and $x = 5$. Then $y = 9$.',
    },
    {
      skill: SKILL,
      prompt: 'If $x + y = 20$ and $x - y = 6$, what is the value of $x$?',
      choices: [
        '$7$',
        '$14$',
        '$26$',
        '$13$',
      ],
      answer: 'D',
      explanation: 'Add the equations to get $2x = 26$, so $x = 13$. The choice 7 is the value of $y$.',
    },
    {
      skill: SKILL,
      prompt: 'If $3x + 2y = 16$ and $y = 2x + 1$, what is the value of $y$?',
      choices: [
        '$2$',
        '$5$',
        '$4$',
        '$8$',
      ],
      answer: 'B',
      explanation: 'Substitute: $3x + 2(2x + 1) = 16$, so $7x = 14$ and $x = 2$. Then $y = 2(2) + 1 = 5$. The choice 2 is the value of $x$.',
    },
    {
      skill: SKILL,
      prompt: 'If $5x + 2y = 24$ and $3x - 2y = 8$, what is the value of $x$?',
      choices: [
        '$2$',
        '$4$',
        '$8$',
        '$16$',
      ],
      answer: 'B',
      explanation: 'Add the equations. The $y$-terms cancel and $8x = 32$, so $x = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'If $2x + 5y = 1$ and $x - 3y = 6$, what is the value of $y$?',
      choices: [
        '$3$',
        '$-1$',
        '$1$',
        '$-11$',
      ],
      answer: 'B',
      explanation: 'Multiply the second equation by $-2$ to get $-2x + 6y = -12$. Add: $11y = -11$, so $y = -1$.',
    },
    {
      skill: SKILL,
      prompt: 'If $4x + y = 17$ and $x + 4y = 23$, what is the value of $x + y$?',
      choices: [
        '$3$',
        '$8$',
        '$5$',
        '$40$',
      ],
      answer: 'B',
      explanation: 'Add the equations to get $5x + 5y = 40$. Divide by 5 to get $x + y = 8$.',
    },
    {
      skill: SKILL,
      prompt: md`Adult tickets to a zoo cost \$18 and child tickets cost \$11. A group of 15 people paid \$214. How many child tickets did the group buy?`,
      choices: [
        '$8$',
        '$7$',
        '$11$',
        '$15$',
      ],
      answer: 'A',
      explanation: 'Solve $a + c = 15$ and $18a + 11c = 214$. Multiply the first by 18 to get $18a + 18c = 270$. Subtract: $7c = 56$, so $c = 8$.',
    },
    {
      skill: SKILL,
      prompt: md`A jar holds only nickels (worth 5 cents) and dimes (worth 10 cents). It has 60 coins worth \$4.50 in total. Which system gives the number of nickels, $n$, and dimes, $d$?`,
      choices: [
        '$n + d = 450$ and $5n + 10d = 60$',
        '$n + d = 60$ and $10n + 5d = 450$',
        '$5n + 10d = 60$ and $n + d = 4.50$',
        '$n + d = 60$ and $5n + 10d = 450$',
      ],
      answer: 'D',
      explanation: 'One equation counts coins: $n + d = 60$. The other counts value in cents: $5n + 10d = 450$.',
    },
    {
      skill: SKILL,
      prompt: 'How many solutions does the system $y = 2x + 3$ and $4x - 2y = 10$ have?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Zero',
        'Infinitely many',
      ],
      answer: 'C',
      explanation: 'The second equation becomes $y = 2x - 5$. The slopes are equal and the intercepts differ, so the lines are parallel and never meet.',
    },
    {
      skill: SKILL,
      prompt: 'How many solutions does the system $3x - y = 4$ and $6x - 2y = 8$ have?',
      choices: [
        'Zero',
        'Exactly one',
        'Infinitely many',
        'Exactly two',
      ],
      answer: 'C',
      explanation: 'The second equation is exactly 2 times the first, so both describe the same line.',
    },
    {
      skill: SKILL,
      prompt: 'In the system $2x + 5y = 9$ and $6x + ky = 4$, $k$ is a constant. If the system has no solution, what is the value of $k$?',
      choices: [
        '$15$',
        '$5$',
        '$-15$',
        md`$\frac{20}{9}$`,
      ],
      answer: 'A',
      explanation: md`The $x$-coefficient is multiplied by 3, so the $y$-coefficient must be as well: $k = 15$. Since $9 \cdot 3 \ne 4$, the lines are parallel and not the same.`,
    },
    {
      skill: SKILL,
      prompt: 'In the system $ax + 4y = 14$ and $5x + 2y = 7$, $a$ is a constant. If the system has infinitely many solutions, what is the value of $a$?',
      choices: [
        '$5$',
        md`$\frac{5}{2}$`,
        '$10$',
        '$20$',
      ],
      answer: 'C',
      explanation: md`The first equation must be a multiple of the second. Since $2y$ becomes $4y$ and 7 becomes 14, the multiplier is 2, and $a = 2 \cdot 5 = 10$.`,
    },
    {
      skill: SKILL,
      prompt: 'In the $xy$-plane, the lines $y = -x + 7$ and $y = 3x - 5$ intersect at $(p, q)$. What is the value of $q$?',
      choices: [
        '$3$',
        '$4$',
        '$7$',
        '$12$',
      ],
      answer: 'B',
      explanation: 'Set the expressions equal: $-x + 7 = 3x - 5$, so $4x = 12$ and $x = 3$. Then $q = -3 + 7 = 4$. The choice 3 is $p$.',
    },
    {
      skill: SKILL,
      prompt: md`Three notebooks and two pens cost \$13. One notebook and four pens cost \$11. What is the cost of one pen?`,
      choices: [
        md`\$3`,
        md`\$1.50`,
        md`\$2`,
        md`\$5`,
      ],
      answer: 'C',
      explanation: 'Let $n$ and $p$ be the prices. Multiply $n + 4p = 11$ by 3 to get $3n + 12p = 33$. Subtract $3n + 2p = 13$: $10p = 20$, so $p = 2$.',
    },
    {
      skill: SKILL,
      prompt: md`If $\frac{1}{2}x + y = 8$ and $x - y = 1$, what is the value of $x$?`,
      choices: [
        '$6$',
        '$5$',
        '$9$',
        '$14$',
      ],
      answer: 'A',
      explanation: md`Add the equations to get $\frac{3}{2}x = 9$, so $x = 6$.`,
    },
    {
      skill: SKILL,
      prompt: "A boat travels 24 miles downstream in 2 hours. The same trip upstream takes 3 hours. The boat's speed in still water and the speed of the current are constant. What is the speed of the current, in miles per hour?",
      choices: [
        '$4$',
        '$10$',
        '$2$',
        '$12$',
      ],
      answer: 'C',
      explanation: "Downstream speed is $b + c = 12$, and upstream speed is $b - c = 8$. Subtract to get $2c = 4$, so $c = 2$. The choice 10 is the boat's speed in still water.",
    },
    {
      skill: SKILL,
      prompt: 'If $7x - 3y = 25$ and $4x - 6y = 10$, what is the value of $3x + 3y$?',
      choices: [
        '$35$',
        '$11$',
        '$5$',
        '$15$',
      ],
      answer: 'D',
      explanation: 'Subtract the second equation from the first: $(7x - 4x) + (-3y + 6y) = 25 - 10$, so $3x + 3y = 15$.',
    },
    {
      skill: SKILL,
      prompt: 'For which value of the constant $b$ does the system $y = 4x + b$ and $y = 4x - 6$ have at least one solution?',
      choices: [
        '$-6$',
        '$6$',
        '$4$',
        '$0$',
      ],
      answer: 'A',
      explanation: 'The slopes are equal, so the lines are parallel unless they are the same line. They are the same line only when $b = -6$.',
    },
    {
      skill: SKILL,
      prompt: 'A chemist mixes a 10% salt solution with a 40% salt solution to make 60 milliliters of a 20% salt solution. How many milliliters of the 40% solution does the chemist use?',
      choices: [
        '$20$',
        '$40$',
        '$15$',
        '$30$',
      ],
      answer: 'A',
      explanation: 'Let $x$ and $y$ be the amounts of the 10% and 40% solutions. Then $x + y = 60$ and $0.1x + 0.4y = 12$. Multiply the second by 10: $x + 4y = 120$. Subtract: $3y = 60$, so $y = 20$.',
    },
    {
      skill: SKILL,
      prompt: 'The system $x + 2y = 10$ and $3x + cy = 18$, where $c$ is a constant, has the solution $(4, 3)$. What is the value of $c$?',
      choices: [
        '$6$',
        '$3$',
        md`$\frac{10}{3}$`,
        '$2$',
      ],
      answer: 'D',
      explanation: 'The point must work in the second equation: $3(4) + 3c = 18$, so $3c = 6$ and $c = 2$.',
    },
  ],
};
