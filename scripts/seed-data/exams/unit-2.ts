import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  q: 'Equivalent expressions',
  n: 'Nonlinear equations in one variable and systems of equations in two variables',
  f: 'Nonlinear functions',
};

export const exam2: SeedModule = {
  title: 'Unit 2 exam: Advanced math',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- expanding, factoring, exponents and radicals
- quadratic and other nonlinear equations
- parabolas, exponential functions and polynomials

### Before you start

1. Look back at the "Common traps" part of each lesson in the unit.
2. Redo one worked example from any lesson that felt hard, without looking at the steps.
3. Get paper, a pencil and a calculator.

### While you work

- There is no timer. On the real test you would have about 32 minutes for 20 questions.
- Answer everything. A blank counts as wrong, so a guess can only help.
- Check that you answered what was asked. Solving for $x$ when the question wants $2x$ is the easiest way to lose a point.

### After you finish

Read the explanation for every question you missed. If you missed two or more on the same topic, go back to that lesson before you move on.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.q,
      prompt: 'Which expression is equivalent to $(4x^2 - 3x + 9) - (x^2 - 7x + 2)$?',
      choices: [
        '$3x^2 + 4x + 7$',
        '$3x^2 - 10x + 7$',
        '$3x^2 - 10x + 11$',
        '$5x^2 + 4x + 7$',
      ],
      answer: 'A',
      explanation: 'Subtract every term: $4x^2 - x^2 = 3x^2$, $-3x + 7x = 4x$ and $9 - 2 = 7$.',
    },
    {
      skill: SKILLS.q,
      prompt: 'Which expression is equivalent to $(2x - 7)(x + 4)$?',
      choices: [
        '$2x^2 + x - 28$',
        '$2x^2 - 28$',
        '$2x^2 - 3x - 28$',
        '$2x^2 + 15x - 28$',
      ],
      answer: 'A',
      explanation: 'Multiply: $2x^2 + 8x - 7x - 28 = 2x^2 + x - 28$.',
    },
    {
      skill: SKILLS.q,
      prompt: 'Which expression is a factor of $x^2 + 4x - 45$?',
      choices: [
        '$x + 5$',
        '$x - 9$',
        '$x - 5$',
        '$x - 15$',
      ],
      answer: 'C',
      explanation: 'Find two numbers that multiply to $-45$ and add to 4: 9 and $-5$. So the expression is $(x + 9)(x - 5)$.',
    },
    {
      skill: SKILLS.q,
      prompt: 'Which expression is equivalent to $49x^2 - 81y^2$?',
      choices: [
        '$(7x - 9y)^2$',
        '$(7x + 9y)^2$',
        '$(49x - 81y)(x + y)$',
        '$(7x - 9y)(7x + 9y)$',
      ],
      answer: 'D',
      explanation: 'This is a difference of squares: $a^2 - b^2 = (a - b)(a + b)$ with $a = 7x$ and $b = 9y$.',
    },
    {
      skill: SKILLS.q,
      prompt: md`Which expression is equivalent to $\dfrac{18x^7y^2}{6x^3y^5}$, where $x$ and $y$ are positive?`,
      choices: [
        '$3x^4y^3$',
        md`$\dfrac{3x^{10}}{y^7}$`,
        md`$\dfrac{3x^4}{y^3}$`,
        md`$\dfrac{12x^4}{y^3}$`,
      ],
      answer: 'C',
      explanation: md`Divide the numbers and subtract the exponents: $3x^{7-3}y^{2-5} = 3x^4y^{-3} = \frac{3x^4}{y^3}$.`,
    },
    {
      skill: SKILLS.q,
      prompt: md`What is the value of $27^{\frac{2}{3}}$?`,
      choices: [
        '$9$',
        '$18$',
        '$3$',
        '$81$',
      ],
      answer: 'A',
      explanation: 'The cube root of 27 is 3, and $3^2 = 9$.',
    },
    {
      skill: SKILLS.q,
      prompt: md`Which expression is equivalent to $\sqrt{72x^6}$, where $x > 0$?`,
      choices: [
        md`$36x^3\sqrt{2}$`,
        md`$6x^3\sqrt{2}$`,
        md`$6x^4\sqrt{2}$`,
        md`$8x^3\sqrt{3}$`,
      ],
      answer: 'B',
      explanation: md`$72 = 36 \cdot 2$ and $\sqrt{x^6} = x^3$, so the result is $6x^3\sqrt{2}$.`,
    },
    {
      skill: SKILLS.q,
      prompt: md`Which expression is equivalent to $\dfrac{x^2 + 2x - 24}{x - 4}$, where $x \ne 4$?`,
      choices: [
        '$x - 6$',
        '$x + 2$',
        '$x + 6$',
        '$x - 4$',
      ],
      answer: 'C',
      explanation: 'Factor the top: $(x + 6)(x - 4)$. The factor $x - 4$ cancels, leaving $x + 6$.',
    },
    {
      skill: SKILLS.q,
      prompt: md`Which expression is equivalent to $\dfrac{4}{x + 1} + \dfrac{3}{x}$, where $x > 0$?`,
      choices: [
        md`$\dfrac{7x + 3}{x(x + 1)}$`,
        md`$\dfrac{7}{2x + 1}$`,
        md`$\dfrac{7x + 1}{x(x + 1)}$`,
        md`$\dfrac{12}{x(x + 1)}$`,
      ],
      answer: 'A',
      explanation: md`Use the common denominator $x(x + 1)$: $\frac{4x + 3(x + 1)}{x(x + 1)} = \frac{7x + 3}{x(x + 1)}$.`,
    },
    {
      skill: SKILLS.q,
      prompt: 'The expression $4x^2 + bx + 49$ is equivalent to $(2x - 7)^2$, where $b$ is a constant. What is the value of $b$?',
      choices: [
        '$28$',
        '$-28$',
        '$-14$',
        '$-36$',
      ],
      answer: 'B',
      explanation: '$(2x - 7)^2 = 4x^2 - 2(2x)(7) + 49 = 4x^2 - 28x + 49$.',
    },
    {
      skill: SKILLS.q,
      prompt: 'Which expression is the complete factored form of $2x^3 - 14x^2 + 24x$?',
      choices: [
        '$2x(x - 3)(x - 4)$',
        '$2x(x + 3)(x + 4)$',
        '$2x(x - 2)(x - 6)$',
        '$x(2x - 3)(x - 8)$',
      ],
      answer: 'A',
      explanation: 'Take out $2x$: $2x(x^2 - 7x + 12)$. Then $x^2 - 7x + 12 = (x - 3)(x - 4)$.',
    },
    {
      skill: SKILLS.q,
      prompt: md`If $\left(x^{a}\right)^{3} \cdot x^2 = x^{20}$ for all $x > 0$, what is the value of the constant $a$?`,
      choices: [
        '$15$',
        md`$\frac{20}{6}$`,
        '$6$',
        '$9$',
      ],
      answer: 'C',
      explanation: 'The left side is $x^{3a + 2}$. So $3a + 2 = 20$ and $a = 6$.',
    },
    {
      skill: SKILLS.q,
      prompt: 'If $x - y = 5$ and $x^2 - y^2 = 60$, what is the value of $x + y$?',
      choices: [
        '$55$',
        '$65$',
        '$12$',
        '$8.5$',
      ],
      answer: 'C',
      explanation: '$x^2 - y^2 = (x - y)(x + y)$, so $60 = 5(x + y)$ and $x + y = 12$.',
    },
    {
      skill: SKILLS.n,
      prompt: 'What is the positive solution to $x^2 - 4x - 32 = 0$?',
      choices: [
        '$4$',
        '$16$',
        '$8$',
        '$32$',
      ],
      answer: 'C',
      explanation: 'Factor: $(x - 8)(x + 4) = 0$. The solutions are 8 and $-4$.',
    },
    {
      skill: SKILLS.n,
      prompt: 'What is the sum of the solutions to $(x - 2)(x + 9) = 0$?',
      choices: [
        '$7$',
        '$-7$',
        '$-18$',
        '$11$',
      ],
      answer: 'B',
      explanation: 'The solutions are 2 and $-9$, and their sum is $-7$. The choice $-18$ is their product.',
    },
    {
      skill: SKILLS.n,
      prompt: 'What are the solutions to $2x^2 - 8x + 3 = 0$?',
      choices: [
        md`$\dfrac{-4 \pm \sqrt{10}}{2}$`,
        md`$\dfrac{4 \pm \sqrt{22}}{2}$`,
        md`$\dfrac{4 \pm \sqrt{10}}{2}$`,
        md`$4 \pm \sqrt{10}$`,
      ],
      answer: 'C',
      explanation: md`The quadratic formula gives $\frac{8 \pm \sqrt{64 - 24}}{4} = \frac{8 \pm 2\sqrt{10}}{4} = \frac{4 \pm \sqrt{10}}{2}$.`,
    },
    {
      skill: SKILLS.n,
      prompt: 'The equation $x^2 + 10x + c = 0$ has exactly one real solution, where $c$ is a constant. What is the value of $c$?',
      choices: [
        '$100$',
        '$5$',
        '$20$',
        '$25$',
      ],
      answer: 'D',
      explanation: 'There is one solution when $b^2 - 4ac = 0$: $100 - 4c = 0$, so $c = 25$.',
    },
    {
      skill: SKILLS.n,
      prompt: 'How many distinct real solutions does $3x^2 - 2x + 5 = 0$ have?',
      choices: [
        'Exactly one',
        'Exactly two',
        'Infinitely many',
        'None',
      ],
      answer: 'D',
      explanation: 'The discriminant is $(-2)^2 - 4(3)(5) = -56$. It is negative, so there are no real solutions.',
    },
    {
      skill: SKILLS.n,
      prompt: md`What is the solution to $\sqrt{3x + 7} = 8$?`,
      choices: [
        md`$\frac{1}{3}$`,
        '$5$',
        '$57$',
        '$19$',
      ],
      answer: 'D',
      explanation: md`Square both sides: $3x + 7 = 64$. Then $3x = 57$, so $x = 19$. Check: $\sqrt{64} = 8$.`,
    },
    {
      skill: SKILLS.n,
      prompt: md`What are all the solutions to $\sqrt{x + 6} = x - 6$?`,
      choices: [
        '3 only',
        '3 and 10',
        'There are no solutions.',
        '10 only',
      ],
      answer: 'D',
      explanation: md`Square both sides: $x + 6 = x^2 - 12x + 36$, so $x^2 - 13x + 30 = 0$ and $x = 3$ or 10. Check both: $\sqrt{16} = 4$ works, but $\sqrt{9} = 3$ is not $-3$. Only 10 works.`,
    },
    {
      skill: SKILLS.n,
      prompt: 'What is the lesser of the two solutions to $|2x - 5| = 17$?',
      choices: [
        '$11$',
        '$-6$',
        '$-11$',
        '$6$',
      ],
      answer: 'B',
      explanation: 'Either $2x - 5 = 17$, which gives $x = 11$, or $2x - 5 = -17$, which gives $x = -6$.',
    },
    {
      skill: SKILLS.n,
      prompt: md`What is the solution to $\dfrac{12}{x - 1} = 3$?`,
      choices: [
        '$4$',
        '$3$',
        '$13$',
        '$5$',
      ],
      answer: 'D',
      explanation: 'Multiply both sides by $x - 1$: $12 = 3x - 3$. So $3x = 15$ and $x = 5$.',
    },
    {
      skill: SKILLS.n,
      prompt: 'The graphs of $y = x^2 - 3$ and $y = 2x$ intersect in the $xy$-plane at two points. What is the $x$-coordinate of the point that is farther to the right?',
      choices: [
        '$-1$',
        '$6$',
        '$3$',
        '$2$',
      ],
      answer: 'C',
      explanation: 'Set $x^2 - 3 = 2x$. Then $x^2 - 2x - 3 = 0$, so $(x - 3)(x + 1) = 0$. The greater solution is 3. The choice 6 is its $y$-coordinate.',
    },
    {
      skill: SKILLS.n,
      prompt: 'The formula $A = P(1 + rt)$ gives the value of an account with simple interest. Which equation gives $r$ in terms of $A$, $P$ and $t$?',
      choices: [
        md`$r = \dfrac{A - P}{Pt}$`,
        md`$r = \dfrac{A - 1}{Pt}$`,
        md`$r = \dfrac{A}{Pt} - 1$`,
        md`$r = \dfrac{A - P}{t}$`,
      ],
      answer: 'A',
      explanation: md`Expand to $A = P + Prt$. Subtract $P$ and divide by $Pt$: $r = \frac{A - P}{Pt}$.`,
    },
    {
      skill: SKILLS.n,
      prompt: 'A rectangle has an area of 84 square meters. Its length is 5 meters more than its width. What is its length, in meters?',
      choices: [
        '$7$',
        '$14$',
        '$17$',
        '$12$',
      ],
      answer: 'D',
      explanation: 'Let $w$ be the width. Solve $w(w + 5) = 84$, or $w^2 + 5w - 84 = 0$. This factors as $(w + 12)(w - 7) = 0$, so $w = 7$ and the length is 12. The choice 7 is the width.',
    },
    {
      skill: SKILLS.n,
      prompt: 'For what value of the constant $c$ does the system $y = x^2 + 2x + c$ and $y = 6x$ have exactly one solution?',
      choices: [
        '$4$',
        '$16$',
        '$2$',
        '$-4$',
      ],
      answer: 'A',
      explanation: 'Set them equal: $x^2 - 4x + c = 0$. One solution means $16 - 4c = 0$, so $c = 4$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'The function $f$ is defined by $f(x) = 2x^2 - x + 6$. What is the value of $f(-3)$?',
      choices: [
        '$21$',
        '$-9$',
        '$45$',
        '$27$',
      ],
      answer: 'D',
      explanation: '$f(-3) = 2(9) + 3 + 6 = 27$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'What is the vertex of the graph of $y = -3(x - 5)^2 + 8$ in the $xy$-plane?',
      choices: [
        '$(-5, 8)$',
        '$(5, 8)$',
        '$(5, -8)$',
        '$(-15, 8)$',
      ],
      answer: 'B',
      explanation: 'In $y = a(x - h)^2 + k$ the vertex is $(h, k)$, so here it is $(5, 8)$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'What is the minimum value of the function $f(x) = x^2 - 12x + 40$?',
      choices: [
        '$4$',
        '$6$',
        '$40$',
        '$-4$',
      ],
      answer: 'A',
      explanation: md`The vertex is at $x = \frac{12}{2} = 6$, and $f(6) = 36 - 72 + 40 = 4$. The choice 6 is where the minimum occurs, not its value.`,
    },
    {
      skill: SKILLS.f,
      prompt: "A rocket's height above the ground, in meters, is $h(t) = -5t^2 + 40t$, where $t$ is the time in seconds after launch. What is the greatest height the rocket reaches, in meters?",
      choices: [
        '$4$',
        '$80$',
        '$40$',
        '$160$',
      ],
      answer: 'B',
      explanation: 'The rocket is at ground level at $t = 0$ and $t = 8$, so the peak is halfway, at $t = 4$. Then $h(4) = -80 + 160 = 80$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'The graph of a quadratic function crosses the $x$-axis at $-2$ and 6 and crosses the $y$-axis at $-24$. Which equation defines the function?',
      choices: [
        '$f(x) = -2(x + 2)(x - 6)$',
        '$f(x) = 2(x + 2)(x - 6)$',
        '$f(x) = 2(x - 2)(x + 6)$',
        '$f(x) = (x + 2)(x - 6)$',
      ],
      answer: 'B',
      explanation: 'The zeros give the factors $(x + 2)(x - 6)$. At $x = 0$, $a(2)(-6) = -24$, so $a = 2$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'A town had 12,000 residents in 2020, and its population grows by 3% each year. Which function models the population $t$ years after 2020?',
      choices: [
        '$P(t) = 12{,}000(1.03)^t$',
        '$P(t) = 12{,}000(0.03)^t$',
        '$P(t) = 12{,}000(1.3)^t$',
        '$P(t) = 12{,}000 + 1.03t$',
      ],
      answer: 'A',
      explanation: 'Growing by 3% means multiplying by 1.03 every year.',
    },
    {
      skill: SKILLS.f,
      prompt: 'The function $V(t) = 18{,}000(0.85)^t$ models the value of a car, in dollars, $t$ years after it was bought. By what percent does the value fall each year?',
      choices: [
        md`$85\%$`,
        md`$0.85\%$`,
        md`$18\%$`,
        md`$15\%$`,
      ],
      answer: 'D',
      explanation: md`Each year the car keeps 85% of its value, so it loses $100\% - 85\% = 15\%$.`,
    },
    {
      skill: SKILLS.f,
      prompt: md`The function $f(x) = a \cdot b^x$ has $f(0) = 5$ and $f(2) = 45$, where $a$ and $b$ are positive constants. What is the value of $b$?`,
      choices: [
        '$9$',
        '$20$',
        '$3$',
        '$5$',
      ],
      answer: 'C',
      explanation: '$f(0) = a = 5$. Then $5b^2 = 45$, so $b^2 = 9$ and $b = 3$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'A sample of 640 grams of a substance loses half its mass every 5 days. How many grams remain after 20 days?',
      choices: [
        '$160$',
        '$40$',
        '$80$',
        '$32$',
      ],
      answer: 'B',
      explanation: md`In 20 days there are four 5-day periods: $640 \to 320 \to 160 \to 80 \to 40$.`,
    },
    {
      skill: SKILLS.f,
      prompt: 'The graph of $y = g(x)$ is the graph of $y = f(x)$ shifted 4 units to the right. Which equation defines $g$?',
      choices: [
        '$g(x) = f(x - 4)$',
        '$g(x) = f(x + 4)$',
        '$g(x) = f(x) + 4$',
        '$g(x) = f(x) - 4$',
      ],
      answer: 'A',
      explanation: 'A shift to the right by 4 replaces $x$ with $x - 4$. Adding outside the function moves the graph up instead.',
    },
    {
      skill: SKILLS.f,
      prompt: 'What are all the zeros of $f(x) = x^3 - 2x^2 - 15x$?',
      choices: [
        '$-3$ and $5$',
        '$-5$, $0$ and $3$',
        '$-3$, $0$ and $5$',
        '$0$, $3$ and $5$',
      ],
      answer: 'C',
      explanation: 'Factor: $x(x^2 - 2x - 15) = x(x - 5)(x + 3)$. The zeros are 0, 5 and $-3$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'If $f(x) = x^2 + 1$ and $g(x) = 3x - 4$, what is the value of $f(g(2))$?',
      choices: [
        '$11$',
        '$5$',
        '$10$',
        '$17$',
      ],
      answer: 'B',
      explanation: 'First $g(2) = 2$. Then $f(2) = 4 + 1 = 5$. The choice 11 is $g(f(2))$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'The polynomial $p(x) = x^3 + kx - 10$ has $x - 2$ as a factor, where $k$ is a constant. What is the value of $k$?',
      choices: [
        '$9$',
        '$-1$',
        '$5$',
        '$1$',
      ],
      answer: 'D',
      explanation: 'If $x - 2$ is a factor, $p(2) = 0$. So $8 + 2k - 10 = 0$, which gives $k = 1$.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The table shows some values of an exponential function $f$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 0 & 1 & 2 \\ \hline
f(x) & 80 & 60 & 45 \\ \hline
\end{array}
$$

Which equation defines $f$?`,
      choices: [
        '$f(x) = 80(0.25)^x$',
        '$f(x) = 80(0.75)^x$',
        '$f(x) = 80 - 20x$',
        '$f(x) = 60(0.75)^x$',
      ],
      answer: 'B',
      explanation: md`The starting value is 80. Each step multiplies by $\frac{60}{80} = 0.75$, and $60(0.75) = 45$.`,
    },
  ],
};
