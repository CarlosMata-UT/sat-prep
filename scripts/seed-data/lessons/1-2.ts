import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Linear functions';

export const lesson1_2: SeedModule = {
  title: '1.2 Linear functions',
  body: md`## What you will learn

A linear function describes something that changes by **the same amount every step**: a taxi fare that rises by \$3 a mile, or a candle that shrinks 2 centimeters an hour. These are some of the most common questions on SAT Math.

By the end of this lesson you will be able to:

- read and use function notation
- find the slope and starting value from a table, two points or a story
- explain what each number in a function means

### The idea

$$
f(x) = mx + b
$$

- $x$ is the **input**, and $f(x)$ is the **output**.
- $m$ is the **slope**: how much the output changes when the input goes up by 1.
- $b$ is the **starting value**: the output when the input is 0. On a graph it is the $y$-intercept.

The notation $f(4)$ does not mean $f$ times 4. It means "the output when the input is 4". So $f(4) = 10$ is the point $(4, 10)$.

### Step by step: finding a linear function

1. **Write down two points.** They may come from a table, a graph or a sentence.
2. **Find the slope:** $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.
3. **Put the slope and one point** into $y = mx + b$.
4. **Solve for $b$.**
5. **Check** with the other point.

### Worked example 1: from two values

*For the linear function $f$, $f(2) = 11$ and $f(6) = 23$. Find $f(x)$.*

1. The points are $(2, 11)$ and $(6, 23)$.
2. The slope is $\frac{23 - 11}{6 - 2} = \frac{12}{4} = 3$.
3. Use $(2, 11)$: $11 = 3(2) + b$.
4. So $b = 5$ and $f(x) = 3x + 5$.
5. Check: $f(6) = 18 + 5 = 23$. Correct.

### Worked example 2: from a table

$$
\begin{array}{|c|c|c|c|}
\hline
x & 0 & 3 & 6 \\
\hline
g(x) & 20 & 14 & 8 \\
\hline
\end{array}
$$

The output at $x = 0$ is 20, so $b = 20$. When $x$ goes up by 3, $g(x)$ goes down by 6, so the slope is $\frac{-6}{3} = -2$.

$$
g(x) = -2x + 20
$$

The table jumps by 3, not by 1. Always divide by the change in $x$.

### Worked example 3: what does the number mean?

*The function $W(t) = 240 - 8t$ gives the amount of water in a tank, in gallons, $t$ minutes after a drain opens.*

- **240** is the output when $t = 0$: the tank starts with 240 gallons.
- **8** is the amount of change per minute, and the minus sign means it goes down: the tank loses 8 gallons each minute.
- **$W(5) = 200$** means that after 5 minutes the tank holds 200 gallons.
- **The tank is empty** when $W(t) = 0$. Solve $240 - 8t = 0$ to get $t = 30$ minutes.

For "best interpretation" questions, say the units out loud. The slope always has the form "output units **per** input unit".

### Worked example 4: working backward

*If $h(x) = 4x - 7$ and $h(a) = 21$, what is $a$?*

Here 21 is the **output**, so set the whole rule equal to it: $4a - 7 = 21$. Then $4a = 28$ and $a = 7$.

Compare that with $h(21)$, where 21 is the input: $4(21) - 7 = 77$. Reading which number is which is half the work.

### Worked example 5: a harder question

*A gym's total membership cost is a linear function of the number of months. The cost is \$170 for 4 months and \$320 for 9 months. What is the one-time joining fee?*

1. The points are $(4, 170)$ and $(9, 320)$.
2. The slope is $\frac{320 - 170}{9 - 4} = \frac{150}{5} = 30$, so each month costs \$30.
3. The joining fee is the cost at 0 months, which is $b$.
4. Solve $170 = 30(4) + b$ to get $b = 50$.

The fee is \$50. Notice that \$170 divided by 4 is not the monthly cost, because the fee is mixed in. Always use the **change** between two points.

### Common traps

- **Flipping the slope.** The change in output goes on top.
- **Assuming the first number given is $b$.** The value of $b$ is the output when the input is exactly 0. If a story starts at week 2, you have to work back.
- **Mixing up input and output** in $f(a) = 21$.
- **Losing the minus sign** when a quantity is going down.

### Try it yourself

1. If $f(x) = -3x + 10$, what is $f(-2)$?
2. A plant is 9 cm tall at week 2 and 15 cm tall at week 5. It grows at a constant rate. How tall was it at week 0?
3. A taxi ride of $d$ miles costs $C(d) = 4 + 2.5d$ dollars. What does 2.5 mean?

**Answers**

1. $-3(-2) + 10 = 6 + 10 = 16$.
2. The slope is $\frac{15 - 9}{5 - 2} = 2$ cm per week. Going back 2 weeks from 9 cm gives $9 - 4 = 5$ cm.
3. The fare rises by \$2.50 for each mile.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'The function $f$ is defined by $f(x) = 6x - 13$. What is the value of $f(5)$?',
      choices: [
        '$3$',
        '$30$',
        '$43$',
        '$17$',
      ],
      answer: 'D',
      explanation: '$f(5) = 6(5) - 13 = 30 - 13 = 17$.',
    },
    {
      skill: SKILL,
      prompt: 'The function $g$ is defined by $g(x) = 15 - 4x$. What is the value of $g(-3)$?',
      choices: [
        '$3$',
        '$27$',
        '$12$',
        '$-27$',
      ],
      answer: 'B',
      explanation: '$g(-3) = 15 - 4(-3) = 15 + 12 = 27$.',
    },
    {
      skill: SKILL,
      prompt: 'The function $h$ is defined by $h(x) = 5x + 8$. For what value of $x$ does $h(x) = 43$?',
      choices: [
        '$7$',
        '$35$',
        '$10.2$',
        '$223$',
      ],
      answer: 'A',
      explanation: 'Here 43 is the output. Solve $5x + 8 = 43$ to get $5x = 35$ and $x = 7$. The choice 223 is $h(43)$.',
    },
    {
      skill: SKILL,
      prompt: 'For the linear function $f$, $f(1) = 9$ and $f(4) = 24$. What is the slope of the graph of $y = f(x)$ in the $xy$-plane?',
      choices: [
        '$5$',
        '$15$',
        '$3$',
        md`$\frac{1}{5}$`,
      ],
      answer: 'A',
      explanation: md`The slope is $\frac{24 - 9}{4 - 1} = \frac{15}{3} = 5$.`,
    },
    {
      skill: SKILL,
      prompt: 'For the linear function $f$, $f(3) = 2$ and $f(7) = 14$. Which equation defines $f$?',
      choices: [
        '$f(x) = 3x + 2$',
        '$f(x) = 12x - 34$',
        '$f(x) = 4x - 10$',
        '$f(x) = 3x - 7$',
      ],
      answer: 'D',
      explanation: md`The slope is $\frac{14 - 2}{7 - 3} = 3$. Using $f(3) = 2$, $9 + b = 2$ gives $b = -7$.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows some values of the linear function $f$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 0 & 2 & 4 \\
\hline
f(x) & 7 & 17 & 27 \\
\hline
\end{array}
$$

Which equation defines $f$?`,
      choices: [
        '$f(x) = 10x + 7$',
        '$f(x) = 7x + 5$',
        '$f(x) = 2x + 7$',
        '$f(x) = 5x + 7$',
      ],
      answer: 'D',
      explanation: md`When $x = 0$ the output is 7, so $b = 7$. The output rises by 10 when $x$ rises by 2, so the slope is $\frac{10}{2} = 5$.`,
    },
    {
      skill: SKILL,
      prompt: md`A phone company charges \$30 a month plus \$8 for each gigabyte of data. Which function gives the monthly cost $C$, in dollars, for $g$ gigabytes?`,
      choices: [
        '$C(g) = 30g + 8$',
        '$C(g) = 38g$',
        '$C(g) = 8g + 30$',
        '$C(g) = 30 - 8g$',
      ],
      answer: 'C',
      explanation: md`The cost rises by \$8 per gigabyte, so 8 multiplies $g$. The \$30 is charged even when $g = 0$.`,
    },
    {
      skill: SKILL,
      prompt: 'The function $H(t) = 6 + 2.5t$ gives the height, in inches, of a plant $t$ weeks after it was bought. What is the best interpretation of 6 in this context?',
      choices: [
        'The plant grows 6 inches each week.',
        'The plant was bought 6 weeks ago.',
        'The plant was 6 inches tall when it was bought.',
        'The plant will stop growing after 6 weeks.',
      ],
      answer: 'C',
      explanation: 'The number 6 is the output when $t = 0$, which is the moment the plant was bought. The growth rate is 2.5 inches per week.',
    },
    {
      skill: SKILL,
      prompt: "The function $P(n) = 12n - 900$ gives a club's profit, in dollars, from selling $n$ calendars. What is the best interpretation of 12 in this context?",
      choices: [
        'The club sold 12 calendars.',
        md`The club spent \$12 before selling any calendars.`,
        md`The profit rises by \$12 for each calendar sold.`,
        'The club must sell 12 calendars to break even.',
      ],
      answer: 'C',
      explanation: '12 is the slope, so the output (profit in dollars) rises by 12 for each additional calendar.',
    },
    {
      skill: SKILL,
      prompt: 'The function $W(t) = 540 - 18t$ gives the amount of water in a tank, in liters, $t$ minutes after a drain opens. How many minutes does it take for the tank to empty?',
      choices: [
        '$18$',
        '$522$',
        '$30$',
        '$36$',
      ],
      answer: 'C',
      explanation: 'The tank is empty when $W(t) = 0$. Solve $540 = 18t$ to get $t = 30$.',
    },
    {
      skill: SKILL,
      prompt: 'A candle is 14 centimeters tall after burning for 2 hours and 9 centimeters tall after burning for 4 hours. If it burns at a constant rate, how tall was the candle, in centimeters, when it was lit?',
      choices: [
        '$16.5$',
        '$14$',
        '$23$',
        '$19$',
      ],
      answer: 'D',
      explanation: md`The candle loses $\frac{14 - 9}{4 - 2} = 2.5$ centimeters per hour. Two hours before it was 14 centimeters tall, it was $14 + 2(2.5) = 19$ centimeters tall.`,
    },
    {
      skill: SKILL,
      prompt: md`In the $xy$-plane, the graph of the linear function $f$ has a slope of $-\frac{1}{2}$ and passes through $(6, 1)$. What is the value of $f(0)$?`,
      choices: [
        '$4$',
        '$-2$',
        '$1$',
        '$13$',
      ],
      answer: 'A',
      explanation: md`Use $y = -\frac{1}{2}x + b$ with the point $(6, 1)$: $1 = -3 + b$, so $b = 4$. That is $f(0)$.`,
    },
    {
      skill: SKILL,
      prompt: 'The linear function $f$ is defined by $f(x) = cx + 4$, where $c$ is a constant. If $f(3) = 19$, what is the value of $f(5)$?',
      choices: [
        '$5$',
        '$29$',
        '$25$',
        '$31$',
      ],
      answer: 'B',
      explanation: 'From $3c + 4 = 19$, $c = 5$. Then $f(5) = 25 + 4 = 29$. The choice 5 is the value of $c$.',
    },
    {
      skill: SKILL,
      prompt: 'If $f(x) = 2x + 3$ and $g(x) = f(x) - 9$, what is the value of $g(4)$?',
      choices: [
        '$11$',
        '$2$',
        '$-1$',
        '$20$',
      ],
      answer: 'B',
      explanation: '$f(4) = 11$, so $g(4) = 11 - 9 = 2$.',
    },
    {
      skill: SKILL,
      prompt: 'If $f(x) = 3x - 1$, which expression is equivalent to $f(x + 2)$?',
      choices: [
        '$3x + 5$',
        '$3x + 1$',
        '$3x + 2$',
        '$5x - 1$',
      ],
      answer: 'A',
      explanation: 'Replace $x$ with the whole expression $x + 2$: $3(x + 2) - 1 = 3x + 6 - 1 = 3x + 5$.',
    },
    {
      skill: SKILL,
      prompt: "A hiker's elevation changes at a constant rate. It is 1,200 feet after 1 hour and 2,700 feet after 3 hours. Which function gives the elevation $E$, in feet, after $t$ hours?",
      choices: [
        '$E(t) = 750t + 1{,}200$',
        '$E(t) = 750t + 450$',
        '$E(t) = 1{,}500t - 300$',
        '$E(t) = 900t + 300$',
      ],
      answer: 'B',
      explanation: md`The slope is $\frac{2{,}700 - 1{,}200}{3 - 1} = 750$. Using 1,200 feet at 1 hour, $750 + b = 1{,}200$, so $b = 450$. Note that 1,200 is the value at 1 hour, not at the start.`,
    },
    {
      skill: SKILL,
      prompt: 'The linear function $f$ satisfies $f(x + 1) = f(x) - 6$ for every value of $x$, and $f(0) = 50$. What is the value of $f(7)$?',
      choices: [
        '$44$',
        '$8$',
        '$43$',
        '$92$',
      ],
      answer: 'B',
      explanation: 'Each time $x$ goes up by 1, the output falls by 6, so the slope is $-6$. Then $f(7) = 50 - 42 = 8$.',
    },
    {
      skill: SKILL,
      prompt: md`The function $F(c) = \frac{9}{5}c + 32$ converts a temperature of $c$ degrees Celsius to degrees Fahrenheit. If a temperature rises by 10 degrees Celsius, by how many degrees Fahrenheit does it rise?`,
      choices: [
        '$50$',
        '$10$',
        '$42$',
        '$18$',
      ],
      answer: 'D',
      explanation: md`Only the slope matters for a change: $\frac{9}{5}(10) = 18$. The choice 50 comes from adding 32, which is the starting value and does not affect a change.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows some values of the linear function $g$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 2 & 5 & k \\
\hline
g(x) & 10 & 4 & -6 \\
\hline
\end{array}
$$

What is the value of $k$?`,
      choices: [
        '$10$',
        '$8$',
        '$7$',
        '$26$',
      ],
      answer: 'A',
      explanation: md`The slope is $\frac{4 - 10}{5 - 2} = -2$. From 4 to $-6$ the output falls by 10, so $x$ rises by 5. That gives $k = 5 + 5 = 10$.`,
    },
    {
      skill: SKILL,
      prompt: 'In the $xy$-plane, the graph of the linear function $f$ passes through $(a, 8)$ and $(a + 3, 29)$, where $a$ is a constant. What is the slope of the graph?',
      choices: [
        '$21$',
        '$3$',
        '$7$',
        md`$\frac{1}{7}$`,
      ],
      answer: 'C',
      explanation: md`The change in $y$ is $29 - 8 = 21$. The change in $x$ is $(a + 3) - a = 3$. The slope is $\frac{21}{3} = 7$.`,
    },
  ],
};
