import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Ratios, rates, proportional relationships, and units';
const SKILL_2 = 'Percentages';
const SKILL_3 = 'Two-variable data: models and scatterplots';

export const ratiosModule: SeedModule = {
  title: '3.8 Review: Ratios, percentages and data models',
  formerTitle: 'Ratios, percentages and data models',
  body: md`## What you will learn

These questions rarely need hard algebra. They reward careful setup: knowing what each number means, keeping units in order, and answering the exact question asked.

### 1. Ratios

A ratio compares parts. If the ratio of cats to dogs is $3:4$, then for every 3 cats there are 4 dogs.

**Part to part or part to whole?** In a $3:4$ ratio there are $3 + 4 = 7$ parts in total. So cats are $\frac{3}{7}$ of all the animals, not $\frac{3}{4}$.

**Worked example.** A trail mix uses nuts and raisins in the ratio $5:2$ by weight. How many grams of raisins are in 420 grams of the mix?

1. Total parts: $5 + 2 = 7$.
2. One part: $420 \div 7 = 60$ grams.
3. Raisins: $2 \times 60 = 120$ grams.

### 2. Proportions and rates

Two quantities are **proportional** if one is always the same multiple of the other: $y = kx$. Find $k$ first, then use it.

You can also set two ratios equal and cross-multiply. Keep the same units in the same place:

$$
\frac{3 \text{ cups}}{8 \text{ servings}} = \frac{x \text{ cups}}{20 \text{ servings}}
$$

Then $8x = 60$, so $x = 7.5$ cups.

### 3. Converting units

Multiply by fractions that equal 1, and arrange them so the units you do not want cancel.

**Worked example.** Convert 90 kilometers per hour to meters per second.

$$
\frac{90 \text{ km}}{1 \text{ hr}} \times \frac{1000 \text{ m}}{1 \text{ km}} \times \frac{1 \text{ hr}}{3600 \text{ s}} = 25 \text{ m/s}
$$

**Square and cubic units** need the conversion more than once. One yard is 3 feet, so one *square* yard is $3 \times 3 = 9$ square feet, and one *cubic* yard is $27$ cubic feet.

### 4. Percentages

Turn every percent change into a **multiplier**:

- 30% more: multiply by 1.30
- 30% less: multiply by 0.70
- 30% of: multiply by 0.30

**Percent change** always compares with the **original** amount:

$$
\text{percent change} = \frac{\text{new} - \text{original}}{\text{original}} \times 100
$$

**Working backward.** If a price after a 20% discount is \$52, do not add 20% to \$52. The \$52 is 80% of the original price, so solve $0.80p = 52$. The original price was \$65.

**Several changes in a row.** Multiply the multipliers. A 10% rise followed by a 10% fall gives $1.10 \times 0.90 = 0.99$. That is a 1% decrease, not zero change.

> **Strategy:** if a percentage question gives no starting amount, use 100. It makes every step easy to read.

### 5. Scatterplots and lines of best fit

A scatterplot shows pairs of measurements. A **line of best fit** summarizes the pattern.

Describe a pattern with three words:

- **Direction:** positive (both rise together) or negative (one rises as the other falls)
- **Shape:** linear or curved
- **Strength:** strong (points close to the line) or weak (points spread out)

**Reading the equation.** Suppose $y = 1.8x + 12$ predicts a plant's height in centimeters after $x$ weeks.

- The slope, 1.8, is the **predicted** growth per week.
- The intercept, 12, is the predicted height at week 0.

**Predicted and actual values.** The line gives the predicted value. The dot gives the actual value. If a plant is 32 centimeters tall at week 10, the line predicts $1.8(10) + 12 = 30$, so the plant is 2 centimeters taller than predicted.

### 6. Linear or exponential?

Check how the outputs change for equal steps in $x$:

- Same **difference** each time: linear
- Same **ratio** each time: exponential

For 40, 50, 60, 70, the difference is always 10, so it is linear. For 40, 60, 90, 135, each value is 1.5 times the one before, so it is exponential.

### 7. Limits of a model

A model is only trustworthy **inside the range of the data** used to make it. A line built from children aged 2 to 10 can say nothing reliable about adults of 40.

Also remember that a pattern between two things does not prove that one **causes** the other.

### Common traps

- Using a part-to-part ratio as a fraction of the whole
- Converting square units with the plain conversion
- Taking a percent of the new amount instead of the original
- Adding percent changes instead of multiplying

### Before the quiz

1. Find the multiplier for a 12% decrease. *(Answer: 0.88)*
2. In a $2:3$ ratio, what fraction of the total is the first part? *(Answer: $\frac{2}{5}$)*
3. Say whether 5, 10, 20, 40 is linear or exponential. *(Exponential)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`A painter mixes blue paint and white paint in the ratio $3:5$ to make 40 liters of light blue paint. How many liters of blue paint does the painter use?`,
      choices: [
        md`$13$`,
        md`$15$`,
        md`$24$`,
        md`$25$`,
      ],
      answer: 'B',
      explanation: md`There are $3 + 5 = 8$ parts, so each part is $40 \div 8 = 5$ liters. Blue is 3 parts, or 15 liters. The choice 24 uses $\frac{3}{5}$ of 40, but $\frac{3}{5}$ compares blue with white, not with the total.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A cyclist travels at a constant speed of 54 kilometers per hour. What is this speed in meters per second? (1 kilometer = 1,000 meters)',
      choices: [
        md`$15$`,
        md`$0.9$`,
        md`$90$`,
        md`$194.4$`,
      ],
      answer: 'A',
      explanation: md`There are 3,600 seconds in an hour: $\frac{54 \times 1000}{3600} = 15$. The choice 0.9 is the speed in kilometers per minute.`,
    },
    {
      skill: SKILL_1,
      prompt: 'On a map, 2 centimeters represents an actual distance of 15 kilometers. Two towns are 7 centimeters apart on the map. What is the actual distance between the towns, in kilometers?',
      choices: [
        md`$20$`,
        md`$45$`,
        md`$52.5$`,
        md`$105$`,
      ],
      answer: 'C',
      explanation: md`Each centimeter represents $15 \div 2 = 7.5$ kilometers, so 7 centimeters represents $7 \times 7.5 = 52.5$ kilometers.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A metal has a density of 2.7 grams per cubic centimeter. What is the mass, in grams, of a block of this metal with a volume of 40 cubic centimeters?',
      choices: [
        md`$14.8$`,
        md`$108$`,
        md`$42.7$`,
        md`$67.5$`,
      ],
      answer: 'B',
      explanation: md`Each cubic centimeter has a mass of 2.7 grams, so 40 of them have a mass of $2.7 \times 40 = 108$ grams. Dividing 40 by 2.7 gives 14.8, but the units do not work out to grams.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A carpet has an area of 12 square yards. What is the area of the carpet in square feet? (1 yard = 3 feet)',
      choices: [
        md`$4$`,
        md`$108$`,
        md`$36$`,
        md`$144$`,
      ],
      answer: 'B',
      explanation: md`One square yard is $3 \times 3 = 9$ square feet, so the area is $12 \times 9 = 108$ square feet. The choice 36 multiplies by 3 only once.`,
    },
    {
      skill: SKILL_1,
      prompt: 'Printer A prints 240 pages in 8 minutes. Printer B prints 150 pages in 6 minutes. Working at these constant rates at the same time, how many pages do the two printers print in 10 minutes?',
      choices: [
        md`$550$`,
        md`$275$`,
        md`$390$`,
        md`$650$`,
      ],
      answer: 'A',
      explanation: md`Printer A prints $240 \div 8 = 30$ pages per minute and Printer B prints $150 \div 6 = 25$. Together they print 55 pages per minute, or 550 in 10 minutes.`,
    },
    {
      skill: SKILL_1,
      prompt: md`The variable $y$ is directly proportional to $x$. When $x = 4.5$, $y = 18$. What is the value of $y$ when $x = 7$?`,
      choices: [
        md`$1.75$`,
        md`$28$`,
        md`$20.5$`,
        md`$25$`,
      ],
      answer: 'B',
      explanation: md`Since $y = kx$, $k = 18 \div 4.5 = 4$. When $x = 7$, $y = 4 \times 7 = 28$. The choice 20.5 adds 2.5 to $y$, but proportional quantities change by multiplying.`,
    },
    {
      skill: SKILL_2,
      prompt: md`A jacket is on sale for \$63 after a 30% discount. What was the price of the jacket before the discount, in dollars?`,
      choices: [
        md`$44.10$`,
        md`$81.90$`,
        md`$93.00$`,
        md`$90.00$`,
      ],
      answer: 'D',
      explanation: md`The sale price is 70% of the original, so $0.70p = 63$ and $p = 90$. The choice 81.90 adds 30% of \$63, but the discount was taken from the original price.`,
    },
    {
      skill: SKILL_2,
      prompt: 'The price of a stock increased by 20% in March and then decreased by 25% in April. What was the overall change in the price over the two months?',
      choices: [
        'A 5% decrease',
        'A 5% increase',
        'A 10% increase',
        'A 10% decrease',
      ],
      answer: 'D',
      explanation: md`Start with 100. After a 20% increase the price is 120. After a 25% decrease it is $120 \times 0.75 = 90$, which is 10% below the start. Adding the two percents gives a 5% decrease, but the second change applies to a larger amount.`,
    },
    {
      skill: SKILL_2,
      prompt: 'A library had 1,250 members last year and has 1,400 members this year. By what percent did the number of members increase?',
      choices: [
        '10.7%',
        '15%',
        '12%',
        '89.3%',
      ],
      answer: 'C',
      explanation: md`The increase is 150. Compare it with the original amount: $\frac{150}{1250} = 0.12$, or 12%. The choice 10.7% divides by the new amount instead.`,
    },
    {
      skill: SKILL_2,
      prompt: 'In a school club, 60% of the members are juniors, and 25% of the juniors play an instrument. If 12 juniors in the club play an instrument, how many members does the club have?',
      choices: [
        md`$80$`,
        md`$20$`,
        md`$48$`,
        md`$72$`,
      ],
      answer: 'A',
      explanation: md`The juniors who play an instrument are $0.60 \times 0.25 = 0.15$ of the club. So $0.15n = 12$ and $n = 80$. The choice 48 is the number of juniors.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The positive number $p$ is 125% of the number $q$. The number $q$ is what percent of $p$?`,
      choices: [
        '25%',
        '75%',
        '80%',
        '120%',
      ],
      answer: 'C',
      explanation: md`Pick $q = 100$, so $p = 125$. Then $\frac{100}{125} = 0.80$, or 80%. The choice 75% comes from subtracting 25%, but the two percents are taken of different amounts.`,
    },
    {
      skill: SKILL_2,
      prompt: md`Rosa puts \$800 in an account that earns 3% interest each year, added at the end of the year. She makes no other deposits or withdrawals. How much is in the account at the end of 2 years?`,
      choices: [
        md`\$824.00`,
        md`\$848.00`,
        md`\$872.00`,
        md`\$848.72`,
      ],
      answer: 'D',
      explanation: md`Multiply by 1.03 twice: $800 \times 1.03^2 = 848.72$. The choice \$848.00 adds 3% of \$800 both times, but in the second year the interest is also paid on the first year's interest.`,
    },
    {
      skill: SKILL_2,
      prompt: 'A baker mixes 200 grams of a flour blend that is 35% rye with 300 grams of a flour blend that is 10% rye. What percent of the final mixture is rye?',
      choices: [
        '22.5%',
        '25%',
        '45%',
        '20%',
      ],
      answer: 'D',
      explanation: md`The rye is $0.35(200) + 0.10(300) = 70 + 30 = 100$ grams out of 500 grams, which is 20%. The choice 22.5% averages the two percents, but the amounts are not equal.`,
    },
    {
      skill: SKILL_3,
      prompt: md`A teacher used the line of best fit $y = 2.4x + 31$ to predict a student's test score, $y$, from the number of hours the student studied, $x$. One student studied for 15 hours and scored 72. How many points higher than predicted was the student's score?`,
      choices: [
        md`$5$`,
        md`$3$`,
        md`$9$`,
        md`$36$`,
      ],
      answer: 'A',
      explanation: md`The predicted score is $2.4(15) + 31 = 67$. The actual score was 72, which is $72 - 67 = 5$ points higher.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The line of best fit for a set of data is $y = 0.8x + 14$, where $x$ is the age of a tree in years and $y$ is its height in feet. What is the best interpretation of 0.8 in this context?`,
      choices: [
        'For each additional foot of height, the predicted age increases by 0.8 years.',
        'The predicted height of a tree when it is planted is 0.8 feet.',
        'For each additional year of age, the predicted height increases by 0.8 feet.',
        'Every tree in the data grew exactly 0.8 feet each year.',
      ],
      answer: 'C',
      explanation: md`The slope is the predicted change in $y$ (height) when $x$ (age) goes up by 1. It is a prediction from the overall pattern, so it does not say that every tree grew exactly that much.`,
    },
    {
      skill: SKILL_3,
      prompt: 'A scatterplot shows the outdoor temperature and the number of cups of hot soup sold on 40 days. As the temperature rises, the number of cups sold falls, and the points lie close to a straight line. Which phrase best describes the relationship?',
      choices: [
        'A weak negative linear relationship',
        'A strong negative linear relationship',
        'A strong positive linear relationship',
        'No relationship',
      ],
      answer: 'B',
      explanation: 'One quantity falls as the other rises, so the direction is negative. The points lie close to a line, so the relationship is strong and linear.',
    },
    {
      skill: SKILL_3,
      prompt: md`The table shows the number of views of a video at the end of each day.

$$
\begin{array}{|c|c|c|c|c|} \hline \text{Day} & 0 & 1 & 2 & 3 \\ \hline \text{Views} & 200 & 240 & 288 & 345.6 \\ \hline \end{array}
$$

The value for day 3 is an estimate. Which type of function best models the views over time?`,
      choices: [
        'Exponential growth of 40% per day',
        'Linear growth of 40 views per day',
        'Exponential growth of 20% per day',
        'Linear growth of 48 views per day',
      ],
      answer: 'C',
      explanation: md`Compare each value with the one before: $\frac{240}{200} = 1.2$, $\frac{288}{240} = 1.2$ and $\frac{345.6}{288} = 1.2$. A constant ratio of 1.2 means exponential growth of 20% per day. The differences (40, 48, 57.6) are not constant, so it is not linear.`,
    },
    {
      skill: SKILL_3,
      prompt: md`A scatterplot contains the points $(1, 48)$, $(3, 41)$, $(5, 35)$, $(7, 29)$ and $(9, 22)$. Which equation is closest to the line of best fit?`,
      choices: [
        md`$y = 51 - 3.2x$`,
        md`$y = 51 + 3.2x$`,
        md`$y = 48 - 0.3x$`,
        md`$y = 22 - 3.2x$`,
      ],
      answer: 'A',
      explanation: md`From $x = 1$ to $x = 9$ the points fall by 26, which is about 3.2 per step, so the slope is near $-3.2$. Going back one step from $(1, 48)$ gives a $y$-intercept near 51.`,
    },
    {
      skill: SKILL_3,
      prompt: "A biologist used measurements of trees between 2 and 12 years old to make a linear model that predicts a tree's height from its age. Why might the model give a poor prediction for a 60-year-old tree?",
      choices: [
        'A linear model cannot have height as one of its variables.',
        'A linear model can predict only the ages of trees, not their heights.',
        'The model can be used only for the exact trees that were measured.',
        'The age of 60 years is far outside the range of the data used to make the model.',
      ],
      answer: 'D',
      explanation: 'A model is reliable only inside the range of its data. Nothing in the data shows whether trees keep growing at the same rate up to age 60.',
    },
  ],
};
