import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Linear equations in two variables';

export const lesson1_3: SeedModule = {
  title: '1.3 Lines and their graphs',
  body: md`## What you will learn

An equation such as $3x + 2y = 12$ has many solutions: every pair $(x, y)$ that makes it true. Put those pairs on a graph and they form a straight line. This lesson is about moving between the equation, the line and the story behind them.

By the end of this lesson you will be able to:

- read slope and intercepts from any form of a line
- write the equation of a line, including parallel and perpendicular lines
- build a two-variable equation from a word problem

### Three forms of a line

- **Slope-intercept form**, $y = mx + b$, shows the slope $m$ and the $y$-intercept $b$.
- **Standard form**, $Ax + By = C$, is common in word problems. Its slope is $-\frac{A}{B}$.
- **Point-slope form**, $y - y_1 = m(x - x_1)$, is the fastest way to write a line from a point and a slope.

### Step by step: reading a line from $Ax + By = C$

1. **$y$-intercept:** put in $x = 0$ and solve for $y$.
2. **$x$-intercept:** put in $y = 0$ and solve for $x$.
3. **Slope:** solve for $y$, or use the two intercepts as points.

### Worked example 1: intercepts and slope

Look at $3x + 2y = 12$.

1. $x = 0$: $2y = 12$, so $y = 6$. The $y$-intercept is $(0, 6)$.
2. $y = 0$: $3x = 12$, so $x = 4$. The $x$-intercept is $(4, 0)$.
3. Solve for $y$: $2y = -3x + 12$, so $y = -\frac{3}{2}x + 6$. The slope is $-\frac{3}{2}$.

Going from $(0, 6)$ to $(4, 0)$ means down 6 and right 4, which is also $-\frac{3}{2}$.

### Parallel and perpendicular lines

- **Parallel** lines have the **same slope** and different $y$-intercepts.
- **Perpendicular** lines have slopes that are **negative reciprocals**: flip the fraction and change the sign. If one slope is $\frac{2}{5}$, the other is $-\frac{5}{2}$.

Horizontal lines look like $y = 3$ and have slope 0. Vertical lines look like $x = 3$, and their slope is undefined.

### Worked example 2: a perpendicular line

*Line $k$ is perpendicular to $y = \frac{2}{3}x - 1$ and passes through $(4, 5)$. Find its equation.*

1. Flip $\frac{2}{3}$ and change the sign: the slope is $-\frac{3}{2}$.
2. Put the point into $y = mx + b$: $5 = -\frac{3}{2}(4) + b$.
3. So $5 = -6 + b$, which gives $b = 11$.
4. The line is $y = -\frac{3}{2}x + 11$.

### Worked example 3: an equation from a story

*A baker uses 3 cups of flour for each loaf of bread and 2 cups for each tray of rolls. The baker uses 48 cups of flour in all. Write an equation for $b$ loaves and $r$ trays.*

Each part is (amount per item) times (number of items):

$$
3b + 2r = 48
$$

*If the baker makes 10 loaves, how many trays of rolls are made?* Put in $b = 10$: $30 + 2r = 48$, so $r = 9$.

**What do the parts mean?** $3b$ is the cups of flour used for bread. $2r$ is the cups used for rolls. If $b$ goes up by 2, bread needs 6 more cups, so $r$ must go down by 3.

### Worked example 4: a missing number

*The line $5x + ky = 20$ passes through $(2, 5)$. Find $k$.*

A point on the line makes the equation true, so put it in: $5(2) + 5k = 20$. Then $5k = 10$ and $k = 2$.

### Worked example 5: a harder question

*Line $m$ passes through $(-2, 7)$ and $(4, -5)$. Line $n$ is parallel to line $m$ and crosses the $x$-axis at $(3, 0)$. Where does line $n$ cross the $y$-axis?*

1. Slope of $m$: $\frac{-5 - 7}{4 - (-2)} = \frac{-12}{6} = -2$.
2. Line $n$ has the same slope, so $y = -2x + b$.
3. Put in $(3, 0)$: $0 = -6 + b$, so $b = 6$.
4. Line $n$ crosses the $y$-axis at $(0, 6)$.

Take care with step 1. Subtracting $-2$ means **adding** 2, so the bottom is 6 and not 2.

### Common traps

- **Reading the slope straight from $Ax + By = C$.** The slope of $3x + 2y = 12$ is not 3.
- **Changing only the sign** for a perpendicular slope, or only flipping it. You need both.
- **Swapping the intercepts.** The $x$-intercept has $y = 0$.
- **Shifts.** Moving a line **up** 4 adds 4 to the whole right side: $y = 2x + 1$ becomes $y = 2x + 5$.

### Try it yourself

1. What is the slope of $4x - 5y = 20$?
2. Write the line parallel to $y = -2x + 7$ that passes through $(3, 4)$.
3. What is the $x$-intercept of $y = 4x - 24$?

**Answers**

1. Solve for $y$: $-5y = -4x + 20$, so $y = \frac{4}{5}x - 4$. The slope is $\frac{4}{5}$.
2. Keep the slope of $-2$: $4 = -2(3) + b$, so $b = 10$. The line is $y = -2x + 10$.
3. Put in $y = 0$: $4x = 24$, so $x = 6$. The point is $(6, 0)$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What is the slope of the line $y = -5x + 8$ in the $xy$-plane?',
      choices: [
        '$8$',
        '$5$',
        md`$-\frac{8}{5}$`,
        '$-5$',
      ],
      answer: 'D',
      explanation: 'In $y = mx + b$, the slope is the number multiplying $x$, which is $-5$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the $y$-intercept of the graph of $2x + 7y = 28$ in the $xy$-plane?',
      choices: [
        '$(0, 14)$',
        '$(0, 28)$',
        '$(0, 4)$',
        '$(4, 0)$',
      ],
      answer: 'C',
      explanation: 'Put in $x = 0$: $7y = 28$, so $y = 4$. The $y$-intercept is $(0, 4)$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the $x$-intercept of the graph of $5x - 3y = 30$ in the $xy$-plane?',
      choices: [
        '$(6, 0)$',
        '$(-10, 0)$',
        '$(0, -10)$',
        '$(30, 0)$',
      ],
      answer: 'A',
      explanation: 'Put in $y = 0$: $5x = 30$, so $x = 6$. The point $(0, -10)$ is the $y$-intercept.',
    },
    {
      skill: SKILL,
      prompt: 'What is the slope of the graph of $6x + 4y = 9$ in the $xy$-plane?',
      choices: [
        '$6$',
        md`$\frac{3}{2}$`,
        md`$-\frac{3}{2}$`,
        md`$-\frac{2}{3}$`,
      ],
      answer: 'C',
      explanation: md`Solve for $y$: $4y = -6x + 9$, so $y = -\frac{6}{4}x + \frac{9}{4}$. The slope is $-\frac{3}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: 'Which equation defines the line that passes through $(0, -2)$ and $(4, 10)$ in the $xy$-plane?',
      choices: [
        '$y = 2x - 2$',
        '$y = 3x - 2$',
        '$y = 3x + 10$',
        '$y = -2x + 3$',
      ],
      answer: 'B',
      explanation: md`The slope is $\frac{10 - (-2)}{4 - 0} = 3$, and the $y$-intercept is $-2$.`,
    },
    {
      skill: SKILL,
      prompt: 'Line $k$ is parallel to the line $y = 4x - 9$ and passes through $(2, 3)$. Which equation defines line $k$?',
      choices: [
        '$y = 4x + 3$',
        md`$y = -\frac{1}{4}x + \frac{7}{2}$`,
        '$y = 4x - 5$',
        '$y = 4x - 9$',
      ],
      answer: 'C',
      explanation: 'Parallel lines share a slope, so $y = 4x + b$. Using $(2, 3)$: $3 = 8 + b$, so $b = -5$.',
    },
    {
      skill: SKILL,
      prompt: 'Line $p$ has the equation $3x - y = 6$. Line $q$ is perpendicular to line $p$. What is the slope of line $q$?',
      choices: [
        md`$-\frac{1}{3}$`,
        md`$\frac{1}{3}$`,
        '$-3$',
        '$3$',
      ],
      answer: 'A',
      explanation: md`Line $p$ is $y = 3x - 6$, with slope 3. Flip it and change the sign to get $-\frac{1}{3}$.`,
    },
    {
      skill: SKILL,
      prompt: 'A line in the $xy$-plane has an $x$-intercept of $(8, 0)$ and a $y$-intercept of $(0, -4)$. What is the slope of the line?',
      choices: [
        md`$-\frac{1}{2}$`,
        md`$\frac{1}{2}$`,
        '$2$',
        '$-2$',
      ],
      answer: 'B',
      explanation: md`The slope is $\frac{0 - (-4)}{8 - 0} = \frac{4}{8} = \frac{1}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: md`A theater sells main floor seats for \$24 and balcony seats for \$16. One evening it collected \$3,200. Which equation relates the number of main floor seats, $m$, and balcony seats, $b$, sold?`,
      choices: [
        '$16m + 24b = 3{,}200$',
        '$40(m + b) = 3{,}200$',
        '$m + b = 3{,}200$',
        '$24m + 16b = 3{,}200$',
      ],
      answer: 'D',
      explanation: md`Each main floor seat brings in \$24, so $m$ seats bring in $24m$. In the same way, balcony seats bring in $16b$. The total is \$3,200.`,
    },
    {
      skill: SKILL,
      prompt: 'The equation $4x + 9y = 180$ describes the minutes Sam spends on $x$ short problems and $y$ long problems. What is the best interpretation of $9y$ in this context?',
      choices: [
        'The time, in minutes, spent on each long problem',
        'The total time, in minutes, spent on long problems',
        'The number of long problems',
        'The total time, in minutes, spent on all problems',
      ],
      answer: 'B',
      explanation: 'There are $y$ long problems, and each takes 9 minutes, so $9y$ is the total time for the long problems. The 9 alone is the time for each one.',
    },
    {
      skill: SKILL,
      prompt: 'The line with equation $3x + ky = 26$ passes through $(4, 7)$, where $k$ is a constant. What is the value of $k$?',
      choices: [
        '$2$',
        md`$\frac{38}{7}$`,
        '$14$',
        md`$\frac{5}{4}$`,
      ],
      answer: 'A',
      explanation: 'Put the point into the equation: $12 + 7k = 26$, so $7k = 14$ and $k = 2$.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = -2x + 5$ is shifted up 3 units in the $xy$-plane. Which equation defines the new graph?',
      choices: [
        '$y = -2x + 2$',
        '$y = x + 5$',
        '$y = -2x + 8$',
        '$y = -2x - 1$',
      ],
      answer: 'C',
      explanation: 'Shifting up 3 adds 3 to every $y$-value: $y = -2x + 5 + 3 = -2x + 8$.',
    },
    {
      skill: SKILL,
      prompt: 'Which equation defines a line with an undefined slope that passes through $(5, -2)$?',
      choices: [
        '$y = -2$',
        '$x = 5$',
        '$y = 5x - 2$',
        '$x = -2$',
      ],
      answer: 'B',
      explanation: 'Only vertical lines have an undefined slope. Every point on this one has an $x$-coordinate of 5.',
    },
    {
      skill: SKILL,
      prompt: md`Kira earns \$14 an hour at a cafe and \$20 an hour tutoring. Last week she earned \$340, and she worked 10 hours at the cafe. How many hours did she tutor?`,
      choices: [
        '$7$',
        '$12$',
        '$10$',
        '$17$',
      ],
      answer: 'C',
      explanation: 'Solve $14(10) + 20t = 340$. Then $20t = 200$, so $t = 10$.',
    },
    {
      skill: SKILL,
      prompt: 'In the $xy$-plane, line $m$ passes through $(1, 6)$ and $(5, -2)$. What is the $y$-coordinate of the point on line $m$ where $x = 0$?',
      choices: [
        '$6$',
        '$4$',
        '$-2$',
        '$8$',
      ],
      answer: 'D',
      explanation: md`The slope is $\frac{-2 - 6}{5 - 1} = -2$. Going from $x = 1$ back to $x = 0$ raises $y$ by 2, so $y = 8$.`,
    },
    {
      skill: SKILL,
      prompt: 'In the equation $6a + 4b = 72$, if the value of $a$ increases by 2, how does the value of $b$ change?',
      choices: [
        'It decreases by 3.',
        'It increases by 3.',
        'It decreases by 2.',
        'It decreases by 12.',
      ],
      answer: 'A',
      explanation: 'Raising $a$ by 2 adds 12 to $6a$. To keep the total at 72, $4b$ must fall by 12, so $b$ falls by 3.',
    },
    {
      skill: SKILL,
      prompt: 'Line $j$ passes through the origin and is perpendicular to the line $5x + 2y = 8$. Which point lies on line $j$?',
      choices: [
        '$(4, 10)$',
        '$(2, -5)$',
        '$(5, -2)$',
        '$(10, 4)$',
      ],
      answer: 'D',
      explanation: md`The given line has slope $-\frac{5}{2}$, so line $j$ has slope $\frac{2}{5}$ and equation $y = \frac{2}{5}x$. When $x = 10$, $y = 4$.`,
    },
    {
      skill: SKILL,
      prompt: md`The line $ax + 6y = 15$ is parallel to the line $y = -\frac{2}{3}x + 1$ in the $xy$-plane. What is the value of the constant $a$?`,
      choices: [
        '$4$',
        '$-4$',
        '$9$',
        md`$\frac{2}{3}$`,
      ],
      answer: 'A',
      explanation: md`The slope of $ax + 6y = 15$ is $-\frac{a}{6}$. Set it equal to $-\frac{2}{3}$: $a = 6 \cdot \frac{2}{3} = 4$.`,
    },
    {
      skill: SKILL,
      prompt: 'In the $xy$-plane, the line $y = mx + 12$ has an $x$-intercept of $(-3, 0)$. What is the value of $m$?',
      choices: [
        '$-4$',
        '$4$',
        '$36$',
        md`$\frac{1}{4}$`,
      ],
      answer: 'B',
      explanation: 'Put in the point: $0 = -3m + 12$, so $3m = 12$ and $m = 4$.',
    },
    {
      skill: SKILL,
      prompt: md`The points $(2, 5)$ and $(6, c)$ lie on a line with slope $\frac{3}{4}$. What is the value of $c$?`,
      choices: [
        '$3$',
        md`$\frac{31}{3}$`,
        '$9$',
        '$8$',
      ],
      answer: 'D',
      explanation: md`The change in $x$ is 4, so the change in $y$ is $\frac{3}{4}(4) = 3$. Then $c = 5 + 3 = 8$.`,
    },
  ],
};
