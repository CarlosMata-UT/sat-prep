import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Ratios, rates, proportional relationships, and units';

export const lesson3_1: SeedModule = {
  title: '3.1 Ratios, rates and units',
  body: md`## What you will learn

Recipes, maps, speeds and prices all compare one amount with another. This lesson gives you one reliable tool, the proportion, and one reliable check, the units.

By the end of this lesson you will be able to:

- use ratios to find parts and totals
- work with unit rates and proportional relationships
- convert units, including square units and rates

### Ratios

A ratio compares amounts. If a class has 3 dogs for every 2 cats, the ratio of dogs to cats is $3:2$, or $\frac{3}{2}$.

Two things to keep apart:

- **Part to part:** dogs to cats is $3:2$.
- **Part to whole:** dogs to all pets is $3:5$, because $3 + 2 = 5$.

### Worked example 1: splitting a total

*Red and blue marbles are in the ratio $4:7$. There are 132 marbles. How many are blue?*

1. Add the parts: $4 + 7 = 11$.
2. Find the size of one part: $132 \div 11 = 12$.
3. Blue is 7 parts: $7 \cdot 12 = 84$.

Check: red is 48, and $48 + 84 = 132$.

### Step by step: proportions

1. Write the two things you are comparing, **with units**.
2. Set up two equal fractions. Keep the same unit on top in both.
3. Cross-multiply and solve.
4. Ask whether the answer is a sensible size.

### Worked example 2

*A printer makes 45 pages in 2 minutes. How many minutes does it need for 360 pages?*

$$
\frac{45 \text{ pages}}{2 \text{ min}} = \frac{360 \text{ pages}}{x \text{ min}}
$$

Cross-multiply: $45x = 720$, so $x = 16$ minutes.

### Unit rates

A unit rate is an amount for **one** of something: miles per hour, dollars per pound. Divide to find it. "Per" means "divided by".

If 5 pounds of rice cost \$8.50, the unit rate is $8.50 \div 5 = 1.70$ dollars per pound.

A **proportional relationship** has the form $y = kx$, where $k$ is the unit rate. Its graph is a line through $(0, 0)$.

### Converting units

Multiply by fractions that equal 1, and arrange them so the units you don't want cancel.

### Worked example 3: converting a rate

*A car travels at 72 kilometers per hour. What is its speed in meters per second?*

$$
\frac{72 \text{ km}}{1 \text{ h}} \cdot \frac{1{,}000 \text{ m}}{1 \text{ km}} \cdot \frac{1 \text{ h}}{3{,}600 \text{ s}} = \frac{72{,}000}{3{,}600} = 20 \text{ m/s}
$$

Kilometers cancel and hours cancel. Meters and seconds are left, exactly as asked. If the units don't cancel, turn a fraction upside down.

### Worked example 4: square units

*A floor has an area of 5 square yards. What is its area in square feet? (1 yard = 3 feet)*

One square yard is a square that measures 3 feet by 3 feet, which is **9** square feet. So the area is $5 \cdot 9 = 45$ square feet.

For **square** units, square the conversion number. For **cubic** units, cube it.

### Worked example 5: a harder question

*A pump fills a 540-gallon tank in 45 minutes. At this rate, how many hours does it take to fill a 2,880-gallon tank?*

1. Unit rate: $540 \div 45 = 12$ gallons per minute.
2. Time: $2{,}880 \div 12 = 240$ minutes.
3. The question wants **hours**: $240 \div 60 = 4$ hours.

### Scale

On a map with a scale of 1 inch to 25 miles, 3.2 inches stands for $3.2 \cdot 25 = 80$ miles. It is just another proportion.

### Common traps

- **Using part to part when you need part to whole.**
- **Flipping one side of a proportion.** Write the units to prevent this.
- **Using 3 instead of 9** for square yards to square feet.
- **Answering in minutes** when the question asks for hours.

### Try it yourself

1. Flour and sugar are in the ratio $5:2$. How much flour goes with 6 cups of sugar?
2. Convert 90 feet per minute to inches per second. (1 foot = 12 inches)
3. A 12-ounce can costs \$1.80. What is the price per ounce?

**Answers**

1. $\frac{5}{2} = \frac{x}{6}$, so $x = 15$ cups.
2. $90 \cdot 12 = 1{,}080$ inches per minute. Divide by 60 to get 18 inches per second.
3. $1.80 \div 12 = 0.15$, or 15 cents.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'The ratio of boys to girls in a club is $3:5$. If there are 24 boys, how many girls are there?',
      choices: [
        '$40$',
        '$15$',
        '$64$',
        '$26$',
      ],
      answer: 'A',
      explanation: md`$\frac{3}{5} = \frac{24}{g}$, so $3g = 120$ and $g = 40$.`,
    },
    {
      skill: SKILL,
      prompt: 'A car uses 6 gallons of gas to travel 192 miles. At this rate, how many miles can it travel on 10 gallons?',
      choices: [
        '$196$',
        '$115.2$',
        '$1920$',
        '$320$',
      ],
      answer: 'D',
      explanation: md`The unit rate is $192 \div 6 = 32$ miles per gallon. Then $32 \cdot 10 = 320$.`,
    },
    {
      skill: SKILL,
      prompt: 'How many inches are in 7.5 feet? (1 foot = 12 inches)',
      choices: [
        '$19.5$',
        '$90$',
        '$84$',
        '$0.625$',
      ],
      answer: 'B',
      explanation: md`Each foot has 12 inches: $7.5 \cdot 12 = 90$.`,
    },
    {
      skill: SKILL,
      prompt: md`Four pounds of apples cost \$7. At this rate, what is the cost of 10 pounds, in dollars?`,
      choices: [
        '$13$',
        '$5.71$',
        '$70$',
        '$17.50$',
      ],
      answer: 'D',
      explanation: md`The unit price is $7 \div 4 = 1.75$ dollars per pound. Then $1.75 \cdot 10 = 17.50$.`,
    },
    {
      skill: SKILL,
      prompt: 'The ratio of flour to butter in a recipe is $8:3$ by weight. The dough has 55 ounces of flour and butter in all. How many ounces of butter are in the dough?',
      choices: [
        '$40$',
        '$15$',
        '$20.6$',
        '$5$',
      ],
      answer: 'B',
      explanation: md`There are 11 parts, so each part is $55 \div 11 = 5$ ounces. Butter is $3 \cdot 5 = 15$ ounces. The choice 40 is the flour.`,
    },
    {
      skill: SKILL,
      prompt: 'The variable $y$ is proportional to $x$. When $x = 8$, $y = 20$. What is the value of $y$ when $x = 14$?',
      choices: [
        '$26$',
        '$5.6$',
        '$280$',
        '$35$',
      ],
      answer: 'D',
      explanation: md`The constant is $k = \frac{20}{8} = 2.5$, so $y = 2.5(14) = 35$.`,
    },
    {
      skill: SKILL,
      prompt: 'A machine fills 18 bottles every 5 seconds. How many bottles does it fill in 2 minutes?',
      choices: [
        '$36$',
        '$216$',
        '$432$',
        '$180$',
      ],
      answer: 'C',
      explanation: md`Two minutes is 120 seconds, which is $\frac{120}{5} = 24$ groups of 5 seconds. Then $24 \cdot 18 = 432$.`,
    },
    {
      skill: SKILL,
      prompt: 'On a map, 1 centimeter represents 40 kilometers. Two cities are 340 kilometers apart. How far apart are they on the map, in centimeters?',
      choices: [
        '$8.5$',
        '$13600$',
        '$300$',
        '$7.5$',
      ],
      answer: 'A',
      explanation: md`Divide the real distance by 40: $340 \div 40 = 8.5$.`,
    },
    {
      skill: SKILL,
      prompt: 'A cyclist rides at 18 miles per hour. How many miles does the cyclist ride in 40 minutes?',
      choices: [
        '$12$',
        '$27$',
        '$720$',
        '$7.2$',
      ],
      answer: 'A',
      explanation: md`40 minutes is $\frac{40}{60} = \frac{2}{3}$ of an hour. Then $18 \cdot \frac{2}{3} = 12$.`,
    },
    {
      skill: SKILL,
      prompt: 'A rectangular rug has an area of 8 square yards. What is its area in square feet? (1 yard = 3 feet)',
      choices: [
        '$24$',
        '$48$',
        '$72$',
        '$11$',
      ],
      answer: 'C',
      explanation: md`One square yard is $3 \cdot 3 = 9$ square feet, so the area is $8 \cdot 9 = 72$ square feet.`,
    },
    {
      skill: SKILL,
      prompt: 'A train travels at 90 kilometers per hour. What is its speed in meters per second? (1 kilometer = 1,000 meters)',
      choices: [
        '$1500$',
        '$25$',
        '$324$',
        '$2.5$',
      ],
      answer: 'B',
      explanation: md`$\frac{90 \cdot 1{,}000}{3{,}600} = 25$ meters per second.`,
    },
    {
      skill: SKILL,
      prompt: md`A store sells a 20-ounce box of cereal for \$4.60 and a 32-ounce box for \$6.72. How much less does the larger box cost per ounce, in cents?`,
      choices: [
        '$21$',
        '$23$',
        '$2$',
        '$12$',
      ],
      answer: 'C',
      explanation: md`The small box costs $460 \div 20 = 23$ cents per ounce. The large box costs $672 \div 32 = 21$ cents per ounce. The difference is 2 cents.`,
    },
    {
      skill: SKILL,
      prompt: 'In a survey, the ratio of people who prefer tea to people who prefer coffee is $4:9$. What fraction of the people in the survey prefer tea, if everyone chose one of the two?',
      choices: [
        md`$\frac{4}{9}$`,
        md`$\frac{5}{9}$`,
        md`$\frac{9}{13}$`,
        md`$\frac{4}{13}$`,
      ],
      answer: 'D',
      explanation: 'There are $4 + 9 = 13$ parts in all, and tea is 4 of them.',
    },
    {
      skill: SKILL,
      prompt: 'A container holds 2.5 cubic feet of sand. How many cubic inches is this? (1 foot = 12 inches)',
      choices: [
        '$30$',
        '$360$',
        '$4320$',
        '$1728$',
      ],
      answer: 'C',
      explanation: md`One cubic foot is $12 \cdot 12 \cdot 12 = 1{,}728$ cubic inches. Then $2.5 \cdot 1{,}728 = 4{,}320$.`,
    },
    {
      skill: SKILL,
      prompt: 'A faucet leaks 15 milliliters every 4 minutes. How many liters does it leak in 24 hours? (1 liter = 1,000 milliliters)',
      choices: [
        '$0.09$',
        '$5.4$',
        '$54$',
        '$21.6$',
      ],
      answer: 'B',
      explanation: md`24 hours is 1,440 minutes, which is 360 groups of 4 minutes. Then $360 \cdot 15 = 5{,}400$ milliliters, or 5.4 liters.`,
    },
    {
      skill: SKILL,
      prompt: 'The ratio of $a$ to $b$ is $2:3$, and the ratio of $b$ to $c$ is $6:7$. What is the ratio of $a$ to $c$?',
      choices: [
        '$2:7$',
        '$3:7$',
        '$4:7$',
        '$1:2$',
      ],
      answer: 'C',
      explanation: 'Make $b$ match: $2:3$ is the same as $4:6$. Now $a:b:c = 4:6:7$, so $a:c = 4:7$.',
    },
    {
      skill: SKILL,
      prompt: 'Six workers can paint 9 rooms in a day. If every worker paints at the same rate, how many workers are needed to paint 24 rooms in a day?',
      choices: [
        '$16$',
        '$36$',
        '$21$',
        '$15$',
      ],
      answer: 'A',
      explanation: md`Each worker paints $\frac{9}{6} = 1.5$ rooms a day. Then $24 \div 1.5 = 16$.`,
    },
    {
      skill: SKILL,
      prompt: 'A paint mixture uses 3 parts blue to 1 part white. An artist has 7 cups of blue and 2 cups of white. If the artist makes as much of the mixture as possible, how many cups of blue are left over?',
      choices: [
        '$0$',
        '$1$',
        '$5$',
        '$4$',
      ],
      answer: 'B',
      explanation: md`Two cups of white need $2 \cdot 3 = 6$ cups of blue. That leaves $7 - 6 = 1$ cup.`,
    },
    {
      skill: SKILL,
      prompt: 'An object has a mass of 270 grams and a volume of 100 cubic centimeters. Density is mass divided by volume. What is the mass, in grams, of a piece of the same material with a volume of 35 cubic centimeters?',
      choices: [
        '$94.5$',
        '$771.4$',
        '$12.96$',
        '$205$',
      ],
      answer: 'A',
      explanation: md`The density is $270 \div 100 = 2.7$ grams per cubic centimeter. Then $2.7 \cdot 35 = 94.5$.`,
    },
    {
      skill: SKILL,
      prompt: 'Nadia drives 60 miles at 40 miles per hour and then 60 miles at 60 miles per hour. What is her average speed for the whole trip, in miles per hour?',
      choices: [
        '$50$',
        '$52$',
        '$45$',
        '$48$',
      ],
      answer: 'D',
      explanation: md`Average speed is total distance divided by total time. The time is $1.5 + 1 = 2.5$ hours, and $120 \div 2.5 = 48$. Averaging 40 and 60 is wrong because she spends longer at the slower speed.`,
    },
  ],
};
