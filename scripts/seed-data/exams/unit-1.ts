import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  e: 'Linear equations in one variable',
  f: 'Linear functions',
  l: 'Linear equations in two variables',
  s: 'Systems of two linear equations in two variables',
  i: 'Linear inequalities in one or two variables',
};

export const exam1: SeedModule = {
  title: 'Unit 1 exam: Algebra',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- solving linear equations
- linear functions
- lines and their graphs
- systems of equations
- linear inequalities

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
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.e,
      prompt: 'If $8x - 15 = 41$, what is the value of $x$?',
      choices: [
        '$7$',
        '$3.25$',
        '$8$',
        '$26$',
      ],
      answer: 'A',
      explanation: 'Add 15 to both sides to get $8x = 56$, so $x = 7$.',
    },
    {
      skill: SKILLS.e,
      prompt: 'What value of $x$ is the solution to $3(2x - 5) = 4x + 9$?',
      choices: [
        '$12$',
        '$7$',
        '$-3$',
        '$2.4$',
      ],
      answer: 'A',
      explanation: 'Expand to $6x - 15 = 4x + 9$. Then $2x = 24$, so $x = 12$.',
    },
    {
      skill: SKILLS.e,
      prompt: md`If $\frac{x}{3} - \frac{x}{8} = 10$, what is the value of $x$?`,
      choices: [
        '$48$',
        '$30$',
        '$80$',
        '$24$',
      ],
      answer: 'A',
      explanation: 'Multiply every term by 24: $8x - 3x = 240$. So $5x = 240$ and $x = 48$.',
    },
    {
      skill: SKILLS.e,
      prompt: 'If $4x - 7 = 13$, what is the value of $12x - 7$?',
      choices: [
        '$39$',
        '$60$',
        '$53$',
        '$8$',
      ],
      answer: 'C',
      explanation: 'Since $4x = 20$, $12x = 60$. Then $12x - 7 = 53$. Stopping at $12x$ gives 60, and tripling 13 gives 39.',
    },
    {
      skill: SKILLS.e,
      prompt: 'In the equation $9x + k = 3(3x + 4)$, $k$ is a constant. If the equation has infinitely many solutions, what is the value of $k$?',
      choices: [
        '$4$',
        '$9$',
        '$3$',
        '$12$',
      ],
      answer: 'D',
      explanation: 'The right side is $9x + 12$. The two sides are identical only when $k = 12$.',
    },
    {
      skill: SKILLS.e,
      prompt: 'How many solutions does the equation $5(x + 2) - 2x = 3x + 7$ have?',
      choices: [
        'Exactly one',
        'None',
        'Exactly two',
        'Infinitely many',
      ],
      answer: 'B',
      explanation: 'The left side simplifies to $3x + 10$. Since $3x + 10 = 3x + 7$ leads to $10 = 7$, which is false, there is no solution.',
    },
    {
      skill: SKILLS.e,
      prompt: md`A plumber charges \$65 for a visit plus \$40 for each hour of work. A customer's bill was \$245. How many hours did the plumber work?`,
      choices: [
        '$6.125$',
        '$3.5$',
        '$4.5$',
        '$7.75$',
      ],
      answer: 'C',
      explanation: 'Solve $65 + 40h = 245$. Then $40h = 180$, so $h = 4.5$.',
    },
    {
      skill: SKILLS.e,
      prompt: "Lena is 4 years older than twice her cousin's age. The sum of their ages is 40. How old is Lena?",
      choices: [
        '$28$',
        '$12$',
        '$22$',
        '$24$',
      ],
      answer: 'A',
      explanation: "Let $c$ be the cousin's age. Then $c + (2c + 4) = 40$, so $c = 12$. Lena is $2(12) + 4 = 28$. The choice 12 is the cousin's age.",
    },
    {
      skill: SKILLS.f,
      prompt: 'The function $f$ is defined by $f(x) = -4x + 11$. What is the value of $f(-3)$?',
      choices: [
        '$-1$',
        '$23$',
        '$-23$',
        '$1$',
      ],
      answer: 'B',
      explanation: '$f(-3) = -4(-3) + 11 = 12 + 11 = 23$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'For the linear function $g$, $g(2) = 9$ and $g(6) = 29$. What is the value of $g(0)$?',
      choices: [
        '$-1$',
        '$5$',
        '$0$',
        '$-5$',
      ],
      answer: 'A',
      explanation: md`The slope is $\frac{29 - 9}{6 - 2} = 5$. Going back 2 from $x = 2$ gives $g(0) = 9 - 10 = -1$. The choice 5 is the slope.`,
    },
    {
      skill: SKILLS.f,
      prompt: 'A pool holds 9,000 gallons of water. It is drained at a constant rate of 150 gallons per minute. Which function gives the number of gallons left in the pool after $t$ minutes?',
      choices: [
        '$w(t) = 150t - 9{,}000$',
        '$w(t) = 9{,}000 + 150t$',
        '$w(t) = 9{,}000 - 150t$',
        '$w(t) = 8{,}850t$',
      ],
      answer: 'C',
      explanation: 'The starting amount is 9,000, and the amount falls by 150 each minute, so the slope is $-150$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'The function $C(m) = 0.25m + 12$ gives the cost, in dollars, of a taxi ride of $m$ minutes. What does the number 12 represent?',
      choices: [
        'The cost of each additional minute of the ride',
        'The cost of a ride before any minutes are counted',
        md`The number of minutes in a ride that costs \$12`,
        'The increase in cost for every 12 minutes of the ride',
      ],
      answer: 'B',
      explanation: md`When $m = 0$, $C = 12$. The constant term is the starting cost. The cost per minute is \$0.25.`,
    },
    {
      skill: SKILLS.f,
      prompt: 'The linear function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants. If $f(0) = 7$ and $f(4) = -5$, what is the value of $a$?',
      choices: [
        '$7$',
        '$-3$',
        '$3$',
        md`$-\frac{1}{3}$`,
      ],
      answer: 'B',
      explanation: '$f(0) = 7$ gives $b = 7$. Then $4a + 7 = -5$, so $4a = -12$ and $a = -3$.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The table shows some values of the linear function $f$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 1 & 3 & 7 \\ \hline
f(x) & 20 & 14 & 2 \\ \hline
\end{array}
$$

Which equation defines $f$?`,
      choices: [
        '$f(x) = -6x + 26$',
        '$f(x) = -3x + 20$',
        '$f(x) = 3x + 17$',
        '$f(x) = -3x + 23$',
      ],
      answer: 'D',
      explanation: 'From $x = 1$ to $x = 3$, $f(x)$ falls by 6, so the slope is $-3$. Then $20 = -3(1) + b$ gives $b = 23$. Check: $-3(7) + 23 = 2$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'A tree was 180 centimeters tall when it was planted. Its height increases by 35 centimeters each year. How many years after it was planted will the tree be 425 centimeters tall?',
      choices: [
        '$7$',
        '$12$',
        '$5$',
        '$10$',
      ],
      answer: 'A',
      explanation: 'Solve $180 + 35t = 425$. Then $35t = 245$, so $t = 7$.',
    },
    {
      skill: SKILLS.f,
      prompt: 'If $f(x) = 5x + 2$ and $f(k) = 3k + 20$, what is the value of $k$?',
      choices: [
        '$11$',
        '$2.25$',
        '$18$',
        '$9$',
      ],
      answer: 'D',
      explanation: '$f(k) = 5k + 2$. Set $5k + 2 = 3k + 20$. Then $2k = 18$, so $k = 9$.',
    },
    {
      skill: SKILLS.l,
      prompt: 'What is the slope of the line in the $xy$-plane that passes through $(-2, 7)$ and $(4, -5)$?',
      choices: [
        md`$-\frac{1}{2}$`,
        '$-2$',
        '$2$',
        '$-6$',
      ],
      answer: 'B',
      explanation: md`The slope is $\frac{-5 - 7}{4 - (-2)} = \frac{-12}{6} = -2$.`,
    },
    {
      skill: SKILLS.l,
      prompt: 'What is the $x$-intercept of the graph of $7x - 2y = 28$ in the $xy$-plane?',
      choices: [
        '$(-14, 0)$',
        '$(0, -14)$',
        '$(14, 0)$',
        '$(4, 0)$',
      ],
      answer: 'D',
      explanation: 'On the $x$-axis $y = 0$, so $7x = 28$ and $x = 4$. The point $(0, -14)$ is the $y$-intercept.',
    },
    {
      skill: SKILLS.l,
      prompt: md`Line $p$ is perpendicular to the line $y = \frac{2}{5}x + 3$. What is the slope of line $p$?`,
      choices: [
        md`$-\frac{5}{2}$`,
        md`$\frac{5}{2}$`,
        md`$-\frac{2}{5}$`,
        md`$\frac{2}{5}$`,
      ],
      answer: 'A',
      explanation: md`Perpendicular slopes multiply to $-1$. Flip $\frac{2}{5}$ and change its sign to get $-\frac{5}{2}$.`,
    },
    {
      skill: SKILLS.l,
      prompt: 'Which equation defines the line in the $xy$-plane that has a slope of $-3$ and passes through $(4, 1)$?',
      choices: [
        '$y = -3x + 1$',
        '$y = -3x - 11$',
        '$y = -3x + 7$',
        '$y = -3x + 13$',
      ],
      answer: 'D',
      explanation: 'Put the point into $y = -3x + b$: $1 = -12 + b$, so $b = 13$.',
    },
    {
      skill: SKILLS.l,
      prompt: md`A florist sells roses for \$4 each and lilies for \$6 each. One day the sales of these flowers totaled \$228. If the florist sold 30 roses, how many lilies were sold?`,
      choices: [
        '$38$',
        '$18$',
        '$27$',
        '$108$',
      ],
      answer: 'B',
      explanation: 'Solve $4(30) + 6y = 228$. Then $6y = 108$, so $y = 18$. The choice 108 is the money from lilies.',
    },
    {
      skill: SKILLS.l,
      prompt: 'The equation $12x + 18y = 540$ relates the number of small boxes, $x$, and large boxes, $y$, that fill a truck. Which is the best interpretation of the point $(45, 0)$ on the graph of this equation?',
      choices: [
        'The truck can be filled with 45 large boxes and no small boxes.',
        'Each small box takes up 45 units of space in the truck.',
        'The truck can be filled with 45 small boxes and no large boxes.',
        'The truck holds 45 boxes when both sizes are loaded equally.',
      ],
      answer: 'C',
      explanation: 'The first number is $x$, the small boxes, and the second is $y$, the large boxes. So 45 small boxes and 0 large boxes fill the truck.',
    },
    {
      skill: SKILLS.l,
      prompt: 'The line $kx - 4y = 20$ in the $xy$-plane has a slope of 3, where $k$ is a constant. What is the value of $k$?',
      choices: [
        '$-12$',
        md`$\frac{3}{4}$`,
        '$12$',
        '$60$',
      ],
      answer: 'C',
      explanation: md`Solve for $y$: $y = \frac{k}{4}x - 5$. The slope is $\frac{k}{4} = 3$, so $k = 12$.`,
    },
    {
      skill: SKILLS.l,
      prompt: 'The points $(0, 6)$, $(3, 12)$ and $(8, n)$ lie on the same line in the $xy$-plane. What is the value of $n$?',
      choices: [
        '$17$',
        '$16$',
        '$32$',
        '$22$',
      ],
      answer: 'D',
      explanation: md`The slope is $\frac{12 - 6}{3} = 2$. So $n = 6 + 2(8) = 22$.`,
    },
    {
      skill: SKILLS.s,
      prompt: md`The solution to the system below is $(x, y)$. What is the value of $x$?

$$
\begin{aligned}
3x + y &= 17 \\
x - y &= 3
\end{aligned}
$$`,
      choices: [
        '$2$',
        '$5$',
        '$7$',
        '$3.5$',
      ],
      answer: 'B',
      explanation: 'Add the equations: $4x = 20$, so $x = 5$. The choice 2 is the value of $y$.',
    },
    {
      skill: SKILLS.s,
      prompt: 'If $y = 3x - 2$ and $5x - 2y = 1$, what is the value of $x$?',
      choices: [
        '$7$',
        '$-5$',
        '$1$',
        '$3$',
      ],
      answer: 'D',
      explanation: 'Substitute: $5x - 2(3x - 2) = 1$. Then $5x - 6x + 4 = 1$, so $-x = -3$ and $x = 3$. The choice 7 is the value of $y$.',
    },
    {
      skill: SKILLS.s,
      prompt: md`A cafe sold 90 drinks in one morning. Coffees cost \$3 each and smoothies cost \$5 each, and the drinks brought in \$330. How many smoothies did the cafe sell?`,
      choices: [
        '$60$',
        '$30$',
        '$45$',
        '$36$',
      ],
      answer: 'B',
      explanation: 'Use $c + s = 90$ and $3c + 5s = 330$. Three times the first equation is $3c + 3s = 270$. Subtract to get $2s = 60$, so $s = 30$. The choice 60 is the number of coffees.',
    },
    {
      skill: SKILLS.s,
      prompt: md`In the system below, $k$ is a constant. If the system has no solution, what is the value of $k$?

$$
\begin{aligned}
4x - 6y &= 11 \\
6x + ky &= 5
\end{aligned}
$$`,
      choices: [
        '$9$',
        '$-4$',
        '$-9$',
        '$-6$',
      ],
      answer: 'C',
      explanation: 'The lines must be parallel, so the coefficients are in proportion. From 4 to 6 is a factor of 1.5, so $k = 1.5(-6) = -9$. The constants are not in that proportion, so the lines are different.',
    },
    {
      skill: SKILLS.s,
      prompt: md`If $(x, y)$ is the solution to the system below, what is the value of $x + y$?

$$
\begin{aligned}
5x + 2y &= 31 \\
2x + 5y &= 18
\end{aligned}
$$`,
      choices: [
        '$49$',
        '$7$',
        '$13$',
        '$5$',
      ],
      answer: 'B',
      explanation: 'Add the equations: $7x + 7y = 49$. Divide by 7 to get $x + y = 7$. You never need $x$ or $y$ alone.',
    },
    {
      skill: SKILLS.s,
      prompt: 'How many solutions does the system $y = 3x - 4$ and $6x - 2y = 8$ have?',
      choices: [
        'None',
        'Exactly one',
        'Infinitely many',
        'Exactly two',
      ],
      answer: 'C',
      explanation: 'Solve the second equation for $y$: $y = 3x - 4$. Both equations describe the same line, so every point on it is a solution.',
    },
    {
      skill: SKILLS.s,
      prompt: 'In the $xy$-plane, the lines $y = 2x + 1$ and $y = -x + 10$ intersect at the point $(a, b)$. What is the value of $b$?',
      choices: [
        '$7$',
        '$3$',
        '$11$',
        '$10$',
      ],
      answer: 'A',
      explanation: 'Set $2x + 1 = -x + 10$. Then $3x = 9$, so $a = 3$ and $b = 2(3) + 1 = 7$. The choice 3 is $a$.',
    },
    {
      skill: SKILLS.s,
      prompt: 'Two numbers have a sum of 58 and a difference of 14. What is the smaller number?',
      choices: [
        '$36$',
        '$22$',
        '$29$',
        '$44$',
      ],
      answer: 'B',
      explanation: 'With $x + y = 58$ and $x - y = 14$, adding gives $2x = 72$, so $x = 36$ and $y = 22$. The choice 36 is the larger number.',
    },
    {
      skill: SKILLS.i,
      prompt: 'Which inequality gives all the solutions to $7 - 3x > 22$?',
      choices: [
        '$x > -5$',
        '$x < 5$',
        '$x < -5$',
        '$x > 5$',
      ],
      answer: 'C',
      explanation: 'Subtract 7: $-3x > 15$. Dividing by $-3$ reverses the sign, so $x < -5$.',
    },
    {
      skill: SKILLS.i,
      prompt: 'A hiker carries at most 18 kilograms. Her pack and tent weigh 9.5 kilograms, and each bottle of water weighs 1.2 kilograms. What is the greatest number of bottles she can carry?',
      choices: [
        '$8$',
        '$15$',
        '$6$',
        '$7$',
      ],
      answer: 'D',
      explanation: md`Solve $9.5 + 1.2b \le 18$. Then $1.2b \le 8.5$, so $b \le 7.08…$. She can carry at most 7 whole bottles.`,
    },
    {
      skill: SKILLS.i,
      prompt: 'Which point $(x, y)$ is a solution to the system $y > 2x - 1$ and $x + y < 6$?',
      choices: [
        '$(1, 3)$',
        '$(3, 2)$',
        '$(2, 5)$',
        '$(4, 1)$',
      ],
      answer: 'A',
      explanation: 'For $(1, 3)$: $3 > 1$ is true and $4 < 6$ is true. The point $(2, 5)$ fails the second inequality, and the other two points fail the first.',
    },
    {
      skill: SKILLS.i,
      prompt: 'A gym offers 200 free minutes of classes each month. Dana attends 25-minute and 40-minute classes. Which inequality shows the number of short classes, $s$, and long classes, $l$, that she can attend for free in a month?',
      choices: [
        md`$25s + 40l \ge 200$`,
        md`$65(s + l) \le 200$`,
        md`$s + l \le 200$`,
        md`$25s + 40l \le 200$`,
      ],
      answer: 'D',
      explanation: 'Short classes use $25s$ minutes and long classes use $40l$ minutes. The total can be at most 200.',
    },
    {
      skill: SKILLS.i,
      prompt: md`What is the least integer $x$ that satisfies $5x - 4 \ge 3x + 9$?`,
      choices: [
        '$6$',
        '$3$',
        '$7$',
        '$13$',
      ],
      answer: 'C',
      explanation: md`Subtract $3x$ and add 4: $2x \ge 13$, so $x \ge 6.5$. The least integer is 7.`,
    },
    {
      skill: SKILLS.i,
      prompt: md`Which inequality gives all the solutions to $-5 < 3x + 1 \le 16$?`,
      choices: [
        md`$-6 < x \le 15$`,
        md`$-2 \le x < 5$`,
        md`$-2 < x \le 5$`,
        md`$-\frac{4}{3} < x \le \frac{17}{3}$`,
      ],
      answer: 'C',
      explanation: md`Subtract 1 from all three parts: $-6 < 3x \le 15$. Divide by 3: $-2 < x \le 5$.`,
    },
    {
      skill: SKILLS.i,
      prompt: 'In the $xy$-plane, the region below the solid line $y = -x + 4$ is shaded, and the line itself is included. Which inequality describes the region?',
      choices: [
        '$y < -x + 4$',
        md`$y \ge -x + 4$`,
        '$y > -x + 4$',
        md`$y \le -x + 4$`,
      ],
      answer: 'D',
      explanation: md`Below the line means $y$ is less than $-x + 4$. A solid line is part of the region, so the sign is $\le$.`,
    },
    {
      skill: SKILLS.i,
      prompt: 'Theo wants to read at least 240 pages this week. He has read 84 pages and reads 26 pages an hour. Which inequality gives the number of hours, $h$, that he still needs to read to reach his goal?',
      choices: [
        md`$84 + 26h \ge 240$`,
        md`$84 + 26h \le 240$`,
        md`$26h \ge 240$`,
        md`$26 + 84h \ge 240$`,
      ],
      answer: 'A',
      explanation: 'The pages already read plus $26h$ more must be at least 240.',
    },
  ],
};
