import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Nonlinear functions';

export const lesson2_7: SeedModule = {
  title: '2.7 Polynomials and function graphs',
  body: md`## What you will learn

This lesson ties functions together. You will read any graph or table, connect the zeros of a polynomial to its factors, and predict how a graph moves when its equation changes.

By the end of this lesson you will be able to:

- use function notation in graphs, tables and combinations
- move between zeros, factors and $x$-intercepts
- shift and reflect graphs

### One fact that answers many questions

$$
f(a) = b \quad \text{means the point } (a, b) \text{ is on the graph}
$$

So these are all the same statement:

- $f(3) = 0$
- 3 is a **zero** of $f$
- $(3, 0)$ is an **$x$-intercept** of the graph
- $(x - 3)$ is a **factor** of $f(x)$, if $f$ is a polynomial

When a question uses one of these, try saying it in another way.

### Step by step: zeros of a polynomial

1. **Factor** completely.
2. Set **each factor** equal to zero.
3. Solve each one. Those are the zeros.

### Worked example 1

*Find the zeros of $f(x) = 2x^3 - 2x^2 - 24x$.*

1. Take out the common factor: $2x(x^2 - x - 12)$.
2. Factor again: $2x(x - 4)(x + 3)$.
3. Set each factor to zero: $x = 0$, $x = 4$, $x = -3$.

Don't forget the zero that comes from the factor $x$.

### Single and repeated zeros

- At a zero from a **single** factor, such as $(x - 4)$, the graph **crosses** the $x$-axis.
- At a zero from a **squared** factor, such as $(x - 4)^2$, the graph **touches** the axis and turns back.

So $y = (x + 1)(x - 5)^2$ crosses at $-1$ and touches at 5. It has **two** distinct zeros.

### The remainder fact

If you divide a polynomial $p(x)$ by $(x - c)$, the remainder is $p(c)$. So if $p(c) = 0$, then $(x - c)$ divides evenly and is a factor.

### Worked example 2

*If $p(x) = x^3 - 4x^2 + kx + 6$ has a factor of $x - 2$, what is $k$?*

1. The factor tells you $p(2) = 0$.
2. Put in 2: $8 - 16 + 2k + 6 = 0$.
3. So $2k = 2$ and $k = 1$.

### Moving graphs

Start with $y = f(x)$.

- $y = f(x) + 3$ moves it **up** 3.
- $y = f(x) - 3$ moves it **down** 3.
- $y = f(x - 3)$ moves it **right** 3.
- $y = f(x + 3)$ moves it **left** 3.
- $y = -f(x)$ flips it over the $x$-axis.

Changes **outside** the parentheses act the way you expect. Changes **inside** act the opposite way.

### Worked example 3

*The point $(5, 2)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(x + 1) - 4$?*

1. Inside, $+1$ moves the graph left 1: 5 becomes 4.
2. Outside, $-4$ moves it down 4: 2 becomes $-2$.
3. The point is $(4, -2)$.

### Worked example 4: functions inside functions

*Use the table to find $g(f(2))$.*

$$
\begin{array}{|c|c|c|c|}
\hline
x & 1 & 2 & 3 \\
\hline
f(x) & 2 & 3 & 1 \\
\hline
g(x) & 5 & 7 & 9 \\
\hline
\end{array}
$$

Work from the **inside out**. First, $f(2) = 3$. Then $g(3) = 9$. So $g(f(2)) = 9$.

### Worked example 5: a harder question

*The graph of a cubic function $f$ crosses the $x$-axis at $-2$, $1$ and $4$, and $f(0) = 24$. Write $f(x)$.*

1. The zeros give the factors: $f(x) = a(x + 2)(x - 1)(x - 4)$.
2. Use $f(0) = 24$: $a(2)(-1)(-4) = 8a = 24$.
3. So $a = 3$ and $f(x) = 3(x + 2)(x - 1)(x - 4)$.

The zeros alone don't fix the function. You need one more point to find $a$.

### Common traps

- **Sign of a zero.** The factor $(x + 2)$ gives the zero $-2$.
- **Moving the wrong way** for $f(x - 3)$.
- **Reading $f(x) = 2$ as $x = 2$.** The first asks where the **height** is 2.
- **Counting a repeated zero twice** when the question says "distinct".

### Try it yourself

1. What are the zeros of $f(x) = (x - 6)(2x + 1)$?
2. If $f(4) = 9$, name a point on $y = f(x) + 5$.
3. How many distinct zeros does $y = x^2(x - 3)$ have?

**Answers**

1. $x = 6$ and $x = -\frac{1}{2}$.
2. The height goes up 5: $(4, 14)$.
3. Two: 0 (repeated) and 3.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'The graph of $y = f(x)$ passes through the point $(3, 8)$ in the $xy$-plane. Which statement must be true?',
      choices: [
        '$f(8) = 3$',
        '$f(3) = 8$',
        '$f(3) = 0$',
        '$f(x) = 3x + 8$',
      ],
      answer: 'B',
      explanation: 'The first coordinate is the input and the second is the output, so $f(3) = 8$.',
    },
    {
      skill: SKILL,
      prompt: 'What are the zeros of the function $f(x) = (x - 5)(x + 9)$?',
      choices: [
        '$5$ and $-9$',
        '$-5$ and $9$',
        '$5$ and $9$',
        '$-45$ only',
      ],
      answer: 'A',
      explanation: 'Set each factor to zero: $x - 5 = 0$ gives 5, and $x + 9 = 0$ gives $-9$.',
    },
    {
      skill: SKILL,
      prompt: 'The polynomial function $p$ satisfies $p(-4) = 0$. Which expression must be a factor of $p(x)$?',
      choices: [
        '$x + 4$',
        '$x - 4$',
        '$4x$',
        '$x^2 - 4$',
      ],
      answer: 'A',
      explanation: 'A zero at $-4$ gives the factor $x - (-4) = x + 4$.',
    },
    {
      skill: SKILL,
      prompt: 'How many distinct zeros does the function $f(x) = x(x - 2)(x + 7)$ have?',
      choices: [
        '$2$',
        '$3$',
        '$1$',
        '$0$',
      ],
      answer: 'B',
      explanation: 'The factors $x$, $x - 2$ and $x + 7$ give the zeros 0, 2 and $-7$.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = g(x)$ is the graph of $y = f(x)$ shifted up 6 units. Which equation defines $g$?',
      choices: [
        '$g(x) = f(x + 6)$',
        '$g(x) = f(x - 6)$',
        '$g(x) = f(x) + 6$',
        '$g(x) = 6f(x)$',
      ],
      answer: 'C',
      explanation: 'Shifting up adds 6 to every output, so the 6 is added outside the parentheses.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = f(x)$ is shifted 4 units to the left. Which equation defines the new graph?',
      choices: [
        '$y = f(x - 4)$',
        '$y = f(x) - 4$',
        '$y = f(x) + 4$',
        '$y = f(x + 4)$',
      ],
      answer: 'D',
      explanation: 'Changes inside the parentheses act the opposite way, so $x + 4$ moves the graph left 4.',
    },
    {
      skill: SKILL,
      prompt: md`The table shows some values of the functions $f$ and $g$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 1 & 2 & 3 \\
\hline
f(x) & 3 & 1 & 2 \\
\hline
g(x) & 4 & 6 & 8 \\
\hline
\end{array}
$$

What is the value of $g(f(1))$?`,
      choices: [
        '$8$',
        '$4$',
        '$3$',
        '$12$',
      ],
      answer: 'A',
      explanation: 'Work from the inside: $f(1) = 3$, and then $g(3) = 8$.',
    },
    {
      skill: SKILL,
      prompt: 'If $f(x) = x^3 - 2x$, what is the value of $f(-3)$?',
      choices: [
        '$-33$',
        '$21$',
        '$33$',
        '$-21$',
      ],
      answer: 'D',
      explanation: '$(-3)^3 - 2(-3) = -27 + 6 = -21$.',
    },
    {
      skill: SKILL,
      prompt: 'What are all the zeros of $f(x) = x^3 - 16x$?',
      choices: [
        '$-4$ and $4$',
        '$0$ and $16$',
        '$0$ and $4$',
        '$-4$, $0$ and $4$',
      ],
      answer: 'D',
      explanation: "Factor: $x(x^2 - 16) = x(x + 4)(x - 4)$. Don't lose the zero at 0.",
    },
    {
      skill: SKILL,
      prompt: 'If $f(x) = x^2 + 1$ and $g(x) = 3x$, what is the value of $f(g(2))$?',
      choices: [
        '$15$',
        '$37$',
        '$30$',
        '$11$',
      ],
      answer: 'B',
      explanation: '$g(2) = 6$, and $f(6) = 36 + 1 = 37$. The choice 15 is $g(f(2))$.',
    },
    {
      skill: SKILL,
      prompt: 'When the polynomial $p(x) = x^3 - 5x + 1$ is divided by $x - 2$, what is the remainder?',
      choices: [
        '$3$',
        '$-1$',
        '$19$',
        '$0$',
      ],
      answer: 'B',
      explanation: 'The remainder is $p(2) = 8 - 10 + 1 = -1$.',
    },
    {
      skill: SKILL,
      prompt: 'If $x - 3$ is a factor of $p(x) = x^3 - 2x^2 + kx - 12$, what is the value of the constant $k$?',
      choices: [
        '$1$',
        '$-1$',
        '$3$',
        '$11$',
      ],
      answer: 'A',
      explanation: '$p(3) = 27 - 18 + 3k - 12 = 0$, so $3k = 3$ and $k = 1$.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = (x + 3)(x - 2)^2$ is drawn in the $xy$-plane. Which statement is true?',
      choices: [
        'The graph crosses the $x$-axis at $2$ and touches it at $-3$.',
        'The graph crosses the $x$-axis at both $-3$ and $2$.',
        'The graph crosses the $x$-axis at $-3$ and touches it at $2$.',
        'The graph crosses the $x$-axis at three different points.',
      ],
      answer: 'C',
      explanation: 'The single factor $(x + 3)$ makes the graph cross at $-3$. The squared factor makes it touch at 2 and turn back.',
    },
    {
      skill: SKILL,
      prompt: 'The point $(2, 7)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(x - 5) + 1$?',
      choices: [
        '$(-3, 8)$',
        '$(7, 6)$',
        '$(7, 8)$',
        '$(3, 2)$',
      ],
      answer: 'C',
      explanation: 'The $-5$ inside moves the point right 5, to $x = 7$. The $+1$ outside moves it up 1, to $y = 8$.',
    },
    {
      skill: SKILL,
      prompt: 'A cubic function $f$ has zeros at $-1$, $2$ and $5$, and $f(0) = 20$. Which equation defines $f$?',
      choices: [
        '$f(x) = 20(x + 1)(x - 2)(x - 5)$',
        '$f(x) = 2(x - 1)(x + 2)(x + 5)$',
        '$f(x) = (x + 1)(x - 2)(x - 5) + 20$',
        '$f(x) = 2(x + 1)(x - 2)(x - 5)$',
      ],
      answer: 'D',
      explanation: 'With $f(x) = a(x + 1)(x - 2)(x - 5)$, $f(0) = a(1)(-2)(-5) = 10a = 20$, so $a = 2$.',
    },
    {
      skill: SKILL,
      prompt: md`For the function $f(x) = \dfrac{x + 4}{x - 7}$, for what value of $x$ is $f(x)$ undefined?`,
      choices: [
        '$-4$',
        '$4$',
        '$7$',
        '$-7$',
      ],
      answer: 'C',
      explanation: 'A fraction is undefined when its bottom is 0: $x - 7 = 0$, so $x = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = -f(x)$ is a reflection of the graph of $y = f(x)$. If $(4, -6)$ is on the graph of $y = f(x)$, which point is on the graph of $y = -f(x)$?',
      choices: [
        '$(-4, -6)$',
        '$(-4, 6)$',
        '$(4, 6)$',
        '$(6, 4)$',
      ],
      answer: 'C',
      explanation: 'The minus sign is outside, so only the output changes sign: $-6$ becomes 6.',
    },
    {
      skill: SKILL,
      prompt: 'If $f(x) = 2x^2 + c$ and $f(3) = 11$, what is the value of $f(-3)$?',
      choices: [
        '$-11$',
        '$11$',
        '$-7$',
        '$-25$',
      ],
      answer: 'B',
      explanation: "$(-3)^2$ and $3^2$ are both 9, so the outputs are equal. You don't need to find $c$.",
    },
    {
      skill: SKILL,
      prompt: 'The function $f$ is defined by $f(x) = |x - 4| + 3$. What is the minimum value of $f$?',
      choices: [
        '$3$',
        '$4$',
        '$7$',
        '$0$',
      ],
      answer: 'A',
      explanation: 'An absolute value is never below 0, so the smallest output is $0 + 3 = 3$, at $x = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'The function $f$ is defined by $f(x) = (x - 1)(x - 4)(x + 6)$. In the $xy$-plane, the graph of $y = f(x + 2)$ has three $x$-intercepts. What is the greatest $x$-coordinate among them?',
      choices: [
        '$6$',
        '$4$',
        '$-8$',
        '$2$',
      ],
      answer: 'D',
      explanation: 'The zeros of $f$ are 1, 4 and $-6$. The graph moves left 2, so they become $-1$, 2 and $-8$. The greatest is 2.',
    },
  ],
};
