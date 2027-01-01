import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Two-variable data: models and scatterplots';

export const lesson3_4: SeedModule = {
  title: '3.4 Scatterplots and models',
  body: md`## What you will learn

Do taller people have larger feet? Does more practice mean fewer mistakes? To answer questions like these, you collect **two** numbers for each person or thing and look for a pattern. This lesson shows you how to describe the pattern, use a line to predict, and judge how good the prediction is.

By the end of this lesson you will be able to:

- describe the direction and strength of a pattern
- use and interpret a line of best fit
- compare an actual value with a predicted value
- choose between a linear and an exponential model

### Reading a scatterplot

Each dot is one person or thing. Its position shows two numbers, $x$ and $y$.

- **Positive association:** as $x$ goes up, $y$ tends to go up.
- **Negative association:** as $x$ goes up, $y$ tends to go down.
- **No association:** the dots form a shapeless cloud.

The pattern is **strong** if the dots lie close to a line or curve, and **weak** if they are widely scattered.

### The line of best fit

A line of best fit runs through the middle of the dots. It gives a **predicted** $y$ for any $x$. Most real dots are a little above or below it.

Its equation works like any linear function, but the words change slightly:

- The **slope** is the predicted change in $y$ when $x$ goes up by 1.
- The **$y$-intercept** is the predicted $y$ when $x = 0$.

Include the word "predicted" or "about" when you interpret them, because real values vary.

### Step by step: interpreting a model

1. Name what $x$ measures, with its unit.
2. Name what $y$ measures, with its unit.
3. For the slope, say: "For each extra [one $x$ unit], the predicted [$y$] changes by [slope]."
4. For the intercept, say: "When [$x$] is 0, the predicted [$y$] is [intercept]."
5. Ask whether $x = 0$ makes sense. A car that weighs 0 pounds does not.

### Worked example 1: predicting

*The line of best fit $y = 6.5x + 48$ relates hours of study, $x$, to test score, $y$. What score does it predict for 4 hours?*

$y = 6.5(4) + 48 = 26 + 48 = 74$.

The slope means that each extra hour of study goes with a predicted 6.5 more points.

### Worked example 2: actual and predicted

*A student studied for 4 hours and scored 79. How does this compare with the prediction?*

The prediction is 74. The actual score is $79 - 74 = 5$ points **higher**. On the graph, this dot lies 5 units **above** the line.

- Dot above the line: the actual value is greater than predicted.
- Dot below the line: the actual value is less than predicted.

### Worked example 3: finding the line

*A line of best fit passes through $(2, 50)$ and $(10, 34)$. What is its equation?*

1. Slope: $\dfrac{34 - 50}{10 - 2} = \dfrac{-16}{8} = -2$.
2. Use $(2, 50)$: $50 = -2(2) + b$, so $b = 54$.
3. $y = -2x + 54$.

If the question gives only a graph, choose two points **on the line**, not two dots.

### Linear or exponential model?

- If $y$ changes by about the **same amount** for equal steps in $x$, use a linear model.
- If $y$ changes by about the **same percent**, use an exponential model. The dots curve.

### Worked example 4

*Values of $y$ for $x = 0, 1, 2, 3$ are about 100, 149, 226 and 337. Which model fits?*

The differences are 49, 77 and 111, which are not equal. The ratios are about 1.5 each time. So an exponential model fits: $y \approx 100(1.5)^x$.

### Worked example 5: a harder question

*A model based on trees aged 5 to 30 years predicts that a tree is $1.4a + 3$ feet tall at age $a$. Why might it be a poor way to predict the height of a 200-year-old tree?*

The model gives $1.4(200) + 3 = 283$ feet. But 200 is far outside the ages in the data. Trees may slow down or stop growing, and the data can't show that. Predicting far outside the data is called **extrapolation**, and it is not reliable.

### Association is not cause

Ice cream sales and sunburns rise together, but ice cream doesn't cause sunburn. Hot weather raises both. A scatterplot alone never proves that one thing **causes** the other.

### Common traps

- **Reading a dot when the question asks about the line**, or the other way around.
- **Subtracting in the wrong order.** Use actual minus predicted.
- **Ignoring the axis scale.** Axes may not start at 0, so the line may not meet the left edge at the $y$-intercept.
- **Claiming a cause.**

### Try it yourself

1. A line of best fit is $y = -0.8x + 30$. What does it predict when $x = 10$?
2. The actual value at $x = 10$ is 19. Is the dot above or below the line?
3. A town's population rises by about 4% a year. Which type of model fits best?

**Answers**

1. $-8 + 30 = 22$.
2. 19 is less than 22, so it is below, by 3.
3. Exponential, because the percent is constant.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'In a scatterplot, $y$ tends to decrease as $x$ increases. Which term describes the association?',
      choices: [
        'Negative',
        'Positive',
        'No association',
        'Exponential growth',
      ],
      answer: 'A',
      explanation: 'When one variable goes up and the other tends to go down, the association is negative.',
    },
    {
      skill: SKILL,
      prompt: 'The line of best fit for a data set is $y = 2.5x + 12$. What value of $y$ does it predict when $x = 8$?',
      choices: [
        '$22.5$',
        '$20$',
        '$116$',
        '$32$',
      ],
      answer: 'D',
      explanation: '$2.5(8) + 12 = 20 + 12 = 32$.',
    },
    {
      skill: SKILL,
      prompt: 'The line of best fit $y = 0.9x + 15$ relates the age of a plant in days, $x$, to its height in centimeters, $y$. What is the best interpretation of 0.9?',
      choices: [
        'The plant was 0.9 centimeters tall at the start.',
        'It takes 0.9 days for the plant to grow 1 centimeter.',
        'For each extra day, the predicted height increases by 0.9 centimeters.',
        'The plant is predicted to be 0.9 centimeters tall after 15 days.',
      ],
      answer: 'C',
      explanation: 'The slope is the predicted change in $y$ (height) when $x$ (days) goes up by 1.',
    },
    {
      skill: SKILL,
      prompt: 'The line of best fit $y = -1{,}200x + 21{,}000$ relates the age of a car in years, $x$, to its price in dollars, $y$. What is the best interpretation of 21,000?',
      choices: [
        'The predicted drop in price each year',
        'The predicted price of a 1-year-old car',
        'The predicted price of a new car',
        'The age at which the price reaches 0',
      ],
      answer: 'C',
      explanation: 'The $y$-intercept is the predicted price when the age is 0 years.',
    },
    {
      skill: SKILL,
      prompt: 'A line of best fit predicts that a 6-year-old tree is 14 feet tall. The actual tree is 11.5 feet tall. Which statement is true?',
      choices: [
        'The tree is 2.5 feet taller than predicted.',
        'The tree is 2.5 feet shorter than predicted.',
        'The point for the tree lies above the line.',
        'The point for the tree lies on the line.',
      ],
      answer: 'B',
      explanation: 'Actual minus predicted is $11.5 - 14 = -2.5$, so the tree is shorter and its point is below the line.',
    },
    {
      skill: SKILL,
      prompt: 'A line of best fit passes through the points $(0, 5)$ and $(4, 17)$. Which equation defines the line?',
      choices: [
        '$y = 4x + 5$',
        '$y = 3x + 5$',
        '$y = 5x + 3$',
        '$y = 12x + 5$',
      ],
      answer: 'B',
      explanation: md`The slope is $\frac{17 - 5}{4} = 3$, and the $y$-intercept is 5.`,
    },
    {
      skill: SKILL,
      prompt: 'Which table shows data that are best modeled by an exponential function, for $x = 0, 1, 2, 3$?',
      choices: [
        '$y = 10, 20, 41, 79$',
        '$y = 10, 20, 31, 40$',
        '$y = 40, 30, 21, 10$',
        '$y = 10, 11, 9, 10$',
      ],
      answer: 'A',
      explanation: 'In the first list, each value is about 2 times the one before. In the others, the values change by about the same amount each time or barely change.',
    },
    {
      skill: SKILL,
      prompt: 'The line of best fit for a data set is $y = 3.2x + 10$. For which point is the actual value of $y$ greater than the predicted value?',
      choices: [
        '$(5, 26)$',
        '$(10, 40)$',
        '$(5, 28)$',
        '$(10, 42)$',
      ],
      answer: 'C',
      explanation: 'At $x = 5$, the prediction is 26, and 28 is greater. At $x = 10$, the prediction is 42, so 40 is less and 42 is equal.',
    },
    {
      skill: SKILL,
      prompt: 'A scatterplot shows a strong positive association between the number of firefighters at a fire and the damage the fire causes. Which conclusion is best supported?',
      choices: [
        'Firefighters cause fire damage.',
        'Sending fewer firefighters would reduce damage.',
        'The number of firefighters has no connection with damage.',
        'Fires with more firefighters tend to have more damage.',
      ],
      answer: 'D',
      explanation: 'The data show only that the two go together. Larger fires probably lead to both more firefighters and more damage.',
    },
    {
      skill: SKILL,
      prompt: md`The line of best fit $y = 55x + 120$ predicts the cost in dollars, $y$, of a repair that takes $x$ hours. For how many hours does it predict a cost of \$395?`,
      choices: [
        '$7.2$',
        '$5$',
        '$9.4$',
        '$275$',
      ],
      answer: 'B',
      explanation: '$395 = 55x + 120$, so $55x = 275$ and $x = 5$.',
    },
    {
      skill: SKILL,
      prompt: md`The table gives four data points and the line of best fit is $y = 2x + 1$.

$$
\begin{array}{|c|c|c|c|c|}
\hline
x & 1 & 2 & 3 & 4 \\
\hline
y & 3 & 6 & 6 & 9 \\
\hline
\end{array}
$$

For how many of the points is the actual $y$-value equal to the predicted $y$-value?`,
      choices: [
        '$1$',
        '$3$',
        '$4$',
        '$2$',
      ],
      answer: 'D',
      explanation: 'The predictions are 3, 5, 7 and 9. They match at $x = 1$ and $x = 4$.',
    },
    {
      skill: SKILL,
      prompt: 'A model for children aged 2 to 12 predicts height in inches as $h = 2.5a + 30$, where $a$ is age in years. Why is the model not reliable for a 40-year-old?',
      choices: [
        'An age of 40 is far outside the ages used to make the model.',
        'The model gives a negative height for an age of 40.',
        'The model predicts that height decreases with age.',
        'A linear model can never be used to predict height.',
      ],
      answer: 'A',
      explanation: 'The model gives 130 inches at age 40, which is not realistic. The data end at age 12, and people stop growing.',
    },
    {
      skill: SKILL,
      prompt: 'In a scatterplot with $n$ points, all the points lie exactly on a line with a negative slope. Which statement describes the association?',
      choices: [
        'It is weak and negative.',
        'It is strong and positive.',
        'There is no association.',
        'It is strong and negative.',
      ],
      answer: 'D',
      explanation: 'Points that lie exactly on a line have the strongest possible linear association. The negative slope makes it negative.',
    },
    {
      skill: SKILL,
      prompt: 'For a line of best fit, the predicted value of $y$ increases by 9 when $x$ increases by 6. What is the slope of the line?',
      choices: [
        md`$\frac{2}{3}$`,
        '$9$',
        md`$\frac{3}{2}$`,
        '$54$',
      ],
      answer: 'C',
      explanation: md`Slope is the change in $y$ divided by the change in $x$: $\frac{9}{6} = \frac{3}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: 'The exponential model $y = 50(1.2)^x$ predicts the number of visitors to a website $x$ weeks after launch. What is the best interpretation of 1.2?',
      choices: [
        'The predicted number of visitors increases by 20% each week.',
        'The predicted number of visitors increases by 1.2 each week.',
        'The predicted number of visitors increases by 120% each week.',
        'The website had 1.2 visitors at launch.',
      ],
      answer: 'A',
      explanation: 'Multiplying by 1.2 each week means keeping 100% and adding 20%.',
    },
    {
      skill: SKILL,
      prompt: 'The line of best fit for a set of data is $y = -4x + 90$. One data point is $(15, 36)$. What is the actual $y$-value minus the predicted $y$-value?',
      choices: [
        '$6$',
        '$-6$',
        '$30$',
        '$66$',
      ],
      answer: 'A',
      explanation: 'The prediction is $-60 + 90 = 30$. Then $36 - 30 = 6$.',
    },
    {
      skill: SKILL,
      prompt: 'The number of fish in a lake was about 800, 640, 510 and 410 in four years in a row. Which model best fits the data, where $t$ is the number of years after the first count?',
      choices: [
        '$y = 800 - 160t$',
        '$y = 800(0.8)^t$',
        '$y = 800(0.2)^t$',
        '$y = 800(1.25)^t$',
      ],
      answer: 'B',
      explanation: 'Each value is about 0.8 times the one before: $800, 640, 512, 410$. The linear choice gives 320 in the last year, which is too low.',
    },
    {
      skill: SKILL,
      prompt: 'A line of best fit relates the temperature in degrees Fahrenheit, $x$, to daily lemonade sales in dollars, $y$. It passes through $(70, 210)$ and $(90, 330)$. What does it predict for sales, in dollars, at 75 degrees?',
      choices: [
        '$225$',
        '$270$',
        '$216$',
        '$240$',
      ],
      answer: 'D',
      explanation: md`The slope is $\frac{120}{20} = 6$ dollars per degree. From 70 to 75 is 5 degrees, so the prediction is $210 + 30 = 240$.`,
    },
    {
      skill: SKILL,
      prompt: 'In a scatterplot of 12 points with a line of best fit, 7 points are above the line and 3 are below it. For how many points is the predicted value equal to the actual value?',
      choices: [
        '$3$',
        '$5$',
        '$2$',
        '$10$',
      ],
      answer: 'C',
      explanation: 'The remaining points, $12 - 7 - 3 = 2$, lie on the line, where the actual and predicted values are equal.',
    },
    {
      skill: SKILL,
      prompt: 'Researchers find the line of best fit $s = 0.4d + 62$, where $d$ is the number of days of training and $s$ is a speed score. By how many points does the predicted score increase over 30 days of training?',
      choices: [
        '$74$',
        '$12$',
        '$0.4$',
        '$62$',
      ],
      answer: 'B',
      explanation: md`The increase is the slope times the number of days: $0.4 \cdot 30 = 12$. The choice 74 is the predicted score itself on day 30.`,
    },
  ],
};
