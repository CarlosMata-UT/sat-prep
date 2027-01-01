import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Equivalent expressions';

export const lesson2_2: SeedModule = {
  title: '2.2 Exponents, radicals and fractions',
  body: md`## What you will learn

This lesson covers the other ways the SAT rewrites expressions: exponent rules, roots, and fractions with variables in them. Each has a small set of rules. Once you know them, these questions are quick points.

By the end of this lesson you will be able to:

- use every exponent rule, including zero and negative exponents
- switch between roots and fraction exponents
- simplify, add and subtract algebraic fractions

### The exponent rules

An exponent counts how many times you multiply. $x^3 \cdot x^2$ is $(x \cdot x \cdot x)(x \cdot x)$, which is five $x$'s, or $x^5$. Every rule below comes from counting like that.

- **Multiply, same base:** add exponents. $x^a \cdot x^b = x^{a + b}$
- **Divide, same base:** subtract exponents. $\dfrac{x^a}{x^b} = x^{a - b}$
- **Power of a power:** multiply exponents. $(x^a)^b = x^{ab}$
- **Power of a product:** share the exponent. $(xy)^a = x^a y^a$
- **Zero exponent:** $x^0 = 1$
- **Negative exponent:** move it to the other side of the fraction. $x^{-a} = \dfrac{1}{x^a}$

### Roots are fraction exponents

$$
x^{\frac{a}{b}} = \sqrt[b]{x^a}
$$

The **top** number is the power and the **bottom** number is the root. So $x^{\frac{1}{2}} = \sqrt{x}$ and $x^{\frac{2}{3}} = \sqrt[3]{x^2}$. In this lesson, assume every variable is positive.

### Worked example 1: several rules at once

Simplify $\dfrac{(2x^3)^2 \cdot x}{x^4}$.

1. Square everything inside: $(2x^3)^2 = 4x^6$. The 2 is squared as well.
2. Multiply by $x$, which is $x^1$: $4x^7$.
3. Divide by $x^4$: $4x^3$.

### Worked example 2: roots

Write $\sqrt{x^5} \cdot \sqrt[4]{x^2}$ as a single power of $x$.

1. Change each root: $x^{\frac{5}{2}} \cdot x^{\frac{2}{4}}$.
2. Simplify: $x^{\frac{5}{2}} \cdot x^{\frac{1}{2}}$.
3. Add the exponents: $x^{\frac{6}{2}} = x^3$.

Changing roots into fraction exponents first makes almost every radical question easy.

**Simplifying a square root of a number:** take out the largest perfect square. $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.

### Step by step: algebraic fractions

**To simplify:**

1. Factor the top and the bottom completely.
2. Cancel **factors** that appear in both.

**To add or subtract:**

1. Find a common denominator.
2. Rewrite each fraction with it.
3. Combine the tops. Keep the bottom.

### Worked example 3: simplify

$$
\frac{x^2 + 2x - 15}{x^2 - 9} = \frac{(x + 5)(x - 3)}{(x + 3)(x - 3)} = \frac{x + 5}{x + 3}
$$

You can't cancel the $x$'s in $\frac{x + 5}{x + 3}$. They are added to something, so they aren't factors.

### Worked example 4: subtract

Write $\dfrac{4}{x - 2} - \dfrac{3}{x + 1}$ as one fraction.

1. The common denominator is $(x - 2)(x + 1)$.
2. Rewrite the tops: $4(x + 1) - 3(x - 2)$.
3. Simplify: $4x + 4 - 3x + 6 = x + 10$.

$$
\frac{x + 10}{(x - 2)(x + 1)}
$$

In step 3, $-3$ times $-2$ is $+6$. That sign is where most mistakes happen.

### Worked example 5: a harder question

*If $3^{2x} \cdot 9 = 3^{10}$, what is $x$?*

1. Write everything with the same base: $9 = 3^2$.
2. Add the exponents: $3^{2x + 2} = 3^{10}$.
3. The bases match, so the exponents must match: $2x + 2 = 10$.
4. So $x = 4$.

### Common traps

- **Multiplying exponents when you should add.** $x^3 \cdot x^4 = x^7$, not $x^{12}$.
- **Forgetting the number in front.** $(3x^2)^2 = 9x^4$, not $3x^4$.
- **Thinking $x^{-2}$ is negative.** It is $\frac{1}{x^2}$, which is positive.
- **Splitting a root over addition.** $\sqrt{x^2 + 9}$ is not $x + 3$.
- **Adding denominators.** $\frac{1}{x} + \frac{1}{y}$ is not $\frac{2}{x + y}$.

### Try it yourself

1. Simplify $x^8 \cdot x^{-3}$.
2. Write $\sqrt[3]{x^{12}}$ without a root.
3. Simplify $\dfrac{x^2 - 16}{x + 4}$.

**Answers**

1. $x^{8 - 3} = x^5$.
2. $x^{\frac{12}{3}} = x^4$.
3. The top is $(x + 4)(x - 4)$, so the answer is $x - 4$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $x^4 \cdot x^5$?`,
      choices: [
        '$x^9$',
        '$x^{20}$',
        '$2x^9$',
        '$x$',
      ],
      answer: 'A',
      explanation: 'Multiplying powers with the same base adds the exponents: $4 + 5 = 9$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(3x^4)^2$?',
      choices: [
        '$9x^8$',
        '$3x^8$',
        '$9x^6$',
        '$6x^8$',
      ],
      answer: 'A',
      explanation: 'Square the 3 to get 9, and multiply the exponents to get $x^8$.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{18x^7}{6x^2}$, where $x \ne 0$?`,
      choices: [
        '$3x^9$',
        '$12x^5$',
        '$3x^5$',
        '$3x^{3.5}$',
      ],
      answer: 'C',
      explanation: 'Divide the numbers to get 3. Subtract the exponents to get $7 - 2 = 5$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $x^{-3}$, where $x > 0$?',
      choices: [
        md`$\dfrac{1}{x^3}$`,
        '$-x^3$',
        '$-3x$',
        md`$\dfrac{1}{3x}$`,
      ],
      answer: 'A',
      explanation: 'A negative exponent moves the power to the bottom of a fraction. It does not make the value negative.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\sqrt[3]{x^2}$, where $x > 0$?`,
      choices: [
        md`$x^{\frac{2}{3}}$`,
        md`$x^{\frac{3}{2}}$`,
        '$x^6$',
        '$x^{-1}$',
      ],
      answer: 'A',
      explanation: md`The power goes on top of the fraction and the root goes on the bottom: $x^{\frac{2}{3}}$.`,
    },
    {
      skill: SKILL,
      prompt: md`What is the value of $16^{\frac{3}{4}}$?`,
      choices: [
        '$12$',
        '$64$',
        '$8$',
        '$4$',
      ],
      answer: 'C',
      explanation: md`Take the fourth root first: $\sqrt[4]{16} = 2$. Then $2^3 = 8$.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\sqrt{49a^6}$, where $a > 0$?`,
      choices: [
        '$7a^4$',
        '$7a^3$',
        '$49a^3$',
        '$24.5a^3$',
      ],
      answer: 'B',
      explanation: md`Take the square root of each part: $\sqrt{49} = 7$ and $\sqrt{a^6} = a^3$.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\sqrt{50}$?`,
      choices: [
        md`$2\sqrt{5}$`,
        md`$25\sqrt{2}$`,
        md`$5\sqrt{2}$`,
        md`$10\sqrt{5}$`,
      ],
      answer: 'C',
      explanation: md`$50 = 25 \cdot 2$, and $\sqrt{25} = 5$, so $\sqrt{50} = 5\sqrt{2}$.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{a^5 b^2}{a^2 b^6}$, where $a$ and $b$ are positive?`,
      choices: [
        '$a^3 b^4$',
        md`$\dfrac{a^7}{b^8}$`,
        md`$\dfrac{b^4}{a^3}$`,
        md`$\dfrac{a^3}{b^4}$`,
      ],
      answer: 'D',
      explanation: 'Subtract the exponents for each letter: $a^{5 - 2} = a^3$ and $b^{2 - 6} = b^{-4}$. The negative exponent puts $b^4$ on the bottom.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{x^2 - 25}{x - 5}$, where $x \ne 5$?`,
      choices: [
        '$x - 5$',
        '$x + 5$',
        '$x^2 + 5$',
        '$x - 20$',
      ],
      answer: 'B',
      explanation: 'The top factors as $(x + 5)(x - 5)$. The factor $x - 5$ cancels, which leaves $x + 5$.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{x^2 + 7x + 12}{x^2 - 9}$, where $x > 3$?`,
      choices: [
        md`$\dfrac{x + 4}{x + 3}$`,
        md`$\dfrac{7x + 12}{-9}$`,
        md`$\dfrac{x - 4}{x - 3}$`,
        md`$\dfrac{x + 4}{x - 3}$`,
      ],
      answer: 'D',
      explanation: md`Factor both parts: $\frac{(x + 3)(x + 4)}{(x + 3)(x - 3)}$. The factor $x + 3$ cancels.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{3}{x} + \dfrac{5}{2x}$, where $x > 0$?`,
      choices: [
        md`$\dfrac{8}{3x}$`,
        md`$\dfrac{8}{2x}$`,
        md`$\dfrac{11}{2x}$`,
        md`$\dfrac{15}{2x^2}$`,
      ],
      answer: 'C',
      explanation: md`The common denominator is $2x$: $\frac{6}{2x} + \frac{5}{2x} = \frac{11}{2x}$.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{5}{x + 1} - \dfrac{2}{x - 3}$, where $x > 3$?`,
      choices: [
        md`$\dfrac{3x - 13}{(x + 1)(x - 3)}$`,
        md`$\dfrac{3x - 17}{(x + 1)(x - 3)}$`,
        md`$\dfrac{3}{(x + 1)(x - 3)}$`,
        md`$\dfrac{3x - 1}{(x + 1)(x - 3)}$`,
      ],
      answer: 'B',
      explanation: 'The top becomes $5(x - 3) - 2(x + 1) = 5x - 15 - 2x - 2 = 3x - 17$.',
    },
    {
      skill: SKILL,
      prompt: md`If $2^x \cdot 2^5 = 2^{12}$, what is the value of $x$?`,
      choices: [
        '$17$',
        '$7$',
        '$2.4$',
        '$60$',
      ],
      answer: 'B',
      explanation: 'The exponents add, so $x + 5 = 12$ and $x = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'If $4^n = 2^{10}$, what is the value of $n$?',
      choices: [
        '$8$',
        '$10$',
        '$5$',
        '$20$',
      ],
      answer: 'C',
      explanation: 'Write 4 as $2^2$: $2^{2n} = 2^{10}$, so $2n = 10$ and $n = 5$.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\left(x^{\frac{1}{2}} \cdot x^{\frac{3}{2}}\right)^3$, where $x > 0$?`,
      choices: [
        '$x^5$',
        md`$x^{\frac{9}{4}}$`,
        md`$x^{\frac{3}{4}}$`,
        '$x^6$',
      ],
      answer: 'D',
      explanation: md`Inside the parentheses, add the exponents: $\frac{1}{2} + \frac{3}{2} = 2$. Then multiply by 3: $x^6$.`,
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{6x^2 + 9x}{3x}$, where $x \ne 0$?`,
      choices: [
        '$2x + 3$',
        '$2x + 9x$',
        '$6x + 3$',
        '$2x^2 + 3$',
      ],
      answer: 'A',
      explanation: md`Divide **every** term on top by $3x$: $\frac{6x^2}{3x} = 2x$ and $\frac{9x}{3x} = 3$.`,
    },
    {
      skill: SKILL,
      prompt: md`If $\dfrac{x^a}{x^4} = x^6$ for all $x > 0$, what is the value of the constant $a$?`,
      choices: [
        '$2$',
        '$10$',
        '$24$',
        '$1.5$',
      ],
      answer: 'B',
      explanation: 'The exponents subtract, so $a - 4 = 6$ and $a = 10$.',
    },
    {
      skill: SKILL,
      prompt: 'If $a^2 = 7$ and $a > 0$, what is the value of $a^6$?',
      choices: [
        '$21$',
        '$49$',
        '$42$',
        '$343$',
      ],
      answer: 'D',
      explanation: '$a^6 = (a^2)^3 = 7^3 = 343$.',
    },
    {
      skill: SKILL,
      prompt: md`Which expression is equivalent to $\dfrac{1}{\frac{1}{x} + \frac{1}{4}}$, where $x > 0$?`,
      choices: [
        md`$\dfrac{x + 4}{4x}$`,
        '$x + 4$',
        md`$\dfrac{4}{x + 4}$`,
        md`$\dfrac{4x}{x + 4}$`,
      ],
      answer: 'D',
      explanation: md`First add the bottom: $\frac{1}{x} + \frac{1}{4} = \frac{4 + x}{4x}$. Dividing 1 by a fraction flips it, which gives $\frac{4x}{x + 4}$.`,
    },
  ],
};
