import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Central Ideas and Details';
const SKILL_2 = 'Command of Evidence';
const SKILL_3 = 'Inferences';

export const evidenceModule: SeedModule = {
  title: '5.5 Review: Main ideas, evidence and inferences',
  formerTitle: 'Main ideas, evidence and inferences',
  body: md`## What you will learn

Every question in this module has the same rule: **the answer must be supported by the text in front of you.** What you already know about the topic does not count, and neither does what seems likely.

## Part 1: Central ideas and details

### 1. Finding the main idea

The main idea is the one point that all the other sentences help to make.

1. After reading, finish this sentence: *The author wants me to know that ...*
2. Look for a turn, such as *but*, *however* or *yet*. The main idea often comes right **after** it.
3. Check each choice against the **whole** text.

**Worked example**

*Bats are often described as pests. Yet a single colony can eat several tons of insects in one summer, including many that damage crops. In some areas, farmers have begun to put up bat houses beside their fields.*

- Too narrow: *Some farmers put up bat houses.* This is only one detail.
- Too broad: *Animals are useful to people.* The text is only about bats.
- Goes too far: *Bats are the best way to protect crops.* The text never says "best".
- **Just right:** *Although often seen as pests, bats can help farmers by eating insects.*

### 2. Detail questions

When a question asks what the text says about something specific, go back and find the exact words. The right answer usually says the same thing in **different** words. Be careful with choices that copy words from the text but change what they mean.

## Part 2: Command of evidence

### 3. Support or weaken a claim

1. Find the claim and put it in your own words.
2. Ask what you would **expect to see** if the claim were true.
3. For **support**, choose the finding that matches. For **weaken**, choose the finding that goes against it.

**Worked example.** *A scientist claims that mint plants keep ants away from gardens.*

- **Supports:** Gardens planted with mint had fewer ants than similar gardens without mint.
- **Weakens:** Gardens had just as many ants after mint was planted.
- **Does nothing:** Mint grows well in shade. (True or not, it has no link to ants.)

The most tempting wrong choices are about the right topic but **not** about the claim. If the claim says that A causes B, the evidence must involve both A and B.

### 4. Quotations

For a question about a story or a poem, underline each part of the claim. If the claim says that a character is *proud but lonely*, the quotation must show **both**. A line that shows only pride is wrong.

### 5. Tables and graphs

1. Read the **title**, the **labels** and the **units** first.
2. Read the claim in the text. What comparison does it make?
3. Cross out any choice that gets a number wrong.
4. From those left, choose the one that supports **that claim**.

Step 4 matters most. Several choices may be true according to the table, and only one will prove the point.

**Worked example**

$$
\begin{array}{|l|c|c|} \hline \text{Town} & \text{2010} & \text{2020} \\ \hline \text{Ashby} & 400 & 900 \\ \hline \text{Corley} & 800 & 950 \\ \hline \end{array}
$$

*Claim: Ashby's population grew faster than Corley's.*

- "Corley had more people than Ashby in 2020." This is **true**, but it is not about growth.
- "Ashby gained 500 people, while Corley gained 150." This is true **and** it supports the claim.

## Part 3: Inferences

### 6. Completing the argument

These questions stop just before the conclusion. Your job is to supply the next logical step, and only one step.

1. List the facts that the text gives you.
2. Ask what **must** be true if all of them are true.
3. Choose the most careful answer that uses the facts.

**Worked example.** *The clay in the pots does not match any clay found near the village. It does match clay from a riverbank 200 miles away. This suggests that ______*

- Too far: *the villagers traveled 200 miles every year.* Nothing says who traveled, or how often.
- **Just right:** *the pots, or the clay used to make them, came from somewhere else.*

### 7. Strong words and careful words

Be suspicious of *all*, *never*, *only*, *proves* and *must*. The text has to be just as strong. Careful words such as *may*, *some*, *suggests* and *can* are easier to support, and they appear in right answers often.

### Common traps

- A true detail offered as the main idea
- A choice that sounds sensible but is never mentioned
- A correct number from the table that does not fit the claim
- A cause and effect that the text gives only as a possibility

### Before the quiz

1. Where does the main idea often appear? *(Right after a word such as "but" or "however")*
2. A choice is true according to the graph. Is it the answer? *(Only if it also supports the claim)*
3. Which is easier to support: "some birds" or "all birds"? *(Some birds)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`Many visitors to the city of Verrin assume that its bright yellow houses were painted to attract tourists. In fact, the color began as a practical choice. In the 1800s, the cheapest paint in the region was made from a yellow clay dug just outside the city. Families used it because they could afford it, and only much later did the color become a source of local pride.

Which choice best states the main idea of the text?`,
      choices: [
        'The yellow houses of Verrin were first painted that color because the paint was cheap.',
        'The yellow houses of Verrin attract large numbers of tourists every year.',
        'Clay dug outside Verrin was used to make many different products in the 1800s.',
        'The people of Verrin first painted their houses yellow in order to show pride in their city.',
      ],
      answer: 'A',
      explanation: '"In fact" marks the turn to the main point: the color was chosen for its low cost. Local pride came "only much later", so it was not the reason for painting the houses yellow.',
    },
    {
      skill: SKILL_1,
      prompt: md`Engineer Dana Whitlock did not set out to build a better umbrella. She was studying how maple seeds spin as they fall, and she noticed that their shape stayed steady even in strong wind. She copied the curve of the seed in a sheet of fabric. The result was an umbrella that turned slightly in a gust instead of flipping inside out.

According to the text, what is true about Whitlock's umbrella?`,
      choices: [
        'It was the main goal of her research from the start.',
        'It is made from material that comes from maple trees.',
        'It stays completely still in strong wind.',
        'Its design was based on the shape of a maple seed.',
      ],
      answer: 'D',
      explanation: 'The text says that she "copied the curve of the seed". She "did not set out" to build an umbrella, and in a gust it "turned slightly", so it does not stay completely still.',
    },
    {
      skill: SKILL_1,
      prompt: md`The following text is from an original short story.

*Every evening Grandfather wound the hall clock, though it had not kept the right time in years. "It's an hour behind," I told him once. He smiled and kept turning the key. "Your grandmother set it," he said, "and I have never seen a reason to correct her."*

Based on the text, why does Grandfather leave the clock at the wrong time?`,
      choices: [
        'He does not know how to change the time on the clock.',
        'He has not noticed that the clock shows the wrong time.',
        'He believes that the clock is too old to be repaired.',
        'He wants to leave the clock as Grandmother set it.',
      ],
      answer: 'D',
      explanation: 'He says that Grandmother set it and that he has "never seen a reason to correct her". He has been told that it is an hour behind, so he does know that it is wrong.',
    },
    {
      skill: SKILL_1,
      prompt: md`Coral reefs are often compared to cities, and the comparison is useful. Like a city, a reef offers shelter, places to eat, and even "cleaning stations" where small fish remove pests from larger ones. But a city is built by the people who plan it. A reef is built by animals smaller than a fingernail, each adding a little hard material to what earlier ones left behind, with no plan at all.

Which choice best states the main idea of the text?`,
      choices: [
        'Reefs offer fish more kinds of shelter than cities offer people.',
        'Reefs resemble cities in some ways but are built very differently.',
        'Small fish in coral reefs remove pests from the bodies of larger fish.',
        'Comparing reefs to cities is misleading and should be avoided.',
      ],
      answer: 'B',
      explanation: 'The text first gives ways that a reef is like a city. Then "But" introduces how differently it is built. The author calls the comparison "useful", so the author does not want it avoided.',
    },
    {
      skill: SKILL_1,
      prompt: md`In the 1920s, the small town of Harlow Creek had two newspapers. The *Courier* printed news from the capital, usually a day late. The *Bell* printed almost nothing but local events: whose barn had burned, who had won the pie contest, which bridge was closed. When money became tight, readers gave up the *Courier*. They could hear national news on the radio, but nobody else was going to tell them about the bridge.

Based on the text, why did the *Bell* keep its readers?`,
      choices: [
        'It cost much less to buy each week than the *Courier* did.',
        'It reported national news faster than the radio did.',
        'It was the older of the two newspapers.',
        'It gave them information that they could not get elsewhere.',
      ],
      answer: 'D',
      explanation: 'The last sentence explains it: the radio covered national news, "but nobody else" reported local events. The text says nothing about the prices or ages of the newspapers.',
    },
    {
      skill: SKILL_1,
      prompt: md`Ceramic artist Jun Okada fires his pots in a kiln heated with wood, even though an electric kiln would be easier to control. Ash from the burning wood lands on the pots and melts into streaks of green and brown. Okada cannot choose where the streaks will fall. For him, that is the reason to use wood: each pot shows him something he did not decide.

Which choice best states the main idea of the text?`,
      choices: [
        'Okada prefers a wood kiln because it is easier to control.',
        'Okada prefers a wood kiln because its results are unpredictable.',
        'Ash that melts on a pot always creates green and brown streaks.',
        'Electric kilns cannot be used to make ceramic pots with streaks.',
      ],
      answer: 'B',
      explanation: 'The text says that he "cannot choose where the streaks will fall" and that this is "the reason to use wood". The electric kiln is the one that is easier to control.',
    },
    {
      skill: SKILL_2,
      prompt: md`Biologist Femi Adebayo claims that a species of beetle finds its way at night by using the light of the moon.

Which finding, if true, would most directly support Adebayo's claim?`,
      choices: [
        'The beetles were more active on warm summer nights than they were on cool nights in the spring and the fall.',
        'The beetles walked in straight lines on moonlit nights but in circles when clouds hid the moon.',
        'The beetles have larger eyes than several related species do.',
        'The beetles were found in both forests and open fields.',
      ],
      answer: 'B',
      explanation: 'If the beetles use the moon, they should lose their way when it is hidden, and this finding shows exactly that. Large eyes might be useful at night, but they do not show that the beetles use the moon.',
    },
    {
      skill: SKILL_2,
      prompt: md`A café owner began playing slow music in the evenings. Over the next month, customers stayed longer. The owner concluded that the slow music caused customers to stay longer.

Which finding, if true, would most directly weaken the owner's conclusion?`,
      choices: [
        'Many customers said that they enjoyed the slow music and hoped the café would keep playing it.',
        'The café sold more desserts in that month than in the month before.',
        'During the same month, the café replaced its hard chairs with comfortable sofas.',
        'Other cafés in the city also play music in the evenings.',
      ],
      answer: 'C',
      explanation: "The new sofas give another reason that customers might stay longer, so the music may not be the cause. Customers enjoying the music would support the owner's conclusion, if anything.",
    },
    {
      skill: SKILL_2,
      prompt: md`In an original short story, "The Lighthouse Keeper's Daughter", the narrator presents Signe as someone who is eager to leave home but worried about her father.

Which quotation from the story best illustrates this claim?`,
      choices: [
        '"She had packed her bag in March, and by May she could have found every item in it blindfolded."',
        '"She counted the days until the ferry, and each night she wrote another note reminding him to eat."',
        '"Her father climbed the stairs more slowly now, and she listened to every step."',
        '"The ferry came twice a month, when the weather allowed it, with mail and flour and news of the mainland."',
      ],
      answer: 'B',
      explanation: 'The claim has two parts. Counting the days shows that she is eager to leave, and the notes show that she is worried about her father. The other quotations about Signe show only one of the two feelings.',
    },
    {
      skill: SKILL_2,
      prompt: md`The table shows the number of books borrowed from four branches of a library in two years.

$$
\begin{array}{|l|c|c|} \hline \text{Branch} & \text{2022} & \text{2024} \\ \hline \text{Central} & 9{,}000 & 9{,}300 \\ \hline \text{Eastside} & 3{,}000 & 4{,}500 \\ \hline \text{Hillview} & 5{,}200 & 5{,}000 \\ \hline \text{Riverside} & 4{,}100 & 4{,}600 \\ \hline \end{array}
$$

In 2023, the Eastside branch began staying open late. A librarian claims that borrowing at Eastside then grew more than it did at any other branch.

Which choice best uses data from the table to support the librarian's claim?`,
      choices: [
        'In 2024, Eastside lent 4,500 books, which was slightly fewer than the 4,600 books that Riverside lent.',
        'Central lent more books than any other branch in both years, with 9,000 in 2022 and 9,300 in 2024.',
        'Borrowing at Eastside rose by 1,500 books, while the next largest increase was 500 books, at Riverside.',
        'Borrowing at Hillview fell from 5,200 books in 2022 to 5,000 books in 2024.',
      ],
      answer: 'C',
      explanation: md`The claim compares **growth**, so the evidence must compare changes. Eastside grew by $4{,}500 - 3{,}000 = 1{,}500$, and Riverside by 500. The other choices are true, but they do not show that Eastside grew the most.`,
    },
    {
      skill: SKILL_2,
      prompt: md`The table shows the results of a study of four materials used to insulate walls.

$$
\begin{array}{|l|c|c|} \hline \text{Material} & \text{Cost per m}^2 & \text{Heat kept in} \\ \hline \text{Cork} & \$14 & 81\% \\ \hline \text{Wool} & \$11 & 84\% \\ \hline \text{Foam} & \$6 & 88\% \\ \hline \text{Straw} & \$4 & 72\% \\ \hline \end{array}
$$

A builder expected that the more a material costs, the more heat it would keep in. The researchers concluded that this is not always true.

Which choice best uses data from the table to support the researchers' conclusion?`,
      choices: [
        'Foam costs less than cork and wool do, but it kept in more heat than either of them.',
        md`Straw costs the least of the four materials, at \$4 per square meter, and it kept in the least heat, at 72%.`,
        md`Wool costs \$11 per square meter, and it kept in 84% of the heat.`,
        md`Cork costs the most of the four materials, at \$14 per square meter.`,
      ],
      answer: 'A',
      explanation: md`The conclusion needs a cheaper material that did better than a more expensive one. Foam at \$6 kept in 88%, more than wool or cork. The choice about straw is true, but it fits the builder's expectation.`,
    },
    {
      skill: SKILL_2,
      prompt: md`Psychologist Marta Reyes hypothesizes that people remember a list of words better if they say the words aloud than if they read them silently.

Which finding, if true, would most directly support Reyes's hypothesis?`,
      choices: [
        'People who said the words aloud took longer to finish the list than people who read them silently.',
        'People who said the words aloud remembered 14 of 20 on average, while people who read them silently remembered 10.',
        'People who read the words silently said that the task was easy.',
        'People in both groups remembered the first few words on the list more often than they remembered the words near the end.',
      ],
      answer: 'B',
      explanation: 'The hypothesis compares **memory** in two groups, so the evidence must do the same. Time taken and how easy the task felt do not measure memory.',
    },
    {
      skill: SKILL_2,
      prompt: md`Some historians claim that the island's early settlers arrived from the west, bringing their crops with them.

Which finding, if true, would most directly weaken this claim?`,
      choices: [
        'The oldest houses on the island were built from local stone instead of wood carried from another land.',
        "The settlers' boats could travel long distances in calm weather.",
        'Several lands to the west of the island had large populations at that time.',
        'The oldest seeds found on the island match crops that were grown only in lands to the east.',
      ],
      answer: 'D',
      explanation: 'If the settlers came from the west with their crops, the oldest seeds should match western crops. Seeds found only in the east point to a different origin. Large populations in the west would fit the claim.',
    },
    {
      skill: SKILL_2,
      prompt: md`In an original poem, "Winter Orchard", the speaker describes the bare trees as patient instead of dead.

Which quotation from the poem best illustrates this claim?`,
      choices: [
        '"The frost has drawn its white line / along the top of every wall."',
        '"In August we filled forty baskets / and still the heavy branches bent to the ground."',
        '"No bird, no leaf, no sound at all, / the ladder rotting in the grass."',
        '"They hold their hands out, empty, / certain that something will be placed there."',
      ],
      answer: 'D',
      explanation: 'Trees that hold out empty hands and are "certain" of receiving something are waiting calmly, which is patience. The line with no bird or leaf suggests lifelessness, which is the opposite of the claim.',
    },
    {
      skill: SKILL_3,
      prompt: md`Two groups of researchers dated the same wooden bowl. The first tested the wood and found that the tree had been cut down about 900 years ago. The second studied the painted design and found that the style was not used until about 700 years ago. If both findings are correct, then it is likely that ______

Which choice most logically completes the text?`,
      choices: [
        'the bowl was painted long after the wood it is made from was cut.',
        'the painted design was added by the same person who cut down the tree.',
        'the first group tested the wrong object.',
        'the painted style was used for only a few years.',
      ],
      answer: 'A',
      explanation: 'The wood is about 900 years old and the style about 700 years old. If both are right, the paint was added roughly 200 years after the tree was cut. The text says to accept both findings, so neither group made a mistake.',
    },
    {
      skill: SKILL_3,
      prompt: md`Desert ants of one species leave their nest only during the hottest part of the day, when the sand can burn them within minutes. Lizards that eat these ants must hide from the sun at that time. Since the ants can find food at any hour, their schedule is best explained by the fact that ______

Which choice most logically completes the text?`,
      choices: [
        'their food can be found only during the hottest hours.',
        'they are not harmed by the heat of the sand.',
        'going out in the heat lowers their risk of being eaten.',
        'lizards are most active during the hottest part of the day.',
      ],
      answer: 'C',
      explanation: 'The heat is dangerous, so there must be a benefit. The one benefit in the text is that the lizards are hiding. The text says that food is available at any hour and that the sand can burn the ants.',
    },
    {
      skill: SKILL_3,
      prompt: md`When a town replaced its streetlights with brighter ones, the number of reported thefts went up, not down. Interviews showed that residents who had once ignored suspicious activity in the dark could now see it clearly and were calling the police more often. The increase in reports, therefore, does not necessarily mean that ______

Which choice most logically completes the text?`,
      choices: [
        'residents were able to see the streets clearly.',
        'residents called the police more often.',
        'more thefts were taking place than before.',
        'the town had replaced its streetlights.',
      ],
      answer: 'C',
      explanation: 'Reports rose because people noticed and reported more, so the number of thefts may not have changed. The other choices are facts that the text states directly.',
    },
    {
      skill: SKILL_3,
      prompt: md`Linguist Ana Duric compared the words that three mountain villages use for snow. The villages are close together, but steep cliffs separate one of them from the other two. The two villages joined by a road share nearly all of their snow words. The village behind the cliffs shares very few with either one. Duric's findings suggest that in this region ______

Which choice most logically completes the text?`,
      choices: [
        'how easily people can meet may affect shared vocabulary more than distance does.',
        'villages that are close together always share the same vocabulary.',
        'people who live behind the cliffs have fewer words for snow than people elsewhere do.',
        'the road was built because the two villages shared a language.',
      ],
      answer: 'A',
      explanation: 'All three villages are close together, so distance does not explain the difference. The difference is whether people can reach each other easily. The third village has different words, but the text does not say that it has fewer.',
    },
    {
      skill: SKILL_3,
      prompt: md`A museum believed that a painting was the work of Clara Voss, who died in 1840. A recent test showed that the blue paint in the sky contains a pigment that was not made until 1860. Before the museum concludes that Voss did not make the painting, however, it should consider the possibility that ______

Which choice most logically completes the text?`,
      choices: [
        'Voss used many different shades of blue in her work.',
        'the pigment became popular soon after 1860.',
        'someone else repainted the sky after her death.',
        'other museums own paintings by Voss.',
      ],
      answer: 'C',
      explanation: 'The pigment proves only that the blue paint is later than 1860. If someone repainted the sky, Voss could still have made the rest. The other choices do not explain how a later pigment could be on her painting.',
    },
    {
      skill: SKILL_3,
      prompt: md`Seeds of the fire lily can lie in the soil for years without growing. Botanists found that heat alone does not wake them, and neither does rain. But when seeds were treated with water that had been mixed with smoke, most of them sprouted within a week. It is therefore reasonable to conclude that after a wildfire, ______

Which choice most logically completes the text?`,
      choices: [
        'smoke that reaches the soil helps the seeds begin to grow.',
        'the heat of the flames is what causes the seeds to begin to grow.',
        'fire lilies grow more slowly than other plants do.',
        'the seeds sprout even if no smoke reaches the soil.',
      ],
      answer: 'A',
      explanation: 'Heat alone and rain alone did not work, but water mixed with smoke did. That points to the smoke. The text rules out heat as the cause and does not compare fire lilies with other plants.',
    },
  ],
};
