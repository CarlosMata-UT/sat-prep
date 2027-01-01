import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Linear inequalities in one or two variables';
const SKILL_2 = 'Systems of two linear equations in two variables';
const SKILL_3 = 'Linear functions';

export const inequalitiesModule: SeedModule = {
  title: '1.7 Review: Inequalities, systems and linear models',
  formerTitle: 'Inequalities, systems and linear models',
  body: md`## What you will learn

Algebra is the largest part of the Math section, at roughly a third of the questions. This module covers inequalities, systems of equations, and linear functions that describe real situations.

By the end you should be able to:

- solve an inequality and know when its sign flips
- turn a word problem into an inequality or a system
- choose the fastest way to solve a system
- say what each number in a linear model means

### 1. Solving inequalities

Solve an inequality the same way you solve an equation, with one extra rule:

> When you multiply or divide both sides by a **negative** number, flip the inequality sign.

**Worked example.** Solve $7 - 3x > 22$.

1. Subtract 7 from both sides: $-3x > 15$.
2. Divide by $-3$ and flip the sign: $x < -5$.
3. Test a number. Try $x = -6$: $7 - 3(-6) = 25$, and $25 > 22$ is true.

Step 3 takes five seconds and catches a missed flip.

### 2. Turning words into inequalities

These phrases decide which symbol to use:

- **at most, no more than, maximum, up to:** $\le$
- **at least, no less than, minimum:** $\ge$
- **more than, exceeds:** $>$
- **fewer than, less than, under:** $<$

**Worked example.** A phone plan costs \$25 a month plus \$4 for each gigabyte of data. Omar wants to spend at most \$50. How many whole gigabytes can he use?

1. Write the inequality: $25 + 4g \le 50$.
2. Solve it: $4g \le 25$, so $g \le 6.25$.
3. Use the context. He needs a whole number and cannot go over, so the answer is 6.

**Round in the direction the story needs.** "At most" problems round down. "At least" problems round up.

### 3. Inequalities in two variables

The graph of $y > 2x + 1$ is a whole region, not only a line.

- $>$ or $<$ means a **dashed** line, because points on the line are not solutions.
- $\ge$ or $\le$ means a **solid** line, because points on the line count.
- $y >$ or $y \ge$ means shade **above** the line. $y <$ or $y \le$ means shade **below**.

A point solves a *system* of inequalities only if it makes **every** inequality true. The fastest method is to plug in each answer choice and cross it out the first time it fails.

### 4. Solving a system of equations

You have three tools. Look at the system before you pick one.

**Substitution** works best when one variable is already alone or easy to isolate.

$$
\begin{aligned} y &= x + 3 \\ 2x + y &= 18 \end{aligned}
$$

Replace $y$ with $x + 3$: $2x + x + 3 = 18$, so $x = 5$ and $y = 8$.

**Elimination** works best when the variables are lined up. Multiply one equation so a variable cancels, then add or subtract.

$$
\begin{aligned} 3x + 2y &= 19 \\ 5x - 2y &= 13 \end{aligned}
$$

Add the equations: $8x = 32$, so $x = 4$. Then $12 + 2y = 19$ gives $y = 3.5$.

**The shortcut.** If the question asks for something like $x + y$, check whether adding or subtracting the equations gives it directly. For $4x + y = 17$ and $x + 4y = 13$, adding gives $5x + 5y = 30$, so $x + y = 6$. You never need $x$ or $y$ alone.

### 5. How many solutions?

A system of two lines has three possible outcomes:

- **One solution:** the slopes are different, so the lines cross once.
- **No solution:** the slopes are equal and the $y$-intercepts are different. The lines are parallel.
- **Infinitely many solutions:** the slopes and the $y$-intercepts are both equal. It is the same line twice.

**Worked example.** For what value of $k$ does this system have no solution?

$$
\begin{aligned} 2x + 5y &= 8 \\ 6x + ky &= 11 \end{aligned}
$$

The $x$ coefficient was multiplied by 3, so the $y$ coefficient must be too: $k = 15$. Then check the constants. Since $8 \times 3 = 24$, which is not 11, the lines are parallel and not identical.

### 6. Linear models

A linear function changes by the **same amount** for every step. In $f(x) = mx + b$:

- $m$ is the **rate of change**: how much the output changes when $x$ goes up by 1
- $b$ is the **starting value**: the output when $x = 0$

To find $m$ from two points, use

$$
m = \frac{y_2 - y_1}{x_2 - x_1}
$$

**Worked example.** A tank holds 90 liters after 2 minutes and 60 liters after 8 minutes. If it drains at a constant rate, how much did it hold at the start?

1. Find the rate: $\frac{60 - 90}{8 - 2} = -5$ liters per minute.
2. Work back 2 minutes from the first reading: $90 + 2(5) = 100$ liters.

**Parallel lines** have equal slopes. **Perpendicular lines** have slopes that multiply to $-1$. For example, $\frac{2}{3}$ and $-\frac{3}{2}$ are perpendicular slopes.

### 7. Two strategies for any algebra question

- **Plug in the choices.** If the question asks for a value and the choices are numbers, test them. Start with a middle value so you know whether to go up or down.
- **Compare the choices.** When all four choices are equations, find how they differ. One detail from the story often rules out two at once.

### Common traps

- Forgetting to flip the sign after dividing by a negative
- Answering with $x$ when the question asks for $y$ or $x + y$
- Rounding up when the limit means you must round down
- Mixing up the rate and the starting value

### Before the quiz

Check that you can do these without looking:

1. Solve $4 - 5x \le 24$. *(Answer: $x \ge -4$)*
2. Say which phrase means $\ge$: "at least" or "at most". *(At least)*
3. Explain how two lines can have no solution. *(Same slope, different intercepts)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`Which inequality is equivalent to $5 - 2x \le 17$?`,
      choices: [
        md`$x \le -6$`,
        md`$x \ge -11$`,
        md`$x \le 11$`,
        md`$x \ge -6$`,
      ],
      answer: 'D',
      explanation: md`Subtract 5 to get $-2x \le 12$. Dividing by $-2$ flips the sign, so $x \ge -6$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`A rental shop charges a fee of \$18 plus \$7 per hour to rent a kayak. Nadia can spend at most \$60. What is the greatest whole number of hours she can rent the kayak?`,
      choices: [
        md`$6$`,
        md`$5$`,
        md`$7$`,
        md`$8$`,
      ],
      answer: 'A',
      explanation: md`Solve $18 + 7h \le 60$. Subtracting 18 gives $7h \le 42$, so $h \le 6$. The choice 8 comes from forgetting the \$18 fee.`,
    },
    {
      skill: SKILL_1,
      prompt: md`Which point $(x, y)$ is a solution to the system of inequalities below?

$$
\begin{aligned} y &> 2x - 3 \\ y &\le -x + 6 \end{aligned}
$$`,
      choices: [
        md`$(2, 1)$`,
        md`$(3, 3)$`,
        md`$(1, 4)$`,
        md`$(4, 6)$`,
      ],
      answer: 'C',
      explanation: md`Test each point. For $(1, 4)$: $4 > -1$ and $4 \le 5$ are both true. The points $(2, 1)$ and $(3, 3)$ lie on the dashed line $y = 2x - 3$, so they fail the first inequality. The point $(4, 6)$ fails the second.`,
    },
    {
      skill: SKILL_1,
      prompt: md`A baker uses 2 cups of flour for each batch of muffins and 5 cups for each loaf of bread. The baker has at most 40 cups of flour and wants to make at least 10 items in total, counting each batch and each loaf as one item. Which system represents this situation, where $m$ is the number of batches of muffins and $b$ is the number of loaves of bread?`,
      choices: [
        md`$2m + 5b \le 40$ and $m + b \ge 10$`,
        md`$2m + 5b \ge 40$ and $m + b \le 10$`,
        md`$5m + 2b \le 40$ and $m + b \ge 10$`,
        md`$2m + 5b \le 10$ and $m + b \ge 40$`,
      ],
      answer: 'A',
      explanation: md`Flour is limited to "at most 40", so $2m + 5b \le 40$. The number of items is "at least 10", so $m + b \ge 10$.`,
    },
    {
      skill: SKILL_1,
      prompt: md`The point $(2, 1)$ is a solution to the inequality $y < 3x + k$, where $k$ is a constant. Which of the following could be the value of $k$?`,
      choices: [
        md`$-5$`,
        md`$-6$`,
        md`$-4$`,
        md`$-9$`,
      ],
      answer: 'C',
      explanation: md`Substitute the point: $1 < 6 + k$, so $k > -5$. Of the choices, only $-4$ is greater than $-5$. The value $-5$ fails because it makes the two sides equal.`,
    },
    {
      skill: SKILL_1,
      prompt: md`How many integers $a$ satisfy both $4a - 9 < 3$ and $a \ge -1$?`,
      choices: [
        md`$2$`,
        md`$4$`,
        md`$3$`,
        md`$5$`,
      ],
      answer: 'B',
      explanation: md`The first inequality gives $a < 3$. The integers from $-1$ up to but not including 3 are $-1$, 0, 1 and 2, which is 4 integers. Counting 3 as well would give 5.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A freight elevator can carry at most 1,200 kilograms. An operator who weighs 80 kilograms rides with crates that weigh 45 kilograms each. What is the greatest number of crates the elevator can carry along with the operator?',
      choices: [
        md`$25$`,
        md`$24$`,
        md`$26$`,
        md`$27$`,
      ],
      answer: 'B',
      explanation: md`Solve $80 + 45c \le 1200$: $45c \le 1120$, so $c \le 24.9$. Round down, because 25 crates would be over the limit. The choice 26 ignores the operator's weight.`,
    },
    {
      skill: SKILL_1,
      prompt: md`In the $xy$-plane, a dashed line passes through $(0, 4)$ and $(2, 0)$. The region above the line is shaded. Which inequality does the graph represent?`,
      choices: [
        md`$y \ge -2x + 4$`,
        md`$y < -2x + 4$`,
        md`$y > -2x + 4$`,
        md`$y > 2x + 4$`,
      ],
      answer: 'C',
      explanation: md`The slope is $\frac{0 - 4}{2 - 0} = -2$ and the $y$-intercept is 4. Shading above means $>$ or $\ge$, and a dashed line means the line itself is not included, so the sign is $>$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The solution to the system below is $(x, y)$. What is the value of $x + y$?

$$
\begin{aligned} 4x + 3y &= 23 \\ 2x - y &= 9 \end{aligned}
$$`,
      choices: [
        md`$4$`,
        md`$6$`,
        md`$5$`,
        md`$11$`,
      ],
      answer: 'B',
      explanation: md`From the second equation, $y = 2x - 9$. Substitute: $4x + 3(2x - 9) = 23$, so $10x = 50$ and $x = 5$. Then $y = 1$ and $x + y = 6$. The choice 5 is only the value of $x$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In the system below, $k$ is a constant. For what value of $k$ does the system have no solution?

$$
\begin{aligned} 6x - 4y &= 7 \\ kx + 2y &= 5 \end{aligned}
$$`,
      choices: [
        md`$3$`,
        md`$-6$`,
        md`$-3$`,
        md`$12$`,
      ],
      answer: 'C',
      explanation: md`The lines must be parallel. Multiplying $2y$ by $-2$ gives $-4y$, so multiplying $kx$ by $-2$ must give $6x$. That means $k = -3$. The constants do not match ($5 \times -2 = -10$, not 7), so the lines are different.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The solution to the system below is $(x, y)$. What is the value of $x + y$?

$$
\begin{aligned} 5x + 2y &= 31 \\ 2x + 5y &= 18 \end{aligned}
$$`,
      choices: [
        md`$13$`,
        md`$14$`,
        md`$49$`,
        md`$7$`,
      ],
      answer: 'D',
      explanation: md`Add the equations: $7x + 7y = 49$. Divide by 7 to get $x + y = 7$. You do not need $x$ or $y$ alone.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In the system below, $a$ and $b$ are constants. If the system has infinitely many solutions, what is the value of $a + b$?

$$
\begin{aligned} ax + 8y &= 20 \\ 3x + 2y &= b \end{aligned}
$$`,
      choices: [
        md`$17$`,
        md`$7$`,
        md`$12$`,
        md`$32$`,
      ],
      answer: 'A',
      explanation: md`Both equations must describe the same line. The first is 4 times the second, because $8 = 4 \times 2$. So $a = 4 \times 3 = 12$ and $b = 20 \div 4 = 5$. The sum is 17.`,
    },
    {
      skill: SKILL_2,
      prompt: md`A museum sold 52 tickets one morning for a total of \$593. Adult tickets cost \$14 each and student tickets cost \$9 each. How many student tickets were sold?`,
      choices: [
        md`$23$`,
        md`$25$`,
        md`$26$`,
        md`$27$`,
      ],
      answer: 'D',
      explanation: md`Use $a + s = 52$ and $14a + 9s = 593$. Substitute $a = 52 - s$: $728 - 5s = 593$, so $s = 27$. The choice 25 is the number of adult tickets.`,
    },
    {
      skill: SKILL_2,
      prompt: 'A chemist mixes a solution that is 20% acid with a solution that is 50% acid to make 30 liters of a solution that is 32% acid. How many liters of the 20% solution does the chemist use?',
      choices: [
        md`$18$`,
        md`$12$`,
        md`$15$`,
        md`$20$`,
      ],
      answer: 'A',
      explanation: md`Let $x$ be the liters of the 20% solution. Then $0.20x + 0.50(30 - x) = 0.32(30)$, so $15 - 0.3x = 9.6$ and $x = 18$. The choice 12 is the amount of the 50% solution.`,
    },
    {
      skill: SKILL_3,
      prompt: md`For the linear function $f$, $f(3) = 10$ and $f(7) = 22$. What is the value of $f(0)$?`,
      choices: [
        md`$-1$`,
        md`$3$`,
        md`$4$`,
        md`$1$`,
      ],
      answer: 'D',
      explanation: md`The slope is $\frac{22 - 10}{7 - 3} = 3$. Going from $x = 3$ back to $x = 0$ lowers the output by $3 \times 3 = 9$, so $f(0) = 1$. The choice 3 is the slope.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The function $p(d) = 540 - 18d$ gives the number of pages Leena has left to read in a book $d$ days after she starts it. What is the best interpretation of the number 18 in this context?`,
      choices: [
        'Leena has 18 pages left to read.',
        'Leena finishes the book in 18 days.',
        'Leena reads 18 pages each day.',
        'The book has 18 pages.',
      ],
      answer: 'C',
      explanation: md`The number multiplied by $d$ is the change per day. The pages left go down by 18 each day, so she reads 18 pages a day. The book has 540 pages, and she finishes in $540 \div 18 = 30$ days.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The function $C(k) = 2.4k + 3.5$ gives the cost, in dollars, of a taxi ride of $k$ kilometers. By how many dollars does the cost increase when the length of the ride increases by 5 kilometers?`,
      choices: [
        md`$12$`,
        md`$2.40$`,
        md`$15.50$`,
        md`$17.50$`,
      ],
      answer: 'A',
      explanation: md`Each extra kilometer adds \$2.40, so 5 extra kilometers add $5 \times 2.4 = 12$ dollars. The choice 15.50 is the full cost of a 5-kilometer ride, which also includes the fixed charge of \$3.50.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The table shows three values of $x$ and the corresponding values of $f(x)$, where $f$ is a linear function.

$$
\begin{array}{|c|c|c|c|} \hline x & 2 & 5 & 8 \\ \hline f(x) & 17 & 11 & 5 \\ \hline \end{array}
$$

Which equation defines $f$?`,
      choices: [
        md`$f(x) = -2x + 17$`,
        md`$f(x) = -2x + 21$`,
        md`$f(x) = -3x + 23$`,
        md`$f(x) = 2x + 13$`,
      ],
      answer: 'B',
      explanation: md`The output falls by 6 when $x$ rises by 3, so the slope is $-2$. Using $(2, 17)$: $17 = -4 + b$, so $b = 21$. The choices with slopes $-3$ and $2$ match only the first point.`,
    },
    {
      skill: SKILL_3,
      prompt: md`In the $xy$-plane, the graph of the linear function $g$ is perpendicular to the line $2x + 3y = 12$ and passes through the point $(4, 1)$. What is the $y$-intercept of the graph of $g$?`,
      choices: [
        md`$-2$`,
        md`$-5$`,
        md`$5$`,
        md`$7$`,
      ],
      answer: 'B',
      explanation: md`Rewrite the line as $y = -\frac{2}{3}x + 4$. A perpendicular line has slope $\frac{3}{2}$. Then $1 = \frac{3}{2}(4) + b$, so $b = -5$. The choice 7 comes from using $-\frac{3}{2}$ as the slope.`,
    },
    {
      skill: SKILL_3,
      prompt: 'A candle is 24 centimeters tall when it is lit. Its height decreases at a constant rate of 1.5 centimeters every 2 hours. What is the height of the candle, in centimeters, 10 hours after it is lit?',
      choices: [
        md`$9$`,
        md`$15$`,
        md`$22.5$`,
        md`$16.5$`,
      ],
      answer: 'D',
      explanation: md`The candle loses 0.75 centimeters per hour. In 10 hours it loses 7.5 centimeters, so its height is $24 - 7.5 = 16.5$. The choice 9 treats 1.5 centimeters as the loss for every hour.`,
    },
  ],
};
