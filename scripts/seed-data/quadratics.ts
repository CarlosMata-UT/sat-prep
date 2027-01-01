import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Equivalent expressions';
const SKILL_2 = 'Nonlinear equations in one variable and systems of equations in two variables';
const SKILL_3 = 'Nonlinear functions';

export const quadraticsModule: SeedModule = {
  title: '2.8 Review: Quadratics, exponentials and functions',
  formerTitle: 'Quadratics, exponentials and functions',
  body: md`## What you will learn

Advanced Math makes up about a third of the Math section. Most of it comes down to three ideas: rewriting expressions, solving equations that are not linear, and reading curved graphs.

### 1. Rewriting expressions

**Expanding.** Multiply every term in the first set of parentheses by every term in the second.

$$
(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12
$$

**Factoring** is the same process backward. To factor $x^2 + bx + c$, find two numbers that **multiply to $c$** and **add to $b$**.

For $x^2 - 2x - 15$, the numbers are $-5$ and $3$, so it factors as $(x - 5)(x + 3)$.

Learn these patterns by heart:

- Difference of squares: $a^2 - b^2 = (a - b)(a + b)$
- Perfect square: $(a + b)^2 = a^2 + 2ab + b^2$

The most common mistake here is writing $(x + 5)^2 = x^2 + 25$. The middle term $10x$ is missing.

**Exponent rules**

- $x^a \cdot x^b = x^{a + b}$
- $\dfrac{x^a}{x^b} = x^{a - b}$
- $(x^a)^b = x^{ab}$
- $x^{-a} = \dfrac{1}{x^a}$
- $x^{\frac{a}{b}} = \sqrt[b]{x^a}$

**Fractions with variables.** To simplify, factor first, then cancel whole factors. To add, use a common denominator:

$$
\frac{1}{x} + \frac{2}{x - 1} = \frac{(x - 1) + 2x}{x(x - 1)} = \frac{3x - 1}{x(x - 1)}
$$

> **Shortcut:** two expressions are equivalent only if they match for every value of $x$. Pick a small number such as $x = 2$, find the value of the original, and test the choices. If two choices match, try another number.

### 2. Solving quadratic equations

First move everything to one side so the other side is 0. Then choose a method:

1. **Factor**, if you can see the numbers quickly.
2. **Quadratic formula**, which always works:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

**Worked example.** Solve $x^2 + 4x = 21$.

1. Rewrite it: $x^2 + 4x - 21 = 0$.
2. Factor it: $(x + 7)(x - 3) = 0$.
3. Set each factor to zero: $x = -7$ or $x = 3$.

Notice that the signs change. The factor $(x + 7)$ gives the solution $-7$.

**How many solutions?** Look at $b^2 - 4ac$, called the **discriminant**:

- positive: two real solutions
- zero: exactly one real solution
- negative: no real solutions

**Sum and product shortcut.** For $ax^2 + bx + c = 0$, the solutions add to $-\frac{b}{a}$ and multiply to $\frac{c}{a}$.

### 3. Other equations to know

**A line and a parabola.** Set the two expressions for $y$ equal, then solve the quadratic. Read the last line of the question carefully, because it may ask for $y$ instead of $x$.

**Square roots.** Square both sides, solve, then **check every answer** in the original equation. Squaring can create false solutions.

For $\sqrt{x + 6} = x$, squaring gives $x^2 - x - 6 = 0$, so $x = 3$ or $x = -2$. Check $-2$: $\sqrt{4} = 2$, not $-2$. Only $x = 3$ works.

**Absolute value.** $|x - 4| = 9$ means $x - 4 = 9$ **or** $x - 4 = -9$, so $x = 13$ or $x = -5$.

**"In terms of" questions.** You are asked to isolate one letter. Treat the other letters like numbers and undo each operation in turn.

### 4. Three forms of a quadratic function

Each form shows something different without any extra work:

- **Standard form** $y = ax^2 + bx + c$ shows the $y$-intercept, $c$.
- **Factored form** $y = a(x - r)(x - s)$ shows the $x$-intercepts, $r$ and $s$.
- **Vertex form** $y = a(x - h)^2 + k$ shows the vertex, $(h, k)$.

If $a$ is positive, the parabola opens up and the vertex is the **minimum**. If $a$ is negative, it opens down and the vertex is the **maximum**.

From standard form, the vertex is at

$$
x = -\frac{b}{2a}
$$

**Worked example.** Find the minimum value of $f(x) = x^2 - 8x + 19$.

1. The vertex is at $x = \frac{8}{2} = 4$.
2. The minimum value is $f(4) = 16 - 32 + 19 = 3$.

"Minimum value" means the **output**, 3. The input, 4, tells you where it happens.

### 5. Function notation

$f(3)$ means "replace every $x$ with 3". Use parentheses, especially with negatives. If $f(x) = x^2 - x$, then $f(-2) = (-2)^2 - (-2) = 6$.

The statement $f(3) = 5$ is the point $(3, 5)$ on the graph.

### 6. Exponential functions

A linear function **adds** the same amount each step. An exponential function **multiplies** by the same amount each step.

$$
f(x) = a \cdot b^x
$$

- $a$ is the starting value.
- $b$ is the growth factor.
- Growth of 7% means $b = 1.07$. A loss of 7% means $b = 0.93$.

**Watch the exponent.** In $500(1.07)^{\frac{t}{4}}$, with $t$ in years, the exponent goes up by 1 every 4 years. So the amount grows 7% every **4 years**, not every year.

### Common traps

- Dropping the middle term when squaring a sum
- Giving $x = 7$ when the factor is $(x + 7)$
- Keeping a false solution to a square root equation
- Using 0.15 instead of 0.85 for a 15% decrease

### Before the quiz

1. Factor $x^2 - 7x + 10$. *(Answer: $(x - 5)(x - 2)$)*
2. Find the vertex of $y = (x + 3)^2 - 4$. *(Answer: $(-3, -4)$)*
3. Write the growth factor for a 4% increase. *(Answer: 1.04)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $(3x - 2)(x + 5)$?`,
      choices: [
        md`$3x^2 - 13x - 10$`,
        md`$3x^2 + 17x - 10$`,
        md`$3x^2 - 10$`,
        md`$3x^2 + 13x - 10$`,
      ],
      answer: 'D',
      explanation: md`Multiply each pair of terms: $3x^2 + 15x - 2x - 10 = 3x^2 + 13x - 10$. The choice $3x^2 - 10$ leaves out the middle terms.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $x^2 - 14x + 60$?`,
      choices: [
        md`$(x - 7)^2 + 60$`,
        md`$(x - 7)^2 - 11$`,
        md`$(x - 7)^2 + 11$`,
        md`$(x - 14)^2 + 60$`,
      ],
      answer: 'C',
      explanation: md`Half of $-14$ is $-7$, and $(x - 7)^2 = x^2 - 14x + 49$. Since $60 - 49 = 11$, the expression equals $(x - 7)^2 + 11$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is a factor of $4x^2 - 49y^2$?`,
      choices: [
        md`$4x - 7y$`,
        md`$2x - 49y$`,
        md`$4x - 49y$`,
        md`$2x - 7y$`,
      ],
      answer: 'D',
      explanation: md`This is a difference of squares: $(2x)^2 - (7y)^2 = (2x - 7y)(2x + 7y)$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $\dfrac{x^2 - x - 12}{x - 4}$, where $x \ne 4$?`,
      choices: [
        md`$x - 3$`,
        md`$x + 4$`,
        md`$x + 3$`,
        md`$x^2 + 3$`,
      ],
      answer: 'C',
      explanation: md`Factor the top: $x^2 - x - 12 = (x - 4)(x + 3)$. The factor $(x - 4)$ cancels, which leaves $x + 3$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $\dfrac{x^5 y^{-2}}{x^2 y^3}$, where $x$ and $y$ are positive?`,
      choices: [
        md`$\dfrac{x^7}{y^5}$`,
        md`$x^3 y$`,
        md`$\dfrac{x^3}{y}$`,
        md`$\dfrac{x^3}{y^5}$`,
      ],
      answer: 'D',
      explanation: md`Subtract the exponents: $x^{5 - 2} = x^3$ and $y^{-2 - 3} = y^{-5}$. A negative exponent moves the factor to the bottom, giving $\frac{x^3}{y^5}$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $\sqrt[4]{16a^{12}}$, where $a > 0$?`,
      choices: [
        md`$2a^3$`,
        md`$4a^3$`,
        md`$2a^8$`,
        md`$4a^8$`,
      ],
      answer: 'A',
      explanation: md`Take the fourth root of each part. The fourth root of 16 is 2, because $2^4 = 16$. The fourth root of $a^{12}$ is $a^{\frac{12}{4}} = a^3$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which expression is equivalent to $\dfrac{2}{x} + \dfrac{3}{x + 1}$, where $x > 0$?`,
      choices: [
        md`$\dfrac{5x + 2}{x(x + 1)}$`,
        md`$\dfrac{5}{2x + 1}$`,
        md`$\dfrac{5}{x(x + 1)}$`,
        md`$\dfrac{5x + 1}{x(x + 1)}$`,
      ],
      answer: 'A',
      explanation: md`Use the common denominator $x(x + 1)$: $\frac{2(x + 1) + 3x}{x(x + 1)} = \frac{5x + 2}{x(x + 1)}$. Adding the tops and the bottoms separately, as in $\frac{5}{2x + 1}$, is never allowed.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The volume $V$ of a cone with radius $r$ and height $h$ is given by $V = \frac{1}{3}\pi r^2 h$. Which equation gives $h$ in terms of $V$ and $r$?`,
      choices: [
        md`$h = \dfrac{V}{3\pi r^2}$`,
        md`$h = \dfrac{3V}{\pi r^2}$`,
        md`$h = \dfrac{\pi r^2}{3V}$`,
        md`$h = 3V - \pi r^2$`,
      ],
      answer: 'B',
      explanation: md`Multiply both sides by 3: $3V = \pi r^2 h$. Then divide by $\pi r^2$ to get $h = \frac{3V}{\pi r^2}$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`What is the positive solution to $2x^2 + 5x - 12 = 0$?`,
      choices: [
        md`$\dfrac{2}{3}$`,
        md`$3$`,
        md`$\dfrac{3}{2}$`,
        md`$4$`,
      ],
      answer: 'C',
      explanation: md`Factor: $(2x - 3)(x + 4) = 0$, so $x = \frac{3}{2}$ or $x = -4$. The positive solution is $\frac{3}{2}$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In the equation $2x^2 - 12x + c = 0$, $c$ is a constant. If the equation has exactly one real solution, what is the value of $c$?`,
      choices: [
        md`$9$`,
        md`$18$`,
        md`$12$`,
        md`$36$`,
      ],
      answer: 'B',
      explanation: md`Exactly one real solution means $b^2 - 4ac = 0$. So $144 - 8c = 0$ and $c = 18$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The graphs of $y = x^2 - 4x + 1$ and $y = 2x - 7$ intersect at two points. What is the $y$-coordinate of the intersection point with the greater $x$-coordinate?`,
      choices: [
        md`$-3$`,
        md`$1$`,
        md`$2$`,
        md`$4$`,
      ],
      answer: 'B',
      explanation: md`Set them equal: $x^2 - 6x + 8 = 0$, so $x = 2$ or $x = 4$. The greater is $x = 4$, and $y = 2(4) - 7 = 1$. The choice 4 is the $x$-coordinate, and $-3$ belongs to the other point.`,
    },
    {
      skill: SKILL_2,
      prompt: md`What are all the solutions to $\sqrt{2x + 15} = x$?`,
      choices: [
        md`$-3$ only`,
        md`$5$ only`,
        md`$-3$ and $5$`,
        'There are no real solutions.',
      ],
      answer: 'B',
      explanation: md`Squaring gives $x^2 - 2x - 15 = 0$, so $x = 5$ or $x = -3$. Check both: $\sqrt{25} = 5$ works, but $\sqrt{9} = 3$, not $-3$. Only 5 is a solution.`,
    },
    {
      skill: SKILL_2,
      prompt: md`What is the sum of the solutions to $|2x - 3| = 11$?`,
      choices: [
        md`$3$`,
        md`$4$`,
        md`$7$`,
        md`$11$`,
      ],
      answer: 'A',
      explanation: md`Either $2x - 3 = 11$, so $x = 7$, or $2x - 3 = -11$, so $x = -4$. The sum is $7 + (-4) = 3$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`What is the sum of the solutions to $3x^2 - 21x + 11 = 0$?`,
      choices: [
        md`$7$`,
        md`$-7$`,
        md`$\dfrac{11}{3}$`,
        md`$21$`,
      ],
      answer: 'A',
      explanation: md`The solutions of $ax^2 + bx + c = 0$ add to $-\frac{b}{a}$, which is $\frac{21}{3} = 7$. The choice $\frac{11}{3}$ is the product of the solutions.`,
    },
    {
      skill: SKILL_3,
      prompt: md`A car is bought for \$24,000. Its value decreases by 15% each year. Which function gives the value of the car, in dollars, $t$ years after it is bought?`,
      choices: [
        md`$V(t) = 24{,}000(0.15)^t$`,
        md`$V(t) = 24{,}000(1.15)^t$`,
        md`$V(t) = 24{,}000 - 0.15t$`,
        md`$V(t) = 24{,}000(0.85)^t$`,
      ],
      answer: 'D',
      explanation: 'Losing 15% leaves 85% of the value, so the value is multiplied by 0.85 each year. Using 0.15 would mean the car keeps only 15% of its value.',
    },
    {
      skill: SKILL_3,
      prompt: md`The function $f$ is defined by $f(x) = x^2 - 3x$. What is the value of $f(-4)$?`,
      choices: [
        md`$-28$`,
        md`$4$`,
        md`$-4$`,
        md`$28$`,
      ],
      answer: 'D',
      explanation: md`Replace $x$ with $-4$: $(-4)^2 - 3(-4) = 16 + 12 = 28$. The choice 4 comes from subtracting 12 instead of adding it.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The function $h(t) = -5t^2 + 30t + 2$ models the height, in meters, of a ball $t$ seconds after it is thrown. What is the maximum height of the ball, in meters?`,
      choices: [
        md`$2$`,
        md`$3$`,
        md`$47$`,
        md`$45$`,
      ],
      answer: 'C',
      explanation: md`The vertex is at $t = -\frac{30}{2(-5)} = 3$. The height then is $-5(9) + 30(3) + 2 = 47$. The choice 3 is the time, and 2 is the starting height.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The function $P(t) = 850(1.06)^{\frac{t}{3}}$ models the number of deer in a forest $t$ years after a count was taken. Which statement is the best interpretation of the model?`,
      choices: [
        'The number of deer increases by 6% every year.',
        'The number of deer increases by 6% every 3 years.',
        'The number of deer increases by 3% every 6 years.',
        'The number of deer increases by 18% every year.',
      ],
      answer: 'B',
      explanation: md`The growth factor 1.06 means an increase of 6%. The exponent $\frac{t}{3}$ goes up by 1 each time $t$ goes up by 3, so the increase happens every 3 years.`,
    },
    {
      skill: SKILL_3,
      prompt: md`In the $xy$-plane, the graph of a quadratic function $f$ crosses the $x$-axis at $x = -2$ and $x = 6$ and crosses the $y$-axis at $y = -24$. Which equation defines $f$?`,
      choices: [
        md`$f(x) = (x + 2)(x - 6)$`,
        md`$f(x) = 2(x - 2)(x + 6)$`,
        md`$f(x) = 2(x + 2)(x - 6)$`,
        md`$f(x) = -2(x + 2)(x - 6)$`,
      ],
      answer: 'C',
      explanation: md`The $x$-intercepts give the factors $(x + 2)$ and $(x - 6)$. At $x = 0$, $a(2)(-6) = -24$, so $a = 2$. The choice with $(x - 2)(x + 6)$ has the signs of the $x$-intercepts reversed.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The table shows some values of the function $f$.

$$
\begin{array}{|c|c|c|c|} \hline x & 0 & 1 & 2 \\ \hline f(x) & 5 & 15 & 45 \\ \hline \end{array}
$$

Which equation could define $f$?`,
      choices: [
        md`$f(x) = 5(3)^x$`,
        md`$f(x) = 3(5)^x$`,
        md`$f(x) = 10x + 5$`,
        md`$f(x) = 15(3)^x$`,
      ],
      answer: 'A',
      explanation: md`Each output is 3 times the one before, so the function is exponential with a growth factor of 3. The value at $x = 0$ is 5, so $f(x) = 5(3)^x$. The linear choice gives 25 at $x = 2$, not 45.`,
    },
  ],
};
