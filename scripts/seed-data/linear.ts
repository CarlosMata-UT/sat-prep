import type { SeedModule } from './types.ts';

const ONE = 'Linear equations in one variable';
const FUNC = 'Linear functions';
const TWO = 'Linear equations in two variables';
const SYS = 'Systems of two linear equations in two variables';
const md = String.raw;

export const linearModule: SeedModule = {
  title: '1.6 Review: Linear equations and functions',
  formerTitle: 'Linear equations and functions',
  formerBodyHash: '9e4bf7483ef3d2465d324af5dad2367bc54be60dc7110c5282be5b1940683173',
  body: md`## What you will learn

This review mixes the skills from lessons 1.1 to 1.4. On the real test, nobody tells you which skill a question needs. So the goal here is to **recognize** the type of question first and then use the right method.

By the end of this review you will be able to:

- decide quickly which linear skill a question is testing
- move between equations, graphs, tables and stories
- avoid the trap answers that appear most often

### The one idea behind everything

Linear relationships change at a **constant rate**. Each time $x$ goes up by 1, $y$ changes by the same amount. That amount is the slope. Every skill in this review is a different way to use that idea.

### Which skill is it?

- **One letter, one equation:** solve it, or count its solutions.
- **"$f(x)$", a table or a story with a rate:** linear function.
- **"Line", "slope", "parallel" or "intercept":** graph of a line.
- **Two equations, or two unknown amounts:** system.

### 1. Equations in one variable

Do the same thing to both sides until the variable is alone. For $3x + 7 = 25$, subtract 7 to get $3x = 18$, then divide by 3 to get $x = 6$.

When the variable disappears, look at what is left:

- A true statement, such as $8 = 8$, means **infinitely many solutions**.
- A false statement, such as $9 = 2$, means **no solution**.

### Worked example 1

*For what value of $a$ does $2(3x - 4) = ax + 5$ have no solution?*

1. Distribute: $6x - 8 = ax + 5$.
2. No solution means that the $x$-terms match but the numbers don't.
3. So $a = 6$. The numbers are $-8$ and 5, which are different, so there really is no solution.

### 2. Linear functions

A linear function has the form $f(x) = mx + b$.

- $m$ is the **slope**, or rate of change: $m = \frac{y_2 - y_1}{x_2 - x_1}$
- $b$ is the **starting value**, the output when $x = 0$

### Worked example 2

*A tank holds 90 liters after 4 minutes of draining and 66 liters after 10 minutes. It drains at a constant rate. How much did it hold at the start?*

1. The points are $(4, 90)$ and $(10, 66)$.
2. Slope: $\frac{66 - 90}{10 - 4} = \frac{-24}{6} = -4$ liters per minute.
3. Starting value: $90 = -4(4) + b$, so $b = 106$ liters.

The slope is negative because the amount goes down.

### 3. Equations in two variables

To read the slope from $4x - 2y = 10$, solve for $y$: $y = 2x - 5$, so the slope is 2.

- **Parallel** lines have equal slopes.
- **Perpendicular** lines have slopes that multiply to $-1$.
- For the **$x$-intercept**, put in $y = 0$. For the **$y$-intercept**, put in $x = 0$.

### Worked example 3

*Line $k$ is perpendicular to $y = \frac{2}{3}x + 1$ and passes through $(4, 2)$. What is its $y$-intercept?*

1. Flip the slope and change its sign: $-\frac{3}{2}$.
2. Put in the point: $2 = -\frac{3}{2}(4) + b$, so $2 = -6 + b$.
3. $b = 8$, so the line crosses the $y$-axis at $(0, 8)$.

### 4. Systems of two equations

**Substitute** when one variable is already alone. **Eliminate** when adding or subtracting the equations cancels a variable. A system has infinitely many solutions when both equations describe the same line, and none when the lines are parallel.

### Worked example 4

*A theater sold 150 tickets for \$1,320. Adult tickets cost \$10 and child tickets cost \$6. How many child tickets were sold?*

1. Tickets: $a + c = 150$.
2. Money: $10a + 6c = 1{,}320$.
3. From the first equation, $a = 150 - c$.
4. Substitute: $1{,}500 - 10c + 6c = 1{,}320$, so $4c = 180$ and $c = 45$.

Check: 105 adults pay \$1,050 and 45 children pay \$270, which makes \$1,320.

### Before you choose an answer

1. Read the last line of the question again. If it asks for $6x - 4$, the value of $x$ is a trap answer.
2. Put your answer back into the equation or the story.
3. Check the sign. Many wrong choices are right except for a minus sign.

### Try it yourself

1. Solve $5(x - 2) = 3x + 8$.
2. What is the slope of a line parallel to $6x + 3y = 12$?
3. If $x + y = 10$ and $x - y = 4$, what is $x$?

**Answers**

1. $5x - 10 = 3x + 8$, so $2x = 18$ and $x = 9$.
2. $y = -2x + 4$, so the slope is $-2$.
3. Add the equations: $2x = 14$, so $x = 7$.

If one of these felt slow, go back to its lesson before you take the quiz.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: ONE,
      prompt: md`If $3x + 7 = 25$, what is the value of $6x - 4$?`,
      choices: ['$6$', '$28$', '$32$', '$36$'],
      answer: 'C',
      explanation: md`Subtract 7 and divide by 3 to get $x = 6$. Then $6(6) - 4 = 32$.`,
    },
    {
      skill: ONE,
      prompt: md`What value of $x$ is the solution to $4(x - 3) = 2x + 10$?`,
      choices: ['$11$', '$6.5$', '$3.5$', '$-1$'],
      answer: 'A',
      explanation: md`Distribute to get $4x - 12 = 2x + 10$. Then $2x = 22$, so $x = 11$. Remember to multiply the 3 by 4 as well.`,
    },
    {
      skill: ONE,
      prompt: md`In the equation $5x + 9 = ax + 2$, $a$ is a constant. If the equation has no solution, what is the value of $a$?`,
      choices: ['$-5$', '$2$', '$9$', '$5$'],
      answer: 'D',
      explanation: md`There is no solution when the $x$-terms match but the constants do not. Since $9 \ne 2$, the equation has no solution when $a = 5$.`,
    },
    {
      skill: ONE,
      prompt: md`A climbing gym charges a one-time fee of \$40 plus \$25 per month. Priya has paid the gym \$265 in total. For how many months has she been a member?`,
      choices: ['$7$', '$9$', '$10$', '$12$'],
      answer: 'B',
      explanation: md`Solve $40 + 25m = 265$. Subtract 40 to get $25m = 225$, so $m = 9$.`,
    },
    {
      skill: ONE,
      prompt: md`If $\frac{2x}{3} - 5 = 7$, what is the value of $x$?`,
      choices: ['$3$', '$8$', '$12$', '$18$'],
      answer: 'D',
      explanation: md`Add 5 to get $\frac{2x}{3} = 12$. Multiply by 3 to get $2x = 36$, so $x = 18$.`,
    },
    {
      skill: ONE,
      prompt: md`How many solutions does the equation $2(3x + 4) = 6x + 8$ have?`,
      choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
      answer: 'D',
      explanation: md`The left side becomes $6x + 8$, the same as the right side. The equation is true for every value of $x$.`,
    },
    {
      skill: FUNC,
      prompt: md`The function $f$ is defined by $f(x) = -2x + 9$. What is the value of $f(4)$?`,
      choices: ['$1$', '$7$', '$11$', '$17$'],
      answer: 'A',
      explanation: md`$f(4) = -2(4) + 9 = -8 + 9 = 1$.`,
    },
    {
      skill: FUNC,
      prompt: md`For the linear function $f$, $f(2) = 7$ and $f(5) = 19$. Which equation defines $f$?`,
      choices: ['$f(x) = 3x + 1$', '$f(x) = 4x - 1$', '$f(x) = 4x + 1$', '$f(x) = 12x - 17$'],
      answer: 'B',
      explanation: md`The slope is $\frac{19 - 7}{5 - 2} = 4$. Using $f(2) = 7$, $4(2) + b = 7$ gives $b = -1$.`,
    },
    {
      skill: FUNC,
      prompt: md`The function $h(t) = 30 - 1.5t$ gives the height, in centimeters, of a candle $t$ hours after it is lit. What is the best interpretation of $1.5$ in this context?`,
      choices: [
        'The height of the candle when it is lit, in centimeters',
        'The number of hours until the candle burns out',
        'The number of centimeters the candle shrinks each hour',
        'The height of the candle after one hour, in centimeters',
      ],
      answer: 'C',
      explanation: md`The slope is $-1.5$, so the height falls by 1.5 centimeters for every hour that passes. The starting height is 30.`,
    },
    {
      skill: FUNC,
      prompt: md`In the $xy$-plane, the graph of the linear function $f$ passes through $(0, 12)$ and $(6, 0)$. What is the value of $f(10)$?`,
      choices: ['$-20$', '$-8$', '$2$', '$8$'],
      answer: 'B',
      explanation: md`The slope is $\frac{0 - 12}{6 - 0} = -2$, so $f(x) = -2x + 12$ and $f(10) = -20 + 12 = -8$.`,
    },
    {
      skill: FUNC,
      prompt: md`A printing shop uses the function $C(n) = 18n + 150$ to find the cost, in dollars, of an order of $n$ shirts. How many shirts are in an order that costs \$870?`,
      choices: ['$40$', '$48$', '$57$', '$720$'],
      answer: 'A',
      explanation: md`Solve $18n + 150 = 870$. Then $18n = 720$, so $n = 40$.`,
    },
    {
      skill: FUNC,
      prompt: md`If $f(x) = 3x - 8$ and $g(x) = f(x) + 5$, what is the $y$-intercept of the graph of $y = g(x)$ in the $xy$-plane?`,
      choices: ['$(0, -13)$', '$(0, -8)$', '$(0, -3)$', '$(0, 5)$'],
      answer: 'C',
      explanation: md`$g(x) = 3x - 8 + 5 = 3x - 3$. When $x = 0$, $y = -3$.`,
    },
    {
      skill: TWO,
      prompt: md`What is the slope of the graph of $4x - 2y = 10$ in the $xy$-plane?`,
      choices: ['$-5$', '$-2$', '$\\frac{1}{2}$', '$2$'],
      answer: 'D',
      explanation: md`Solve for $y$: $-2y = -4x + 10$, so $y = 2x - 5$. The slope is 2.`,
    },
    {
      skill: TWO,
      prompt: md`Line $p$ is defined by $y = \frac{3}{4}x + 2$. Line $q$ is perpendicular to line $p$ in the $xy$-plane. What is the slope of line $q$?`,
      choices: ['$-\\frac{4}{3}$', '$-\\frac{3}{4}$', '$\\frac{3}{4}$', '$\\frac{4}{3}$'],
      answer: 'A',
      explanation: md`Perpendicular slopes are negative reciprocals. Flip $\frac{3}{4}$ and change its sign to get $-\frac{4}{3}$.`,
    },
    {
      skill: TWO,
      prompt: md`A theater sold $a$ adult tickets for \$8 each and $c$ child tickets for \$5 each, for a total of \$310. If it sold 20 adult tickets, how many child tickets did it sell?`,
      choices: ['$24$', '$30$', '$42$', '$62$'],
      answer: 'B',
      explanation: md`The equation is $8a + 5c = 310$. With $a = 20$, $160 + 5c = 310$, so $5c = 150$ and $c = 30$.`,
    },
    {
      skill: TWO,
      prompt: md`Which equation defines the line that passes through $(1, 5)$ and $(3, -1)$ in the $xy$-plane?`,
      choices: ['$y = 3x + 2$', '$y = -3x + 5$', '$y = -3x + 8$', '$y = -\\frac{1}{3}x + \\frac{16}{3}$'],
      answer: 'C',
      explanation: md`The slope is $\frac{-1 - 5}{3 - 1} = -3$. Using $(1, 5)$, $5 = -3(1) + b$ gives $b = 8$.`,
    },
    {
      skill: SYS,
      prompt: md`The solution to the system below is $(x, y)$. What is the value of $xy$?

$$
\begin{aligned} x + y &= 12 \\ x - y &= 4 \end{aligned}
$$`,
      choices: ['$8$', '$32$', '$36$', '$48$'],
      answer: 'B',
      explanation: md`Add the equations to get $2x = 16$, so $x = 8$ and $y = 4$. Then $xy = 32$.`,
    },
    {
      skill: SYS,
      prompt: md`The solution to the system below is $(x, y)$. What is the value of $y$?

$$
\begin{aligned} 2x + 3y &= 16 \\ y &= 2x \end{aligned}
$$`,
      choices: ['$2$', '$3.2$', '$4$', '$8$'],
      answer: 'C',
      explanation: md`Substitute $2x$ for $y$: $2x + 6x = 16$, so $x = 2$ and $y = 2(2) = 4$.`,
    },
    {
      skill: SYS,
      prompt: md`In the system below, $k$ is a constant. If the system has infinitely many solutions, what is the value of $k$?

$$
\begin{aligned} 3x - 6y &= 12 \\ x - 2y &= k \end{aligned}
$$`,
      choices: ['$4$', '$6$', '$12$', '$36$'],
      answer: 'A',
      explanation: md`Both equations must describe the same line. Dividing the first by 3 gives $x - 2y = 4$, so $k = 4$.`,
    },
    {
      skill: SYS,
      prompt: md`A truck carries small boxes that weigh 4 kilograms each and large boxes that weigh 7 kilograms each. It carries 15 boxes with a total weight of 81 kilograms. How many large boxes does it carry?`,
      choices: ['$5$', '$6$', '$8$', '$7$'],
      answer: 'D',
      explanation: md`Use $s + l = 15$ and $4s + 7l = 81$. Substitute $s = 15 - l$: $60 + 3l = 81$, so $l = 7$. The 8 is the number of small boxes.`,
    },
  ],
};
