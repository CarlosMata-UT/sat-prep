import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Equivalent expressions';

export const lesson2_1: SeedModule = {
  title: '2.1 Expanding and factoring',
  body: md`## What you will learn

Two expressions are **equivalent** when they give the same value for every $x$. $2(x + 3)$ and $2x + 6$ look different, but they always match. Changing an expression into a more useful form is the key skill for all of Advanced Math.

By the end of this lesson you will be able to:

- add, subtract and multiply polynomials
- factor in four different ways, and know which to try first
- use factoring to find a missing constant

### Adding and subtracting

Combine only **like terms**: terms with the same letter and the same exponent. $3x^2$ and $5x^2$ make $8x^2$, but $3x^2$ and $5x$ can't be combined.

When you subtract, the minus sign reaches **every** term:

$$
(4x^2 - 3x + 1) - (x^2 - 5x + 6) = 3x^2 + 2x - 5
$$

Notice that $-3x - (-5x)$ is $+2x$.

### Multiplying

Multiply every term in the first parentheses by every term in the second.

$$
(x + 4)(2x - 3) = 2x^2 - 3x + 8x - 12 = 2x^2 + 5x - 12
$$

Three patterns save time:

- $(a + b)^2 = a^2 + 2ab + b^2$
- $(a - b)^2 = a^2 - 2ab + b^2$
- $(a + b)(a - b) = a^2 - b^2$

### Step by step: how to factor

Factoring is multiplying backward. Work down this list in order:

1. **Common factor.** Is there something every term shares? Take it out first.
2. **Two terms?** Look for a difference of squares, $a^2 - b^2$.
3. **Three terms starting with $x^2$?** Find two numbers that multiply to the last number and add to the middle one.
4. **Three terms starting with $ax^2$?** Use the grouping method below.
5. **Multiply it back** to check.

### Worked example 1: common factor first

Factor $3x^3 - 12x$.

1. Every term shares $3x$: $3x(x^2 - 4)$.
2. What is left is a difference of squares: $x^2 - 4 = (x + 2)(x - 2)$.
3. The full answer is $3x(x + 2)(x - 2)$.

Stopping after step 1 is a common mistake. Always look inside the parentheses again.

### Worked example 2: three terms

Factor $x^2 - 3x - 28$.

You need two numbers that multiply to $-28$ and add to $-3$. A negative product means one is positive and one is negative. Try pairs: 4 and $-7$ multiply to $-28$ and add to $-3$.

$$
x^2 - 3x - 28 = (x + 4)(x - 7)
$$

### Worked example 3: a number in front

Factor $6x^2 + 7x - 5$.

1. Multiply the first and last numbers: $6 \cdot (-5) = -30$.
2. Find two numbers that multiply to $-30$ and add to 7: these are 10 and $-3$.
3. Split the middle term: $6x^2 + 10x - 3x - 5$.
4. Factor in pairs: $2x(3x + 5) - 1(3x + 5)$.
5. Take out the shared part: $(3x + 5)(2x - 1)$.

### Worked example 4: a missing constant

*The expression $4x^2 + kx + 9$ is equivalent to $(2x - 3)^2$. What is $k$?*

Expand: $(2x - 3)^2 = 4x^2 - 12x + 9$. Match the $x$-terms: $k = -12$.

### Worked example 5: a harder question

*If $a^2 - b^2 = 45$ and $a - b = 5$, what is $a + b$?*

You could solve for $a$ and $b$, but factoring is faster. Since $a^2 - b^2 = (a - b)(a + b)$, you have $45 = 5(a + b)$. So $a + b = 9$.

### A safety net: test a number

If you're not sure, pick a simple value such as $x = 2$. Work out the original expression and each choice. Any choice that doesn't match is wrong. Avoid $x = 0$ and $x = 1$, because they make too many choices match.

### Common traps

- **$(x + 5)^2$ is not $x^2 + 25$.** The middle term $10x$ is missing.
- **Losing a sign** when subtracting parentheses.
- **$a^2 + b^2$ does not factor** with real numbers. Only the difference does.
- **Stopping before the expression is fully factored.**

### Try it yourself

1. Expand $(3x - 1)(x + 6)$.
2. Factor $x^2 + 11x + 24$.
3. Factor $2x^2 - 50$.

**Answers**

1. $3x^2 + 18x - x - 6 = 3x^2 + 17x - 6$.
2. 8 and 3 multiply to 24 and add to 11, so $(x + 8)(x + 3)$.
3. Take out 2 first: $2(x^2 - 25) = 2(x + 5)(x - 5)$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(5x^2 + 2x - 3) + (x^2 - 6x + 8)$?',
      choices: [
        '$6x^2 - 4x + 5$',
        '$6x^2 + 8x + 5$',
        '$5x^2 - 4x + 5$',
        '$6x^4 - 4x^2 + 5$',
      ],
      answer: 'A',
      explanation: 'Combine like terms: $5x^2 + x^2 = 6x^2$, $2x - 6x = -4x$ and $-3 + 8 = 5$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(7x^2 - 4x) - (2x^2 - 9x)$?',
      choices: [
        '$5x^2 - 13x$',
        '$9x^2 - 13x$',
        '$5x^2 + 5x$',
        '$5x^2 - 5x$',
      ],
      answer: 'C',
      explanation: 'The minus sign reaches both terms: $7x^2 - 4x - 2x^2 + 9x = 5x^2 + 5x$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(x + 6)(x - 2)$?',
      choices: [
        '$x^2 - 4x - 12$',
        '$x^2 + 8x - 12$',
        '$x^2 - 12$',
        '$x^2 + 4x - 12$',
      ],
      answer: 'D',
      explanation: 'Multiply each pair: $x^2 - 2x + 6x - 12 = x^2 + 4x - 12$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(x - 9)^2$?',
      choices: [
        '$x^2 - 81$',
        '$x^2 - 18x + 81$',
        '$x^2 + 81$',
        '$x^2 - 9x + 81$',
      ],
      answer: 'B',
      explanation: '$(a - b)^2 = a^2 - 2ab + b^2$, so the middle term is $-2(9)x = -18x$ and the last term is 81.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $x^2 - 10x + 21$?',
      choices: [
        '$(x - 3)(x - 7)$',
        '$(x + 3)(x + 7)$',
        '$(x - 1)(x - 21)$',
        '$(x + 3)(x - 7)$',
      ],
      answer: 'A',
      explanation: 'You need two numbers that multiply to 21 and add to $-10$: $-3$ and $-7$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $8x^3 - 20x^2$?',
      choices: [
        '$4x(2x - 5)$',
        '$4x^2(2x - 20)$',
        '$4x^2(2x - 5)$',
        '$8x^2(x - 20)$',
      ],
      answer: 'C',
      explanation: 'The greatest common factor is $4x^2$. Dividing each term by it leaves $2x$ and $-5$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $25x^2 - 36$?',
      choices: [
        '$(5x + 6)(5x - 6)$',
        '$(5x - 6)^2$',
        '$(25x + 6)(x - 6)$',
        '$(5x - 18)(5x + 2)$',
      ],
      answer: 'A',
      explanation: 'This is a difference of squares, because $25x^2 = (5x)^2$ and $36 = 6^2$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is a factor of $2x^2 + 9x - 5$?',
      choices: [
        '$x - 5$',
        '$2x + 1$',
        '$x + 5$',
        '$2x - 5$',
      ],
      answer: 'C',
      explanation: '$2x^2 + 9x - 5 = (2x - 1)(x + 5)$. Check: $2x^2 + 10x - x - 5 = 2x^2 + 9x - 5$.',
    },
    {
      skill: SKILL,
      prompt: 'The expression $9x^2 + bx + 16$ is equivalent to $(3x + 4)^2$, where $b$ is a constant. What is the value of $b$?',
      choices: [
        '$12$',
        '$7$',
        '$48$',
        '$24$',
      ],
      answer: 'D',
      explanation: '$(3x + 4)^2 = 9x^2 + 2(3x)(4) + 16 = 9x^2 + 24x + 16$, so $b = 24$.',
    },
    {
      skill: SKILL,
      prompt: 'If $x^2 - y^2 = 56$ and $x + y = 14$, what is the value of $x - y$?',
      choices: [
        '$4$',
        '$42$',
        '$9$',
        '$784$',
      ],
      answer: 'A',
      explanation: '$x^2 - y^2 = (x + y)(x - y)$, so $56 = 14(x - y)$ and $x - y = 4$. The choice 9 is the value of $x$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $3x(x - 4) - 2(x^2 - 5x)$?',
      choices: [
        '$x^2 - 22x$',
        '$x^2 + 2x$',
        '$5x^2 - 22x$',
        '$x^2 - 2x$',
      ],
      answer: 'D',
      explanation: 'Distribute: $3x^2 - 12x - 2x^2 + 10x = x^2 - 2x$. Note that $-2$ times $-5x$ is $+10x$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $(x + 2)(x^2 - 3x + 1)$?',
      choices: [
        '$x^3 - x^2 + 7x + 2$',
        '$x^3 + 5x^2 - 5x + 2$',
        '$x^3 - 6x + 2$',
        '$x^3 - x^2 - 5x + 2$',
      ],
      answer: 'D',
      explanation: 'Multiply each term: $x^3 - 3x^2 + x + 2x^2 - 6x + 2 = x^3 - x^2 - 5x + 2$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is the complete factored form of $5x^3 - 45x$?',
      choices: [
        '$5x(x^2 - 9x)$',
        '$5x(x + 3)(x - 3)$',
        '$5x(x - 9)(x + 1)$',
        '$5(x^3 - 3)(x + 3)$',
      ],
      answer: 'B',
      explanation: 'Take out $5x$ to get $5x(x^2 - 9)$. Then $x^2 - 9$ is a difference of squares: $(x + 3)(x - 3)$.',
    },
    {
      skill: SKILL,
      prompt: 'The expression $x^2 + kx - 24$ has a factor of $x - 3$, where $k$ is a constant. What is the value of $k$?',
      choices: [
        '$-5$',
        '$5$',
        '$8$',
        '$-8$',
      ],
      answer: 'B',
      explanation: 'The last terms must multiply to $-24$, so the other factor is $x + 8$. Then $(x - 3)(x + 8) = x^2 + 5x - 24$, and $k = 5$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $6x^2 - 11x - 10$?',
      choices: [
        '$(2x + 5)(3x - 2)$',
        '$(2x - 5)(3x + 2)$',
        '$(6x - 5)(x + 2)$',
        '$(6x + 2)(x - 5)$',
      ],
      answer: 'B',
      explanation: '$(2x - 5)(3x + 2) = 6x^2 + 4x - 15x - 10 = 6x^2 - 11x - 10$.',
    },
    {
      skill: SKILL,
      prompt: 'If $(x + a)(x + 4) = x^2 + 11x + 28$ for all values of $x$, what is the value of the constant $a$?',
      choices: [
        '$4$',
        '$24$',
        '$7$',
        '$11$',
      ],
      answer: 'C',
      explanation: 'The last terms multiply to 28, so $4a = 28$ and $a = 7$. Check: $7 + 4 = 11$.',
    },
    {
      skill: SKILL,
      prompt: 'If $a + b = 9$ and $ab = 14$, what is the value of $a^2 + b^2$?',
      choices: [
        '$81$',
        '$67$',
        '$25$',
        '$53$',
      ],
      answer: 'D',
      explanation: '$(a + b)^2 = a^2 + 2ab + b^2$, so $81 = a^2 + b^2 + 28$. Then $a^2 + b^2 = 53$.',
    },
    {
      skill: SKILL,
      prompt: 'Which expression is equivalent to $x^4 - 16$?',
      choices: [
        '$(x^2 + 4)(x + 2)(x - 2)$',
        '$(x + 2)^2(x - 2)^2$',
        '$(x^2 - 4)^2$',
        '$(x^2 - 8)(x^2 + 2)$',
      ],
      answer: 'A',
      explanation: '$x^4 - 16 = (x^2 + 4)(x^2 - 4)$. The second factor is a difference of squares, but $x^2 + 4$ does not factor.',
    },
    {
      skill: SKILL,
      prompt: 'A rectangle has an area of $x^2 + 13x + 40$ square feet and a width of $x + 5$ feet. Which expression gives the length, in feet?',
      choices: [
        '$x + 35$',
        '$x + 8$',
        '$x + 13$',
        '$x^2 + 8$',
      ],
      answer: 'B',
      explanation: 'Factor the area: $x^2 + 13x + 40 = (x + 5)(x + 8)$. Dividing by the width leaves $x + 8$.',
    },
    {
      skill: SKILL,
      prompt: 'The expression $(2x + p)(x - 3)$ is equivalent to $2x^2 + qx - 12$, where $p$ and $q$ are constants. What is the value of $q$?',
      choices: [
        '$4$',
        '$-10$',
        '$-2$',
        '$10$',
      ],
      answer: 'C',
      explanation: 'The last terms give $-3p = -12$, so $p = 4$. The $x$-terms are $-6x + 4x = -2x$, so $q = -2$. The choice 4 is $p$.',
    },
  ],
};
