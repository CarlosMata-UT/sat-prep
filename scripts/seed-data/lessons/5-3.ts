import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Command of Evidence';

export const lesson5_3: SeedModule = {
  title: '5.3 Command of evidence: data',
  body: md`## What you will learn

On these questions, a short text comes with a table or a graph. You choose the statement that uses the data to complete or support a point. The math is easy. The challenge is that **several choices may be true**, but only one does the job.

By the end of this lesson you will be able to:

- read a table or graph accurately and quickly
- check whether a statement matches the data
- choose the data that fits the exact claim

### Two tests

Every choice must pass two tests, in this order:

1. **Is it true?** Do the numbers match the table?
2. **Does it fit?** Does it support *this* claim and not just the topic?

Most wrong answers pass one test and fail the other.

### Step by step

1. **Read the title and headings** of the table. Know what each number counts, and in what unit.
2. **Read the text and find the claim.** Underline the comparison it makes.
3. **Say what you need:** "I need numbers that show that ___ is greater than ___."
4. **Cross out false choices** by checking them against the table.
5. **Among the true ones**, choose the one that matches your sentence from step 3.

### The table for this lesson

*A park counted visitors on weekdays and weekends.*

$$
\begin{array}{|l|c|c|}
\hline
\text{Season} & \text{Weekday visitors} & \text{Weekend visitors} \\
\hline
\text{Spring} & 120 & 310 \\
\hline
\text{Summer} & 260 & 420 \\
\hline
\text{Fall} & 90 & 380 \\
\hline
\text{Winter} & 40 & 75 \\
\hline
\end{array}
$$

### Worked example 1: true but not useful

*Claim: The park is busier on weekends than on weekdays, whatever the season.*

- "The park had 420 weekend visitors in summer." True, but it gives no weekday number, so it compares nothing.
- "In fall, the park had 90 weekend visitors and 380 weekday visitors." False. The numbers are switched.
- "Summer had more weekday visitors than spring." True, but it compares seasons and not days.
- "Weekend visitors outnumbered weekday visitors in all four seasons, including winter, when there were 75 and 40." True, and it covers the whole claim.

### Worked example 2: "especially"

*Claim: The gap between weekends and weekdays was especially large in fall.*

You need the **difference** in fall, compared with the others.

- Spring: $310 - 120 = 190$
- Summer: $420 - 260 = 160$
- Fall: $380 - 90 = 290$
- Winter: $75 - 40 = 35$

Fall has the largest gap. The best choice gives the two fall numbers or says that the gap was larger than in any other season. "Fall had the fewest weekday visitors" is false, because winter had fewer.

### Worked example 3: weaken

*Claim: Visitors avoid the park in cool seasons. Assume that spring and fall are both cool.*

Weekend visits in fall (380) were almost as high as in summer (420). That weakens the claim. When the question says "weaken", look for the row that **doesn't fit**.

### Reading graphs

- **Bar graph:** compare heights. Check where the scale starts.
- **Line graph:** look at the direction and the steepness. A steep part means fast change.
- **Two lines or colors:** find the key first.

If a value falls between two marks, estimate. The choices are usually far enough apart.

### Worked example 4: a harder question

*A writer claims that summer isn't the best season for every kind of visitor count, because one measure shows that the park depends on weekends **most** in another season.*

"Depends on weekends most" is about a **share**, not a count. Compare weekend visitors with weekday visitors in each season:

- Summer: $\frac{420}{260}$ is about 1.6.
- Fall: $\frac{380}{90}$ is about 4.2.

Fall is the season you need, even though summer has the highest counts. Watch for words such as *share*, *rate*, *per* and *proportion*.

### Common traps

- **Stopping at the first true statement.**
- **Reading the wrong row or column.** Put your finger on it.
- **Mixing up "increased the most" and "was the highest".** The first is about change, and the second is about size.
- **Going beyond the data.** A table shows **what** happened, not **why**.

### Try it yourself

Use the park table.

1. Which season had the smallest difference between weekends and weekdays?
2. True or false: weekday visitors more than doubled from spring to summer.
3. Which numbers would best support "Few people visit in winter"?

**Answers**

1. Winter, with a difference of 35.
2. True. 260 is more than $2 \cdot 120 = 240$.
3. The winter numbers, 40 and 75, next to those of another season, such as 260 and 420 in summer.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Information and ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-information-and-ideas' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`**Average number of minutes spent at each stop on a museum tour**

$$
\begin{array}{|l|c|c|}
\hline
\text{Exhibit} & \text{Adults} & \text{Children} \\
\hline
\text{Fossils} & 6 & 14 \\
\hline
\text{Coins} & 9 & 3 \\
\hline
\text{Maps} & 11 & 5 \\
\hline
\text{Robots} & 7 & 18 \\
\hline
\end{array}
$$

A museum guide says that children and adults are interested in different exhibits.

Which choice most effectively uses data from the table to support the guide's statement?`,
      choices: [
        'Children spent an average of 18 minutes at the robots and 14 minutes at the fossils.',
        'Children spent more time than adults at the robots, while adults spent more time than children at the maps.',
        'Adults spent less time at the fossils than they spent at any of the other three exhibits.',
        'Adults spent more time than children at all four of the exhibits on the tour.',
      ],
      answer: 'B',
      explanation: 'The statement compares two groups, so the data must show both. Choices A and C are true but describe only one group. Choice D is false.',
      formerExplanation: 'The statement compares two groups, so the data must show both. The second and third choices are true but describe only one group. The last is false.',
    },
    {
      skill: SKILL,
      prompt: md`**Average number of minutes spent at each stop on a museum tour**

$$
\begin{array}{|l|c|c|}
\hline
\text{Exhibit} & \text{Adults} & \text{Children} \\
\hline
\text{Fossils} & 6 & 14 \\
\hline
\text{Coins} & 9 & 3 \\
\hline
\text{Maps} & 11 & 5 \\
\hline
\text{Robots} & 7 & 18 \\
\hline
\end{array}
$$

A designer wants to shorten the tour for adults by removing the exhibit where adults spent the **least** time.

According to the table, which exhibit should the designer remove?`,
      choices: [
        'Fossils',
        'Coins',
        'Maps',
        'Robots',
      ],
      answer: 'A',
      explanation: 'Adults spent 6 minutes at the fossils, which is less than 9, 11 and 7. Coins is the lowest for children, not for adults.',
    },
    {
      skill: SKILL,
      prompt: md`**Average number of minutes spent at each stop on a museum tour**

$$
\begin{array}{|l|c|c|}
\hline
\text{Exhibit} & \text{Adults} & \text{Children} \\
\hline
\text{Fossils} & 6 & 14 \\
\hline
\text{Coins} & 9 & 3 \\
\hline
\text{Maps} & 11 & 5 \\
\hline
\text{Robots} & 7 & 18 \\
\hline
\end{array}
$$

Which statement about the table is true?`,
      choices: [
        'Adults spent more time at the robots than they spent at the coins.',
        'Adults and children differed by the same number of minutes at the coins and at the maps.',
        'Children spent more time at the maps than they spent at the fossils.',
        'Children spent less time than adults did at a total of three of the four exhibits on the tour.',
      ],
      answer: 'B',
      explanation: 'At the coins the difference is $9 - 3 = 6$ minutes, and at the maps it is $11 - 5 = 6$ minutes. Children spent less time than adults at only two exhibits.',
    },
    {
      skill: SKILL,
      prompt: md`**Average number of minutes spent at each stop on a museum tour**

$$
\begin{array}{|l|c|c|}
\hline
\text{Exhibit} & \text{Adults} & \text{Children} \\
\hline
\text{Fossils} & 6 & 14 \\
\hline
\text{Coins} & 9 & 3 \\
\hline
\text{Maps} & 11 & 5 \\
\hline
\text{Robots} & 7 & 18 \\
\hline
\end{array}
$$

The museum plans a new area for children and wants to model it on the exhibit where children stayed longer than adults by the largest amount.

According to the table, which exhibit should be the model?`,
      choices: [
        'Fossils',
        'Maps',
        'Robots',
        'Coins',
      ],
      answer: 'C',
      explanation: 'Children stayed 11 minutes longer than adults at the robots ($18 - 7$) and 8 minutes longer at the fossils ($14 - 6$).',
    },
    {
      skill: SKILL,
      prompt: md`**Seeds that sprouted, out of 100 planted**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Soil} & \text{10 days} & \text{20 days} & \text{30 days} \\
\hline
\text{Sand} & 12 & 30 & 41 \\
\hline
\text{Clay} & 4 & 15 & 38 \\
\hline
\text{Compost} & 35 & 72 & 88 \\
\hline
\end{array}
$$

A gardener claims that compost helps seeds sprout **quickly**.

Which choice most effectively uses data from the table to support the gardener's claim?`,
      choices: [
        'After 30 days, 88 seeds had sprouted in compost, compared with only 41 seeds in sand.',
        'After 30 days, nearly as many seeds had sprouted in clay as had sprouted in sand.',
        'After 10 days, 35 seeds had sprouted in compost, compared with 12 in sand and 4 in clay.',
        'Between day 20 and day 30, 16 more seeds sprouted in compost and 23 more in clay.',
      ],
      answer: 'C',
      explanation: '"Quickly" is about the early days. The 10-day numbers show a clear lead for compost at the start.',
    },
    {
      skill: SKILL,
      prompt: md`**Seeds that sprouted, out of 100 planted**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Soil} & \text{10 days} & \text{20 days} & \text{30 days} \\
\hline
\text{Sand} & 12 & 30 & 41 \\
\hline
\text{Clay} & 4 & 15 & 38 \\
\hline
\text{Compost} & 35 & 72 & 88 \\
\hline
\end{array}
$$

A botanist notes that seeds in clay start slowly but nearly catch up with seeds in sand.

Which choice most effectively uses data from the table to support the botanist's point?`,
      choices: [
        'At 10 days, clay had 4 sprouts, the lowest number of any of the three types of soil.',
        "At 10 days, clay had 4 sprouts to sand's 12, but by 30 days it had 38 to sand's 41.",
        'At 30 days, compost had 88 sprouts, more than twice the number in either sand or clay.',
        'At 20 days, clay had 15 sprouts, while sand had 30 and compost had 72 sprouts.',
      ],
      answer: 'B',
      explanation: 'The point has two parts: a slow start and nearly catching up. Only choice B gives both the early and the late numbers for clay and sand.',
      formerExplanation: 'The point has two parts: a slow start and nearly catching up. Only the first choice gives both the early and the late numbers for clay and sand.',
    },
    {
      skill: SKILL,
      prompt: md`**Seeds that sprouted, out of 100 planted**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Soil} & \text{10 days} & \text{20 days} & \text{30 days} \\
\hline
\text{Sand} & 12 & 30 & 41 \\
\hline
\text{Clay} & 4 & 15 & 38 \\
\hline
\text{Compost} & 35 & 72 & 88 \\
\hline
\end{array}
$$

How many more seeds had sprouted in compost than in sand after 20 days?`,
      choices: [
        '23',
        '47',
        '57',
        '42',
      ],
      answer: 'D',
      explanation: 'After 20 days, compost had 72 and sand had 30: $72 - 30 = 42$.',
    },
    {
      skill: SKILL,
      prompt: md`**Seeds that sprouted, out of 100 planted**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Soil} & \text{10 days} & \text{20 days} & \text{30 days} \\
\hline
\text{Sand} & 12 & 30 & 41 \\
\hline
\text{Clay} & 4 & 15 & 38 \\
\hline
\text{Compost} & 35 & 72 & 88 \\
\hline
\end{array}
$$

A student writes, "Seeds in every type of soil did most of their sprouting in the first 10 days."

Which choice most effectively uses data from the table to show that the student is wrong?`,
      choices: [
        'In clay, only 4 of the 38 seeds that sprouted had done so by day 10.',
        'In compost, 88 of the 100 seeds had sprouted by the end of day 30.',
        'In sand, more seeds had sprouted by day 10 than had sprouted in clay by then.',
        'In compost, more seeds had sprouted by day 10 than in sand or clay.',
      ],
      answer: 'A',
      explanation: "The student's claim is about when the sprouting happened. In clay, 34 of the 38 sprouts came after day 10.",
    },
    {
      skill: SKILL,
      prompt: md`**Percentage of residents who used each type of transport**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Transport} & \text{2005} & \text{2015} & \text{2025} \\
\hline
\text{Car} & 61 & 54 & 45 \\
\hline
\text{Bus} & 22 & 23 & 24 \\
\hline
\text{Bicycle} & 5 & 11 & 19 \\
\hline
\text{Walking} & 12 & 12 & 12 \\
\hline
\end{array}
$$

A city planner claims that bicycles have become a much more important way to travel.

Which choice most effectively uses data from the table to support the planner's claim?`,
      choices: [
        'The percentage of residents who used buses rose only from 22 in 2005 to 24 in 2025.',
        'In 2025, a higher percentage of residents used buses than used bicycles.',
        'The percentage of residents who used bicycles rose from 5 in 2005 to 19 in 2025.',
        'In 2005, bicycles were used by a smaller percentage of residents than walking was.',
      ],
      answer: 'C',
      explanation: 'The claim is about growth in bicycle use over time. Only choice C shows that change.',
      formerExplanation: 'The claim is about growth in bicycle use over time. Only the first choice shows that change.',
    },
    {
      skill: SKILL,
      prompt: md`**Percentage of residents who used each type of transport**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Transport} & \text{2005} & \text{2015} & \text{2025} \\
\hline
\text{Car} & 61 & 54 & 45 \\
\hline
\text{Bus} & 22 & 23 & 24 \\
\hline
\text{Bicycle} & 5 & 11 & 19 \\
\hline
\text{Walking} & 12 & 12 & 12 \\
\hline
\end{array}
$$

Which statement about the table is true?`,
      choices: [
        'The percentage of residents who used cars fell by more than half.',
        'Bus use grew more than bicycle use between 2005 and 2025.',
        'The percentage of residents who walked did not change.',
        'In 2015, more residents used bicycles than walked.',
      ],
      answer: 'C',
      explanation: 'Walking stayed at 12. Cars fell from 61 to 45, which is not half. Bicycle use grew by 14 points and bus use by 2. In 2015, bicycles were 11 and walking was 12.',
    },
    {
      skill: SKILL,
      prompt: md`**Percentage of residents who used each type of transport**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Transport} & \text{2005} & \text{2015} & \text{2025} \\
\hline
\text{Car} & 61 & 54 & 45 \\
\hline
\text{Bus} & 22 & 23 & 24 \\
\hline
\text{Bicycle} & 5 & 11 & 19 \\
\hline
\text{Walking} & 12 & 12 & 12 \\
\hline
\end{array}
$$

A reporter writes that people who stopped using cars mostly switched to buses.

Which choice most effectively uses data from the table to weaken the reporter's claim?`,
      choices: [
        'In each of the three years, more residents used cars than used any other transport.',
        'From 2005 to 2025, car use fell by 16 points while bus use rose by only 2 points.',
        'Bus use was higher in 2025 than it had been in either 2005 or 2015.',
        'From 2005 to 2015, car use fell by 7 points and walking stayed at 12 percent.',
      ],
      answer: 'B',
      explanation: 'If most former car users had switched to buses, bus use should have risen by much more than 2 points.',
    },
    {
      skill: SKILL,
      prompt: md`**Percentage of residents who used each type of transport**

$$
\begin{array}{|l|c|c|c|}
\hline
\text{Transport} & \text{2005} & \text{2015} & \text{2025} \\
\hline
\text{Car} & 61 & 54 & 45 \\
\hline
\text{Bus} & 22 & 23 & 24 \\
\hline
\text{Bicycle} & 5 & 11 & 19 \\
\hline
\text{Walking} & 12 & 12 & 12 \\
\hline
\end{array}
$$

The planner says that if each trend continues, one type of transport will soon be used by more residents than buses are.

Which type of transport does the planner most likely have in mind, based on the table?`,
      choices: [
        'Bicycles, because their use has risen quickly to 19 percent',
        'Cars, because their use has fallen to 45 percent',
        'Walking, because its use has stayed at 12 percent',
        'None, because buses already lead every other type',
      ],
      answer: 'A',
      explanation: 'Bicycle use rose 8 points in the last ten years and is now only 5 points below bus use. Cars are already above buses.',
    },
    {
      skill: SKILL,
      prompt: md`**Results for four types of insulation**

$$
\begin{array}{|l|c|c|}
\hline
\text{Material} & \text{Heat lost (watts)} & \text{Cost (dollars)} \\
\hline
\text{Wool} & 40 & 90 \\
\hline
\text{Foam} & 25 & 120 \\
\hline
\text{Paper} & 48 & 35 \\
\hline
\text{Cork} & 33 & 150 \\
\hline
\end{array}
$$

A builder claims that the material that holds heat best is not the most expensive one.

Which choice most effectively uses data from the table to support the builder's claim?`,
      choices: [
        'Cork cost 150 dollars, more than any other material in the table.',
        'Paper lost the most heat, 48 watts, and had the lowest cost of any.',
        'Wool lost 40 watts of heat and cost 90 dollars, less than foam.',
        'Foam lost the least heat, 25 watts, and cost less than cork.',
      ],
      answer: 'D',
      explanation: 'The best material for holding heat loses the least: foam. It cost 120 dollars, and cork cost 150.',
    },
    {
      skill: SKILL,
      prompt: md`**Results for four types of insulation**

$$
\begin{array}{|l|c|c|}
\hline
\text{Material} & \text{Heat lost (watts)} & \text{Cost (dollars)} \\
\hline
\text{Wool} & 40 & 90 \\
\hline
\text{Foam} & 25 & 120 \\
\hline
\text{Paper} & 48 & 35 \\
\hline
\text{Cork} & 33 & 150 \\
\hline
\end{array}
$$

A homeowner has 100 dollars to spend and wants to lose as little heat as possible.

According to the table, which material should the homeowner choose?`,
      choices: [
        'Foam',
        'Wool',
        'Paper',
        'Cork',
      ],
      answer: 'B',
      explanation: 'Only wool (90 dollars) and paper (35 dollars) cost 100 dollars or less. Wool loses 40 watts and paper loses 48, so wool is better.',
    },
    {
      skill: SKILL,
      prompt: md`**Results for four types of insulation**

$$
\begin{array}{|l|c|c|}
\hline
\text{Material} & \text{Heat lost (watts)} & \text{Cost (dollars)} \\
\hline
\text{Wool} & 40 & 90 \\
\hline
\text{Foam} & 25 & 120 \\
\hline
\text{Paper} & 48 & 35 \\
\hline
\text{Cork} & 33 & 150 \\
\hline
\end{array}
$$

A student claims that a higher cost always means less heat lost.

Which choice most effectively uses data from the table to show that the student is wrong?`,
      choices: [
        'Foam cost more than wool and lost less heat, 25 watts compared with 40 watts.',
        'Paper cost less than wool and lost more heat, 48 watts compared with 40 watts.',
        'Cork cost more than wool and lost less heat, 33 watts compared with 40 watts.',
        'Cork cost more than foam but lost more heat, 33 watts compared with 25 watts.',
      ],
      answer: 'D',
      explanation: 'One pair that breaks the pattern is enough. Cork is more expensive than foam but loses more heat. The other choices all fit the claim.',
    },
    {
      skill: SKILL,
      prompt: md`**Average hours of sleep and test scores for four groups of students**

$$
\begin{array}{|l|c|c|}
\hline
\text{Group} & \text{Sleep (hours)} & \text{Score} \\
\hline
\text{1} & 5.5 & 68 \\
\hline
\text{2} & 6.5 & 74 \\
\hline
\text{3} & 7.5 & 81 \\
\hline
\text{4} & 8.5 & 82 \\
\hline
\end{array}
$$

A researcher claims that extra sleep helps students up to a point, after which it makes little difference.

Which choice most effectively uses data from the table to support the researcher's claim?`,
      choices: [
        'Scores rose 13 points from group 1 to group 3, but only 1 point from group 3 to group 4.',
        'Group 4 slept the longest and had the highest score, 82 points, of the four groups.',
        'Group 1 slept an average of 5.5 hours and had the lowest score of the four groups.',
        'Scores rose by 6 points from group 1 to group 2, when sleep increased by 1 hour.',
      ],
      answer: 'A',
      explanation: '"Up to a point" needs a rise that then levels off. Choice A shows both parts.',
      formerExplanation: '"Up to a point" needs a rise that then levels off. The first choice shows both parts.',
    },
    {
      skill: SKILL,
      prompt: md`**Average hours of sleep and test scores for four groups of students**

$$
\begin{array}{|l|c|c|}
\hline
\text{Group} & \text{Sleep (hours)} & \text{Score} \\
\hline
\text{1} & 5.5 & 68 \\
\hline
\text{2} & 6.5 & 74 \\
\hline
\text{3} & 7.5 & 81 \\
\hline
\text{4} & 8.5 & 82 \\
\hline
\end{array}
$$

Which statement about the table is true?`,
      choices: [
        'Group 2 scored higher than group 3 with less sleep.',
        'Group 4 slept twice as long as group 1 did.',
        'The largest rise in score was between groups 3 and 4.',
        'The score rose each time the average amount of sleep rose.',
      ],
      answer: 'D',
      explanation: 'The scores are 68, 74, 81 and 82, so each group scored higher than the one before. The rise between groups 3 and 4 was the smallest.',
    },
    {
      skill: SKILL,
      prompt: md`**Average hours of sleep and test scores for four groups of students**

$$
\begin{array}{|l|c|c|}
\hline
\text{Group} & \text{Sleep (hours)} & \text{Score} \\
\hline
\text{1} & 5.5 & 68 \\
\hline
\text{2} & 6.5 & 74 \\
\hline
\text{3} & 7.5 & 81 \\
\hline
\text{4} & 8.5 & 82 \\
\hline
\end{array}
$$

A student concludes from the table that sleep **caused** the higher scores.

Which choice best explains why the table alone does not prove this?`,
      choices: [
        'The groups may have differed in other ways, such as how much they studied.',
        'The scores in the table do not increase as the hours of sleep increase.',
        'The table gives the scores of each group but not the hours of sleep.',
        'The groups in the table slept for exactly the same number of hours.',
      ],
      answer: 'A',
      explanation: "The table shows that sleep and scores rose together. It can't rule out another cause. The other three choices are false.",
    },
    {
      skill: SKILL,
      prompt: md`**Number of books borrowed from a library**

$$
\begin{array}{|l|c|c|}
\hline
\text{Month} & \text{Print} & \text{E-books} \\
\hline
\text{January} & 900 & 300 \\
\hline
\text{April} & 820 & 410 \\
\hline
\text{July} & 760 & 620 \\
\hline
\text{October} & 740 & 700 \\
\hline
\end{array}
$$

The librarian predicts that e-books will soon be borrowed more often than print books.

Which choice most effectively uses data from the table to support the librarian's prediction?`,
      choices: [
        'Print books were borrowed more often than e-books in each of the four months.',
        'In July, 760 print books and 620 e-books were borrowed from the library.',
        'Print borrowing fell by 20 books from July to October, its smallest fall.',
        'The gap between print and e-books shrank from 600 in January to 40 in October.',
      ],
      answer: 'D',
      explanation: "A shrinking gap suggests that e-books will soon pass print. The other statements are true but don't show that trend.",
    },
    {
      skill: SKILL,
      prompt: md`**Average height of plants after six weeks (centimeters)**

$$
\begin{array}{|l|c|c|}
\hline
\text{Light} & \text{With music} & \text{Without music} \\
\hline
\text{Low} & 11 & 11 \\
\hline
\text{Medium} & 18 & 19 \\
\hline
\text{High} & 26 & 25 \\
\hline
\end{array}
$$

A company claims that music helps plants grow.

Which choice most effectively uses data from the table to weaken the company's claim?`,
      choices: [
        'Plants in high light with music grew taller than plants in low light with music did.',
        'Plants in high light with music were 1 centimeter taller than those without music.',
        'At each level of light, plants with and without music differed by no more than 1 centimeter.',
        'Plants without music grew 14 centimeters taller in high light than they did in low light.',
      ],
      answer: 'C',
      explanation: "If music helped, plants with music should be clearly taller. The differences are 0, 1 and 1 centimeter, and they don't all favor music.",
    },
  ],
};
