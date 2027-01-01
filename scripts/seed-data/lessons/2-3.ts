import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Nonlinear equations in one variable and systems of equations in two variables';

export const lesson2_3: SeedModule = {
  title: '2.3 Solving quadratic equations',
  body: md`## What you will learn

A quadratic equation has an $x^2$ in it, such as $x^2 - 5x + 6 = 0$. It can have two solutions, one or none. The SAT has several ways to ask about them, and you have several ways to solve them.

By the end of this lesson you will be able to:

- solve by square roots, factoring and the quadratic formula
- choose the fastest method
- use the discriminant to count solutions

### The idea behind factoring

If two numbers multiply to 0, at least one of them **is** 0. So if $(x - 2)(x - 3) = 0$, then $x - 2 = 0$ or $x - 3 = 0$. That gives $x = 2$ or $x = 3$.

This only works with zero. If $(x - 2)(x - 3) = 6$, you can't set each part equal to 6.

### Step by step

1. **No $x$-term?** Get $x^2$ alone and take the square root of both sides. Remember $\pm$.
2. **Otherwise, move everything to one side** so that the other side is 0.
3. **Divide out a common number** if there is one.
4. **Try to factor** for about 15 seconds.
5. **If it doesn't factor, use the quadratic formula.**

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Here $a$, $b$ and $c$ come from $ax^2 + bx + c = 0$, signs included.

### Worked example 1: square roots

Solve $3x^2 - 7 = 41$.

1. Add 7: $3x^2 = 48$.
2. Divide by 3: $x^2 = 16$.
3. Take the root: $x = 4$ **or** $x = -4$.

It also works with a block: $(x - 5)^2 = 49$ means $x - 5 = 7$ or $x - 5 = -7$, so $x = 12$ or $x = -2$.

### Worked example 2: factoring

Solve $2x^2 = 10x + 28$.

1. Move everything left: $2x^2 - 10x - 28 = 0$.
2. Divide by 2: $x^2 - 5x - 14 = 0$.
3. Factor: $(x - 7)(x + 2) = 0$.
4. So $x = 7$ or $x = -2$.

The signs switch: the factor $(x + 2)$ gives $-2$.

### Worked example 3: the formula

Solve $x^2 + 6x + 2 = 0$.

1. $a = 1$, $b = 6$, $c = 2$.
2. Under the root: $6^2 - 4(1)(2) = 28$.
3. Simplify the root: $\sqrt{28} = 2\sqrt{7}$.
4. $x = \dfrac{-6 \pm 2\sqrt{7}}{2} = -3 \pm \sqrt{7}$.

In step 4, divide **both** parts of the top by 2.

### The discriminant: counting solutions

The part under the root, $b^2 - 4ac$, tells you how many real solutions there are.

- **Positive:** two real solutions
- **Zero:** exactly one real solution
- **Negative:** no real solutions

### Worked example 4: using the discriminant

*For what value of $c$ does $x^2 - 8x + c = 0$ have exactly one real solution?*

Set $b^2 - 4ac = 0$: $64 - 4c = 0$, so $c = 16$.

You can check it: $x^2 - 8x + 16 = (x - 4)^2$, which is zero only when $x = 4$.

### Sum and product of the solutions

For $ax^2 + bx + c = 0$:

- the solutions **add** to $-\dfrac{b}{a}$
- the solutions **multiply** to $\dfrac{c}{a}$

So for $2x^2 - 14x + 9 = 0$, the sum of the solutions is $\frac{14}{2} = 7$. No solving needed.

### Worked example 5: a harder question

*A garden is 4 meters longer than it is wide. Its area is 96 square meters. What is its width?*

1. Let the width be $w$. The length is $w + 4$.
2. Area: $w(w + 4) = 96$.
3. Rearrange: $w^2 + 4w - 96 = 0$.
4. Factor: $(w + 12)(w - 8) = 0$, so $w = -12$ or $w = 8$.
5. A width can't be negative, so the width is 8 meters.

### Common traps

- **Forgetting the negative root** of $x^2 = 16$.
- **Dividing both sides by $x$.** In $x^2 = 5x$ you would lose the solution $x = 0$. Move everything to one side and factor instead.
- **Wrong signs in the formula.** If $b = -6$, then $-b = 6$.
- **Not checking which solution the question wants:** positive, greater, or both.

### Try it yourself

1. Solve $x^2 + 2x - 15 = 0$.
2. Solve $x^2 = 9x$.
3. How many real solutions does $x^2 + 3x + 5 = 0$ have?

**Answers**

1. $(x + 5)(x - 3) = 0$, so $x = -5$ or $x = 3$.
2. $x^2 - 9x = 0$, so $x(x - 9) = 0$ and $x = 0$ or $x = 9$.
3. $9 - 20 = -11$ is negative, so there are none.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What are the solutions to $x^2 = 64$?',
      choices: [
        '$8$ only',
        '$32$ only',
        '$-32$ and $32$',
        '$-8$ and $8$',
      ],
      answer: 'D',
      explanation: 'Both $8^2$ and $(-8)^2$ equal 64, so there are two solutions.',
    },
    {
      skill: SKILL,
      prompt: 'What are the solutions to $(x - 6)(x + 2) = 0$?',
      choices: [
        '$-6$ and $2$',
        '$6$ and $2$',
        '$6$ and $-2$',
        '$-6$ and $-2$',
      ],
      answer: 'C',
      explanation: 'Set each factor equal to zero: $x - 6 = 0$ gives 6, and $x + 2 = 0$ gives $-2$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the positive solution to $x^2 + 3x - 40 = 0$?',
      choices: [
        '$5$',
        '$8$',
        '$10$',
        '$40$',
      ],
      answer: 'A',
      explanation: 'Factor: $(x + 8)(x - 5) = 0$. The solutions are $-8$ and 5, and only 5 is positive.',
    },
    {
      skill: SKILL,
      prompt: 'What are the solutions to $x^2 = 7x$?',
      choices: [
        '$7$ only',
        '$0$ and $7$',
        '$-7$ and $7$',
        '$0$ and $-7$',
      ],
      answer: 'B',
      explanation: 'Rewrite as $x^2 - 7x = 0$ and factor: $x(x - 7) = 0$. Dividing by $x$ would lose the solution 0.',
    },
    {
      skill: SKILL,
      prompt: 'If $(x + 3)^2 = 25$, what is the sum of the two possible values of $x$?',
      choices: [
        '$-6$',
        '$10$',
        '$2$',
        '$-8$',
      ],
      answer: 'A',
      explanation: '$x + 3 = 5$ gives $x = 2$, and $x + 3 = -5$ gives $x = -8$. The sum is $2 + (-8) = -6$.',
    },
    {
      skill: SKILL,
      prompt: 'What are the solutions to $x^2 - 4x - 3 = 0$?',
      choices: [
        md`$4 \pm \sqrt{28}$`,
        md`$-2 \pm \sqrt{7}$`,
        md`$2 \pm \sqrt{28}$`,
        md`$2 \pm \sqrt{7}$`,
      ],
      answer: 'D',
      explanation: md`The formula gives $\frac{4 \pm \sqrt{16 + 12}}{2} = \frac{4 \pm 2\sqrt{7}}{2} = 2 \pm \sqrt{7}$.`,
    },
    {
      skill: SKILL,
      prompt: 'How many distinct real solutions does $x^2 - 6x + 9 = 0$ have?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Zero',
        'Infinitely many',
      ],
      answer: 'A',
      explanation: 'The discriminant is $36 - 36 = 0$. The equation is $(x - 3)^2 = 0$, so only $x = 3$ works.',
    },
    {
      skill: SKILL,
      prompt: 'How many distinct real solutions does $2x^2 + 5x + 4 = 0$ have?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Zero',
        'Infinitely many',
      ],
      answer: 'C',
      explanation: 'The discriminant is $25 - 4(2)(4) = -7$. It is negative, so there are no real solutions.',
    },
    {
      skill: SKILL,
      prompt: 'What is the sum of the solutions to $3x^2 - 24x + 11 = 0$?',
      choices: [
        '$-8$',
        '$24$',
        md`$\frac{11}{3}$`,
        '$8$',
      ],
      answer: 'D',
      explanation: md`The sum is $-\frac{b}{a} = \frac{24}{3} = 8$. The choice $\frac{11}{3}$ is the product.`,
    },
    {
      skill: SKILL,
      prompt: 'In the equation $x^2 + 10x + c = 0$, $c$ is a constant. If the equation has exactly one real solution, what is the value of $c$?',
      choices: [
        '$10$',
        '$25$',
        '$100$',
        '$5$',
      ],
      answer: 'B',
      explanation: 'Set the discriminant to zero: $100 - 4c = 0$, so $c = 25$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the product of the solutions to $2x^2 + 9x - 18 = 0$?',
      choices: [
        '$-9$',
        '$9$',
        '$-18$',
        '$-4.5$',
      ],
      answer: 'A',
      explanation: md`The product is $\frac{c}{a} = \frac{-18}{2} = -9$. The choice $-4.5$ is the sum.`,
    },
    {
      skill: SKILL,
      prompt: 'If $4x^2 - 9 = 0$ and $x > 0$, what is the value of $x$?',
      choices: [
        md`$\frac{9}{4}$`,
        md`$\frac{2}{3}$`,
        '$3$',
        md`$\frac{3}{2}$`,
      ],
      answer: 'D',
      explanation: md`$4x^2 = 9$, so $x^2 = \frac{9}{4}$ and $x = \frac{3}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the greater solution to $3x^2 + 5x - 2 = 0$?',
      choices: [
        '$2$',
        '$-2$',
        md`$\frac{1}{3}$`,
        md`$\frac{2}{3}$`,
      ],
      answer: 'C',
      explanation: md`Factor: $(3x - 1)(x + 2) = 0$. The solutions are $\frac{1}{3}$ and $-2$, and $\frac{1}{3}$ is greater.`,
    },
    {
      skill: SKILL,
      prompt: "A rectangle's length is 5 inches more than its width. Its area is 84 square inches. What is its width, in inches?",
      choices: [
        '$12$',
        '$5$',
        '$7$',
        '$9$',
      ],
      answer: 'C',
      explanation: 'Solve $w(w + 5) = 84$, or $w^2 + 5w - 84 = 0$. This factors as $(w + 12)(w - 7) = 0$. A width is positive, so $w = 7$. The length is 12.',
    },
    {
      skill: SKILL,
      prompt: "A ball's height above the ground, in feet, is $h = -16t^2 + 64t$, where $t$ is the time in seconds after it is kicked. How many seconds after it is kicked does the ball hit the ground?",
      choices: [
        '$2$',
        '$16$',
        '$4$',
        '$64$',
      ],
      answer: 'C',
      explanation: 'Set $h = 0$: $-16t(t - 4) = 0$, so $t = 0$ or $t = 4$. The ball is kicked at $t = 0$ and lands at $t = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'The equation $x^2 + bx + 18 = 0$ has solutions $-3$ and $-6$, where $b$ is a constant. What is the value of $b$?',
      choices: [
        '$-9$',
        '$9$',
        '$3$',
        '$18$',
      ],
      answer: 'B',
      explanation: 'The factors are $(x + 3)(x + 6) = x^2 + 9x + 18$, so $b = 9$.',
    },
    {
      skill: SKILL,
      prompt: 'For which value of the constant $k$ does $x^2 + kx + 16 = 0$ have two distinct real solutions?',
      choices: [
        '$8$',
        '$10$',
        '$4$',
        '$0$',
      ],
      answer: 'B',
      explanation: 'The discriminant $k^2 - 64$ must be positive. For $k = 10$, it is $100 - 64 = 36$. For $k = 8$ it is 0, which gives only one solution.',
    },
    {
      skill: SKILL,
      prompt: 'If $(x - 4)(x + 1) = 14$, what is the positive value of $x$?',
      choices: [
        '$4$',
        '$18$',
        '$13$',
        '$6$',
      ],
      answer: 'D',
      explanation: "You can't use the zero rule yet. Expand: $x^2 - 3x - 4 = 14$, so $x^2 - 3x - 18 = 0$. Factor: $(x - 6)(x + 3) = 0$. The positive value is 6.",
    },
    {
      skill: SKILL,
      prompt: md`The solutions to $x^2 - 2x - 6 = 0$ can be written as $1 \pm \sqrt{n}$, where $n$ is a constant. What is the value of $n$?`,
      choices: [
        '$28$',
        '$7$',
        '$5$',
        '$6$',
      ],
      answer: 'B',
      explanation: md`The formula gives $\frac{2 \pm \sqrt{4 + 24}}{2} = \frac{2 \pm 2\sqrt{7}}{2} = 1 \pm \sqrt{7}$, so $n = 7$.`,
    },
    {
      skill: SKILL,
      prompt: 'The product of two consecutive positive even integers is 168. What is the greater integer?',
      choices: [
        '$14$',
        '$12$',
        '$16$',
        '$84$',
      ],
      answer: 'A',
      explanation: 'Solve $n(n + 2) = 168$, or $n^2 + 2n - 168 = 0$. Factor: $(n + 14)(n - 12) = 0$, so $n = 12$. The greater integer is 14.',
    },
  ],
};
