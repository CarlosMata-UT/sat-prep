import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Nonlinear equations in one variable and systems of equations in two variables';

export const lesson2_4: SeedModule = {
  title: '2.4 Other nonlinear equations',
  body: md`## What you will learn

Some equations hide the variable inside a square root, an absolute value or the bottom of a fraction. Others pair a curve with a line. They look harder than quadratics, but each type has one key move that turns it into something you already know.

By the end of this lesson you will be able to:

- solve radical, rational and absolute value equations
- spot and reject false solutions
- solve a system with a line and a curve
- rearrange a formula for a different letter

### Square root equations

**Key move: get the root alone, then square both sides.**

### Worked example 1

Solve $\sqrt{x + 10} = x - 2$.

1. The root is already alone. Square both sides: $x + 10 = (x - 2)^2$.
2. Expand: $x + 10 = x^2 - 4x + 4$.
3. Move everything to one side: $x^2 - 5x - 6 = 0$.
4. Factor: $(x - 6)(x + 1) = 0$, so $x = 6$ or $x = -1$.
5. **Check both** in the original equation.
   - $x = 6$: $\sqrt{16} = 4$ and $6 - 2 = 4$. It works.
   - $x = -1$: $\sqrt{9} = 3$ but $-1 - 2 = -3$. It fails.

The only solution is 6. Squaring can create **extraneous** (false) solutions, because $3$ and $-3$ have the same square. Checking is part of the method, not an extra.

### Absolute value equations

**Key move: split into two equations.** $|x|$ is the distance from zero, so $|x| = 5$ means $x = 5$ or $x = -5$.

### Worked example 2

Solve $2|x - 3| + 1 = 15$.

1. Get the absolute value alone: $2|x - 3| = 14$, so $|x - 3| = 7$.
2. Split: $x - 3 = 7$ or $x - 3 = -7$.
3. So $x = 10$ or $x = -4$.

If the absolute value equals a **negative** number, as in $|x - 3| = -2$, there is no solution. A distance can't be negative.

### Rational equations

**Key move: multiply every term by the common denominator.** Then reject any answer that makes a denominator zero.

### Worked example 3

Solve $\dfrac{6}{x} + 1 = \dfrac{15}{x}$.

1. Multiply every term by $x$: $6 + x = 15$.
2. So $x = 9$.
3. 9 doesn't make a denominator zero, so it is a solution.

### A line and a curve

**Key move: both equal $y$, so set them equal to each other.**

### Worked example 4

*Where do $y = x^2 - 3x + 4$ and $y = 2x - 2$ meet?*

1. Set them equal: $x^2 - 3x + 4 = 2x - 2$.
2. Move everything left: $x^2 - 5x + 6 = 0$.
3. Factor: $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.
4. Find each $y$ from the line: $y = 2$ and $y = 4$.

The graphs meet at $(2, 2)$ and $(3, 4)$.

The discriminant of the quadratic in step 2 tells you how many meeting points there are: two if positive, one if zero, none if negative. "The line is **tangent** to the curve" means exactly one.

### Rearranging formulas

Treat every other letter as a number and undo the operations in turn.

### Worked example 5: a harder question

*The period of a pendulum is $T = 2\pi\sqrt{\dfrac{L}{g}}$. Write $L$ in terms of $T$ and $g$.*

1. Divide by $2\pi$: $\dfrac{T}{2\pi} = \sqrt{\dfrac{L}{g}}$.
2. Square both sides: $\dfrac{T^2}{4\pi^2} = \dfrac{L}{g}$.
3. Multiply by $g$: $L = \dfrac{gT^2}{4\pi^2}$.

In step 2, the whole bottom is squared, so $2\pi$ becomes $4\pi^2$.

### Common traps

- **Skipping the check** on a root equation. The false solution is almost always one of the choices.
- **Squaring before the root is alone.**
- **Squaring $x - 2$ as $x^2 - 4$.**
- **Giving the $x$-coordinate** when the question asks for $y$.

### Try it yourself

1. Solve $\sqrt{3x + 1} = 5$.
2. Solve $|2x + 1| = 9$.
3. Solve $A = \frac{1}{2}bh$ for $h$.

**Answers**

1. $3x + 1 = 25$, so $x = 8$. Check: $\sqrt{25} = 5$.
2. $2x + 1 = 9$ gives $x = 4$, and $2x + 1 = -9$ gives $x = -5$.
3. Multiply by 2 and divide by $b$: $h = \dfrac{2A}{b}$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`What is the solution to $\sqrt{x - 3} = 6$?`,
      choices: [
        '$9$',
        '$39$',
        '$33$',
        '$15$',
      ],
      answer: 'B',
      explanation: 'Square both sides to get $x - 3 = 36$, so $x = 39$.',
    },
    {
      skill: SKILL,
      prompt: 'What are all the solutions to $|x + 4| = 11$?',
      choices: [
        '$7$ only',
        '$15$ and $-7$',
        '$7$ and $-7$',
        '$7$ and $-15$',
      ],
      answer: 'D',
      explanation: '$x + 4 = 11$ gives $x = 7$. $x + 4 = -11$ gives $x = -15$.',
    },
    {
      skill: SKILL,
      prompt: md`What is the solution to $\dfrac{20}{x} = \dfrac{4}{3}$?`,
      choices: [
        '$60$',
        '$12$',
        '$15$',
        md`$\frac{20}{3}$`,
      ],
      answer: 'C',
      explanation: 'Cross-multiply to get $4x = 60$, so $x = 15$.',
    },
    {
      skill: SKILL,
      prompt: md`What are all the solutions to $\sqrt{x + 12} = x$?`,
      choices: [
        '$-3$ only',
        '$4$ only',
        '$-3$ and $4$',
        'There are no real solutions.',
      ],
      answer: 'B',
      explanation: md`Squaring gives $x^2 - x - 12 = 0$, so $x = 4$ or $x = -3$. Check $-3$: $\sqrt{9} = 3$, not $-3$. Only 4 works.`,
    },
    {
      skill: SKILL,
      prompt: 'How many solutions does $|x - 5| + 8 = 3$ have?',
      choices: [
        'Zero',
        'Exactly one',
        'Exactly two',
        'Infinitely many',
      ],
      answer: 'A',
      explanation: 'Subtract 8 to get $|x - 5| = -5$. An absolute value is never negative, so there are no solutions.',
    },
    {
      skill: SKILL,
      prompt: 'If $3|x - 2| = 24$, what is the sum of the possible values of $x$?',
      choices: [
        '$4$',
        '$10$',
        '$-6$',
        '$16$',
      ],
      answer: 'A',
      explanation: 'Divide by 3 to get $|x - 2| = 8$, so $x = 10$ or $x = -6$. The sum is 4.',
    },
    {
      skill: SKILL,
      prompt: 'The graphs of $y = x^2 + 1$ and $y = 5x - 5$ intersect in the $xy$-plane. What are the $x$-coordinates of the points of intersection?',
      choices: [
        '$-2$ and $-3$',
        '$2$ and $3$',
        '$1$ and $6$',
        '$1$ and $5$',
      ],
      answer: 'B',
      explanation: 'Set them equal: $x^2 - 5x + 6 = 0$, so $(x - 2)(x - 3) = 0$.',
    },
    {
      skill: SKILL,
      prompt: 'The formula $d = rt$ relates distance, rate and time. Which equation gives $t$ in terms of $d$ and $r$?',
      choices: [
        '$t = dr$',
        md`$t = \dfrac{d}{r}$`,
        md`$t = \dfrac{r}{d}$`,
        '$t = d - r$',
      ],
      answer: 'B',
      explanation: 'Divide both sides by $r$.',
    },
    {
      skill: SKILL,
      prompt: md`The formula $A = \pi r^2$ gives the area of a circle with radius $r$. Which equation gives $r$ in terms of $A$?`,
      choices: [
        md`$r = \dfrac{\sqrt{A}}{\pi}$`,
        md`$r = \sqrt{\dfrac{A}{\pi}}$`,
        md`$r = \dfrac{A}{2\pi}$`,
        md`$r = \dfrac{A^2}{\pi}$`,
      ],
      answer: 'B',
      explanation: md`Divide by $\pi$ to get $r^2 = \frac{A}{\pi}$. Then take the square root of the whole fraction.`,
    },
    {
      skill: SKILL,
      prompt: md`What is the solution to $\dfrac{x + 6}{x} = 4$?`,
      choices: [
        md`$\frac{6}{5}$`,
        '$-2$',
        '$24$',
        '$2$',
      ],
      answer: 'D',
      explanation: 'Multiply by $x$ to get $x + 6 = 4x$. Then $6 = 3x$, so $x = 2$.',
    },
    {
      skill: SKILL,
      prompt: md`What is the solution to $2\sqrt{x} + 5 = 19$?`,
      choices: [
        '$7$',
        '$14$',
        '$196$',
        '$49$',
      ],
      answer: 'D',
      explanation: md`Get the root alone: $2\sqrt{x} = 14$, so $\sqrt{x} = 7$. Square both sides to get $x = 49$.`,
    },
    {
      skill: SKILL,
      prompt: 'The system $y = x^2 - 2x$ and $y = 8$ has two solutions. What is the greater value of $x$?',
      choices: [
        '$2$',
        '$8$',
        '$4$',
        '$10$',
      ],
      answer: 'C',
      explanation: 'Solve $x^2 - 2x - 8 = 0$: $(x - 4)(x + 2) = 0$. The solutions are 4 and $-2$.',
    },
    {
      skill: SKILL,
      prompt: md`What is the solution to $\dfrac{3}{x - 1} = \dfrac{5}{x + 3}$?`,
      choices: [
        '$7$',
        '$2$',
        '$-7$',
        '$1$',
      ],
      answer: 'A',
      explanation: 'Cross-multiply: $3(x + 3) = 5(x - 1)$. Then $3x + 9 = 5x - 5$, so $14 = 2x$ and $x = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'How many points do the graphs of $y = x^2 + 4$ and $y = 2x$ have in common in the $xy$-plane?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Infinitely many',
        'Zero',
      ],
      answer: 'D',
      explanation: 'Set them equal: $x^2 - 2x + 4 = 0$. The discriminant is $4 - 16 = -12$, which is negative, so the graphs never meet.',
    },
    {
      skill: SKILL,
      prompt: 'The line $y = 6x + c$ meets the graph of $y = x^2$ at exactly one point, where $c$ is a constant. What is the value of $c$?',
      choices: [
        '$-9$',
        '$9$',
        '$36$',
        '$-36$',
      ],
      answer: 'A',
      explanation: 'Set them equal: $x^2 - 6x - c = 0$. For one solution, $36 + 4c = 0$, so $c = -9$.',
    },
    {
      skill: SKILL,
      prompt: md`Which equation gives $m$ in terms of $E$ and $v$ if $E = \frac{1}{2}mv^2$?`,
      choices: [
        md`$m = \dfrac{E}{2v^2}$`,
        md`$m = \dfrac{2E}{v}$`,
        md`$m = \dfrac{2E}{v^2}$`,
        md`$m = \dfrac{v^2}{2E}$`,
      ],
      answer: 'C',
      explanation: 'Multiply both sides by 2 to get $2E = mv^2$. Then divide by $v^2$.',
    },
    {
      skill: SKILL,
      prompt: md`What is the solution to $\sqrt{5x - 1} - 3 = 4$?`,
      choices: [
        md`$\frac{2}{5}$`,
        '$9.6$',
        '$10$',
        '$50$',
      ],
      answer: 'C',
      explanation: md`Add 3 first: $\sqrt{5x - 1} = 7$. Square: $5x - 1 = 49$, so $x = 10$.`,
    },
    {
      skill: SKILL,
      prompt: md`If $\dfrac{x^2 - 9}{x - 3} = 10$, what is the value of $x$?`,
      choices: [
        '$3$',
        '$13$',
        '$7$',
        '$10$',
      ],
      answer: 'C',
      explanation: md`For $x \ne 3$, the left side simplifies to $x + 3$. So $x + 3 = 10$ and $x = 7$.`,
    },
    {
      skill: SKILL,
      prompt: 'The graphs of $y = x^2 - 6x + 11$ and $y = 2x - 5$ meet at exactly one point, $(a, b)$. What is the value of $b$?',
      choices: [
        '$4$',
        '$8$',
        '$11$',
        '$3$',
      ],
      answer: 'D',
      explanation: 'Set them equal: $x^2 - 8x + 16 = 0$, or $(x - 4)^2 = 0$. So $a = 4$ and $b = 2(4) - 5 = 3$.',
    },
    {
      skill: SKILL,
      prompt: md`What are all the solutions to $x - 1 = \sqrt{x + 5}$?`,
      choices: [
        '$4$ only',
        '$-1$ only',
        '$-1$ and $4$',
        '$1$ and $4$',
      ],
      answer: 'A',
      explanation: 'Square: $x^2 - 2x + 1 = x + 5$, so $x^2 - 3x - 4 = 0$ and $x = 4$ or $x = -1$. For $x = -1$, the left side is $-2$ but the root is 2, so it fails.',
    },
  ],
};
