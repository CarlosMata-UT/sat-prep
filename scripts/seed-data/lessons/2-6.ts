import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Nonlinear functions';

export const lesson2_6: SeedModule = {
  title: '2.6 Exponential functions',
  body: md`## What you will learn

Some things don't grow by adding. Bacteria double, money earns interest on its interest, and the value of a car falls by a percentage each year. These changes **multiply** by the same number each step, and they are described by exponential functions.

By the end of this lesson you will be able to:

- tell linear change from exponential change
- write an exponential function from a story or a table
- handle questions where the time units are changed

### The idea

$$
f(x) = a \cdot b^x
$$

- $a$ is the **starting value**, the output when $x = 0$. That is because $b^0 = 1$.
- $b$ is the **growth factor**, the number you multiply by each time $x$ goes up by 1.

If $b$ is greater than 1, the function grows. If $b$ is between 0 and 1, it shrinks.

### Linear or exponential?

Look at how the output changes over **equal steps**.

- **Same amount added** each step: linear.
- **Same factor multiplied** each step: exponential.

$$
\begin{array}{|c|c|c|c|c|}
\hline
x & 0 & 1 & 2 & 3 \\
\hline
\text{Linear} & 5 & 8 & 11 & 14 \\
\hline
\text{Exponential} & 5 & 15 & 45 & 135 \\
\hline
\end{array}
$$

In words: "increases by 20 people a year" is linear, and "increases by 20% a year" is exponential.

### Step by step: from a percent to a growth factor

1. Write the percent as a decimal: 6% is 0.06.
2. **Growth:** add it to 1. So $b = 1 + 0.06 = 1.06$.
3. **Decay:** subtract it from 1. So $b = 1 - 0.06 = 0.94$.

Why 1? The 1 stands for the whole amount you already have. You keep 100% and then add or lose 6%.

### Worked example 1: a story

*A town has 12,000 people, and its population grows by 3% each year. Write a function for the population after $t$ years, and find it after 2 years.*

1. Starting value: $a = 12{,}000$.
2. Growth factor: $b = 1.03$.
3. $P(t) = 12{,}000(1.03)^t$.
4. $P(2) = 12{,}000(1.0609) \approx 12{,}731$.

### Worked example 2: a table

$$
\begin{array}{|c|c|c|c|}
\hline
x & 0 & 1 & 2 \\
\hline
f(x) & 80 & 20 & 5 \\
\hline
\end{array}
$$

1. The value at $x = 0$ is 80, so $a = 80$.
2. Divide each output by the one before it: $\frac{20}{80} = \frac{1}{4}$ and $\frac{5}{20} = \frac{1}{4}$.
3. $f(x) = 80\left(\frac{1}{4}\right)^x$.

### Time units: "every 5 hours"

When something happens once every $k$ units of time, the exponent is $\dfrac{t}{k}$. It counts **how many times** the change has happened.

### Worked example 3

*A sample of 300 bacteria doubles every 5 hours. How many bacteria are there after 15 hours?*

1. The function is $N(t) = 300(2)^{\frac{t}{5}}$, with $t$ in hours.
2. After 15 hours, the exponent is $\frac{15}{5} = 3$. It has doubled 3 times.
3. $300 \cdot 2^3 = 2{,}400$.

### Worked example 4: interpreting

*The function $V(t) = 24{,}000(0.85)^t$ gives a car's value, in dollars, $t$ years after it was bought.*

- **24,000** is the price when it was bought.
- **0.85** means the car **keeps** 85% of its value each year, so it **loses** 15% each year.

Saying "the car loses 85% a year" is the classic wrong answer.

### Worked example 5: a harder question

*The function $f(t) = 500(1.44)^{\frac{t}{2}}$ models an account balance, with $t$ in years. By what percent does the balance grow each **year**?*

1. Right now, the factor 1.44 applies every 2 years.
2. Use $(1.44)^{\frac{t}{2}} = \left(1.44^{\frac{1}{2}}\right)^t$.
3. $\sqrt{1.44} = 1.2$, so $f(t) = 500(1.2)^t$.
4. The balance grows 20% each year.

Half of 44% is 22%, which is wrong. Percent growth compounds, so you need the square root, not half.

### Graphs

The graph of $y = a \cdot b^x$ crosses the $y$-axis at $(0, a)$. It gets closer and closer to the $x$-axis on one side but never touches it. If a number is added, as in $y = 3 \cdot 2^x + 4$, the whole graph moves up 4. Now the $y$-intercept is $3 + 4 = 7$, and the graph levels off near $y = 4$.

### Common traps

- **Using 0.06 instead of 1.06** as the growth factor.
- **Using 1.3 for 3%.** That would be 30%.
- **Multiplying $a$ and $b$ first.** In $5 \cdot 2^3$, do the power first: $5 \cdot 8 = 40$, not $10^3$.
- **Ignoring the time unit** in the exponent.

### Try it yourself

1. Write the growth factor for a 12% decrease.
2. If $f(x) = 6 \cdot 3^x$, what is $f(2)$?
3. A \$200 deposit triples every 10 years. What is it worth after 20 years?

**Answers**

1. $1 - 0.12 = 0.88$.
2. $6 \cdot 9 = 54$.
3. It triples twice: $200 \cdot 3^2 = 1{,}800$ dollars.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The function $f$ is defined by $f(x) = 4 \cdot 3^x$. What is the value of $f(2)$?`,
      choices: [
        '$24$',
        '$144$',
        '$12$',
        '$36$',
      ],
      answer: 'D',
      explanation: md`Do the power first: $3^2 = 9$. Then $4 \cdot 9 = 36$. The choice 144 comes from multiplying 4 and 3 first.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the $y$-intercept of the graph of $y = 7(2)^x$ in the $xy$-plane?',
      choices: [
        '$(0, 14)$',
        '$(0, 7)$',
        '$(0, 2)$',
        '$(0, 1)$',
      ],
      answer: 'B',
      explanation: 'When $x = 0$, $2^0 = 1$, so $y = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'A town of 8,000 people grows by 5% each year. Which function gives the population $P$ after $t$ years?',
      choices: [
        '$P(t) = 8{,}000(1.05)^t$',
        '$P(t) = 8{,}000(0.05)^t$',
        '$P(t) = 8{,}000(1.5)^t$',
        '$P(t) = 8{,}000 + 0.05t$',
      ],
      answer: 'A',
      explanation: 'Growth of 5% means multiplying by $1 + 0.05 = 1.05$ each year.',
    },
    {
      skill: SKILL,
      prompt: md`A laptop that cost \$1,200 loses 20% of its value each year. What is its value, in dollars, after 2 years?`,
      choices: [
        '$720$',
        '$48$',
        '$768$',
        '$960$',
      ],
      answer: 'C',
      explanation: md`Multiply by 0.8 twice: $1{,}200 \cdot 0.64 = 768$. The choice 720 takes off 40% at once, but the second 20% is taken from a smaller value.`,
    },
    {
      skill: SKILL,
      prompt: md`The table shows some values of the exponential function $f$.

$$
\begin{array}{|c|c|c|c|}
\hline
x & 0 & 1 & 2 \\
\hline
f(x) & 3 & 12 & 48 \\
\hline
\end{array}
$$

Which equation defines $f$?`,
      choices: [
        '$f(x) = 4(3)^x$',
        '$f(x) = 9x + 3$',
        '$f(x) = 12^x$',
        '$f(x) = 3(4)^x$',
      ],
      answer: 'D',
      explanation: 'The output at $x = 0$ is 3, and each output is 4 times the one before.',
    },
    {
      skill: SKILL,
      prompt: 'Which situation is best modeled by an exponential function?',
      choices: [
        'A lake loses 400 gallons of water each month.',
        md`A worker earns \$18 for each hour of work.`,
        'A lake loses 4% of its water each month.',
        'A candle burns down 2 centimeters each hour.',
      ],
      answer: 'C',
      explanation: 'Losing the same **percent** each month multiplies by the same factor, 0.96. The other choices change by the same amount each step, so they are linear.',
    },
    {
      skill: SKILL,
      prompt: 'The function $V(t) = 18{,}000(0.88)^t$ gives the value of a boat, in dollars, $t$ years after it was bought. By what percent does the value decrease each year?',
      choices: [
        '88%',
        '12%',
        '1.2%',
        '8.8%',
      ],
      answer: 'B',
      explanation: md`The boat keeps 88% of its value each year, so it loses $100\% - 88\% = 12\%$.`,
    },
    {
      skill: SKILL,
      prompt: 'A culture starts with 50 bacteria and doubles every 3 hours. How many bacteria are there after 12 hours?',
      choices: [
        '$400$',
        '$800$',
        '$600$',
        '$1200$',
      ],
      answer: 'B',
      explanation: md`In 12 hours it doubles $\frac{12}{3} = 4$ times: $50 \cdot 2^4 = 800$.`,
    },
    {
      skill: SKILL,
      prompt: 'A culture starts with 90 cells and triples every 8 hours. Which function gives the number of cells after $t$ hours?',
      choices: [
        '$N(t) = 90(3)^{8t}$',
        md`$N(t) = 90(3)^{\frac{t}{8}}$`,
        md`$N(t) = 90(8)^{\frac{t}{3}}$`,
        '$N(t) = 270t + 8$',
      ],
      answer: 'B',
      explanation: md`The exponent counts how many times the number has tripled. That happens once every 8 hours, so the count is $\frac{t}{8}$.`,
    },
    {
      skill: SKILL,
      prompt: 'The function $f(x) = 250(1.08)^x$ models an account balance, in dollars, $x$ years after it was opened. What is the best interpretation of 250 in this context?',
      choices: [
        'The amount added to the account each year',
        'The balance after 1 year',
        'The balance when the account was opened',
        'The total interest earned',
      ],
      answer: 'C',
      explanation: 'When $x = 0$, $(1.08)^0 = 1$, so $f(0) = 250$. That is the starting balance.',
    },
    {
      skill: SKILL,
      prompt: md`For the function $f(x) = a \cdot b^x$, $f(0) = 5$ and $f(1) = 30$, where $a$ and $b$ are constants. What is the value of $f(2)$?`,
      choices: [
        '$180$',
        '$55$',
        '$60$',
        '$150$',
      ],
      answer: 'A',
      explanation: md`$a = 5$ and $5b = 30$, so $b = 6$. Then $f(2) = 30 \cdot 6 = 180$.`,
    },
    {
      skill: SKILL,
      prompt: md`What is the $y$-intercept of the graph of $y = 5 \cdot 2^x - 3$ in the $xy$-plane?`,
      choices: [
        '$(0, 5)$',
        '$(0, 2)$',
        '$(0, -3)$',
        '$(0, 7)$',
      ],
      answer: 'B',
      explanation: md`When $x = 0$, $y = 5 \cdot 1 - 3 = 2$.`,
    },
    {
      skill: SKILL,
      prompt: 'A radioactive sample has a mass of 160 grams, and half of it decays every 6 days. What is its mass, in grams, after 18 days?',
      choices: [
        '$20$',
        '$40$',
        '$53$',
        '$80$',
      ],
      answer: 'A',
      explanation: md`In 18 days it halves $\frac{18}{6} = 3$ times: $160 \to 80 \to 40 \to 20$.`,
    },
    {
      skill: SKILL,
      prompt: md`The function $f(t) = 400(1.21)^{\frac{t}{2}}$ models the number of users of an app $t$ months after launch. By what percent does the number of users increase each month?`,
      choices: [
        '10%',
        '21%',
        '10.5%',
        '42%',
      ],
      answer: 'A',
      explanation: md`The factor for one month is $1.21^{\frac{1}{2}} = \sqrt{1.21} = 1.1$, which is an increase of 10%.`,
    },
    {
      skill: SKILL,
      prompt: md`Plan A adds \$50 to a \$500 account each year. Plan B increases a \$500 account by 10% each year. How much more money, in dollars, is in the Plan B account after 2 years?`,
      choices: [
        '$5$',
        '$0$',
        '$50$',
        '$10$',
      ],
      answer: 'A',
      explanation: md`Plan A: $500 + 2(50) = 600$. Plan B: $500(1.1)^2 = 605$. The difference is \$5.`,
    },
    {
      skill: SKILL,
      prompt: 'For $f(x) = 2^x$, which expression is equivalent to $f(x + 3)$?',
      choices: [
        md`$6 \cdot 2^x$`,
        '$2^x + 8$',
        '$2^x + 3$',
        md`$8 \cdot 2^x$`,
      ],
      answer: 'D',
      explanation: md`$2^{x + 3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.`,
    },
    {
      skill: SKILL,
      prompt: md`The value of a painting is \$3,000 today and is expected to double every 7 years. What is its expected value, in dollars, 21 years from now?`,
      choices: [
        '$18000$',
        '$9000$',
        '$24000$',
        '$63000$',
      ],
      answer: 'C',
      explanation: md`It doubles $\frac{21}{7} = 3$ times: $3{,}000 \cdot 8 = 24{,}000$.`,
    },
    {
      skill: SKILL,
      prompt: md`The function $f(x) = 64 \cdot b^x$ has $f(3) = 27$, where $b$ is a positive constant. What is the value of $b$?`,
      choices: [
        md`$\frac{27}{64}$`,
        md`$\frac{4}{3}$`,
        md`$\frac{9}{64}$`,
        md`$\frac{3}{4}$`,
      ],
      answer: 'D',
      explanation: md`$64b^3 = 27$, so $b^3 = \frac{27}{64}$. The cube root is $\frac{3}{4}$.`,
    },
    {
      skill: SKILL,
      prompt: md`The function $f(d) = 30(4)^{\frac{d}{10}}$ gives the number of insects in a tank after $d$ days. Which statement is the best interpretation?`,
      choices: [
        'The number of insects is multiplied by 10 every 4 days.',
        'The number of insects goes up by 4 every 10 days.',
        'The number of insects is multiplied by 4 every day.',
        'The number of insects is multiplied by 4 every 10 days.',
      ],
      answer: 'D',
      explanation: 'When $d$ goes up by 10, the exponent goes up by 1, and the number is multiplied by 4 once more.',
    },
    {
      skill: SKILL,
      prompt: 'Which function has a graph that is always decreasing in the $xy$-plane?',
      choices: [
        '$f(x) = 0.4(9)^x$',
        '$f(x) = 9(1.4)^x$',
        '$f(x) = 9(0.4)^x$',
        '$f(x) = 0.9(4)^x$',
      ],
      answer: 'C',
      explanation: "The function shrinks only when the base, the number raised to $x$, is between 0 and 1. That is 0.4 in the first function. A small number in front doesn't make it decrease.",
    },
  ],
};
