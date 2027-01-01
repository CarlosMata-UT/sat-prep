import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  c: 'Central Ideas and Details',
  e: 'Command of Evidence',
  i: 'Inferences',
};

export const exam5: SeedModule = {
  title: 'Unit 5 exam: Information and ideas',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- central ideas and details
- evidence from texts and from data
- inferences

### Before you start

1. Look back at the "Common traps" part of each lesson in the unit.
2. Redo one worked example from any lesson that felt hard, without looking at the steps.
3. Find a quiet place where you can read without being interrupted.

### While you work

- There is no timer. On the real test you would have about 24 minutes for 20 questions.
- Answer everything. A blank counts as wrong, so a guess can only help.
- Point to the words in the text that prove your answer. If you can't, look again.

### After you finish

Read the explanation for every question you missed. If you missed two or more on the same topic, go back to that lesson before you move on.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Information and ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-information-and-ideas' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.c,
      prompt: md`Lichens grow so slowly that some patches widen by less than a millimeter a year. Because the rate is steady, scientists can measure a patch on a rock and estimate how long the rock has been exposed. The method has been used to date landslides and the edges of old glaciers.

Which choice best states the main idea of the text?`,
      choices: [
        'Lichens grow more slowly than any other living thing found on rocks.',
        'The slow, steady growth of lichens makes them useful for dating events.',
        'Landslides and glaciers often destroy the lichens that grow on rocks.',
        'Scientists have found new ways to make lichens grow at a steady rate.',
      ],
      answer: 'B',
      explanation: 'The text moves from slow, steady growth to how scientists use it. The other choices claim things the text never says.',
    },
    {
      skill: SKILLS.c,
      prompt: md`When the town of Ellery lost its only grocery store, neighbors began sharing rides to the next town. The rides became a weekly event. People who had lived on the same street for years learned one another's names. A new store opened after eighteen months, but the Saturday rides have continued.

Which choice best states the main idea of the text?`,
      choices: [
        'A town without a grocery store will lose most of its residents over time.',
        'The new store in Ellery failed because people preferred to shop elsewhere.',
        'Neighbors in Ellery worked together to open a new store within two years.',
        'A shared problem created ties between neighbors that outlasted the problem.',
      ],
      answer: 'D',
      explanation: "The rides began because of a need, and they continued after the need was gone. The text doesn't say that the new store failed or that neighbors opened it.",
    },
    {
      skill: SKILLS.c,
      prompt: md`The pianist Odile Marchetti never recorded an album. She believed that music belonged to the room where it was played. Listeners who wanted to hear her had to travel, and many did. Today, her reputation rests entirely on letters and reviews.

According to the text, why did Marchetti not record an album?`,
      choices: [
        'She was not satisfied with the quality of her own playing.',
        'She thought that music should be heard where it was performed.',
        'She earned more money when listeners traveled to hear her.',
        'She preferred to be remembered through letters and reviews.',
      ],
      answer: 'B',
      explanation: 'The reason is in the second sentence. The letters and reviews are a result of her choice, not the reason for it.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Chameleons are often said to change color to match their surroundings. In fact, most of their color changes are related to mood and temperature. A cold chameleon may darken its skin to absorb more heat, and a male may brighten when he meets a rival.

According to the text, why might a chameleon darken its skin?`,
      choices: [
        'To hide from a rival',
        'To match a dark branch',
        'To become warmer',
        'To attract a mate',
      ],
      answer: 'C',
      explanation: 'The text says that a cold chameleon darkens "to absorb more heat". Matching the surroundings is the belief that the text corrects.',
    },
    {
      skill: SKILLS.c,
      prompt: md`The following text is from an original short story.

*Every spring, my uncle promised to fix the boat. He bought paint and brushes, and once even a new oar. By June the paint had dried in its cans. "Next year," he would say, patting the hull as if it were an old horse, "she'll fly."*

Which choice best states the main idea of the text?`,
      choices: [
        'The uncle sells the boat because the repairs cost too much.',
        'The uncle is angry that no one will help him repair the boat.',
        'The uncle repairs the boat each spring and sails it in June.',
        'The uncle is fond of the boat but never finishes repairing it.',
      ],
      answer: 'D',
      explanation: 'He buys supplies but lets the paint dry, and he pats the boat "as if it were an old horse". This shows affection without progress.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Early clocks had only an hour hand. For most people this was enough, since few daily tasks needed more precision. As trains began to run on fixed schedules, however, being ten minutes late could mean missing a journey. Clocks and watches that showed minutes went from a luxury to a necessity.

Which choice best states the main idea of the text?`,
      choices: [
        'Train travel made it important for ordinary people to know the exact minute.',
        'Early clocks were less accurate because their makers lacked good tools.',
        'Trains were often late before clocks with minute hands were invented.',
        'Most people could not afford a clock until trains lowered their price.',
      ],
      answer: 'A',
      explanation: 'The text explains a change in need, and trains are its cause. Price and tools are never given as reasons.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Researchers asked people to throw away food in two cafeterias. In the first, the bins were open. In the second, each person saw the food weighed first. People in the second cafeteria threw away about a third less. The researchers had not asked anyone to waste less.

According to the text, what was different about the second cafeteria?`,
      choices: [
        'People were asked to throw away less of their food.',
        'People were given smaller portions of food to eat.',
        'People saw how much their wasted food weighed.',
        'People had to pay for the food they threw away.',
      ],
      answer: 'C',
      explanation: 'The text says that each person "saw the food weighed first". It also says that nobody was asked to waste less.',
    },
    {
      skill: SKILLS.c,
      prompt: md`A desert can look lifeless at noon. Return at midnight, and it is busy: mice gather seeds, owls hunt the mice, and moths visit flowers that open only after dark. Most desert animals avoid the heat by sleeping through it.

Which choice best states the main idea of the text?`,
      choices: [
        "Much of a desert's activity takes place at night, when it is cooler.",
        'Deserts have fewer kinds of animals than other places on Earth do.',
        'Owls are the most successful hunters among the animals in the desert.',
        'Desert flowers open at night because moths cannot fly during the day.',
      ],
      answer: 'A',
      explanation: 'The contrast between noon and midnight is the point, and the last sentence gives the reason. The other choices go beyond the text.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Cartographer Inés Duarte draws maps of smells. She walks through a city for weeks, noting where bread, rain, or diesel is strongest. City planners first treated the maps as art. Then one of them noticed that the diesel areas matched the streets where the most children had asthma.

What does the text mainly do?`,
      choices: [
        'It shows how an unusual project turned out to have a practical use.',
        'It argues that city planners should spend more money on public art.',
        'It explains how to draw a map of the smells in a large, busy city.',
        'It compares the health of children in several different large cities.',
      ],
      answer: 'A',
      explanation: 'The maps were first seen as art and then revealed a link with asthma. That is an unexpected practical use.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Some bamboo species flower only once every sixty years or more, and all the plants of one species flower at about the same time, even on different continents. Afterward, the plants die. Scientists still do not know how the plants keep time together.

According to the text, what do scientists not yet understand about these bamboo species?`,
      choices: [
        'Why the plants die in the years before they flower',
        'How plants in different places flower at the same time',
        'How the plants spread from one continent to another',
        'Why some species of bamboo never produce flowers',
      ],
      answer: 'B',
      explanation: "The last sentence says that scientists don't know \"how the plants keep time together\". The plants die after they flower, not before.",
    },
    {
      skill: SKILLS.c,
      prompt: md`The first umbrellas in the region were made for shade, not rain. Their paper tops would have fallen apart in a storm. Only when makers began to coat the paper with oil did umbrellas become something to carry on a cloudy day.

Which choice best states the main idea of the text?`,
      choices: [
        'Paper umbrellas were cheaper than umbrellas made of cloth.',
        'A change in material gave the umbrella a new purpose.',
        'People in the region disliked carrying umbrellas in the sun.',
        'Umbrellas were first invented to protect oil from the rain.',
      ],
      answer: 'B',
      explanation: 'Oil made the paper resist water, so an object for shade became useful in rain.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Biologist Tomasz Wilk spent six summers watching a single pond. Visitors asked why he did not study more ponds. He answered that a person who reads one book six times knows things that a person who reads six books does not.

What point does Wilk make with his comparison?`,
      choices: [
        'Reading books is a better way to learn about ponds than visiting them.',
        'Studying one thing closely gives knowledge that a wide survey cannot.',
        'A scientist should study at least six different ponds to be certain.',
        'Most visitors to the pond did not read enough about its wildlife.',
      ],
      answer: 'B',
      explanation: 'The one book read six times stands for the one pond watched for six summers. He values depth over breadth.',
    },
    {
      skill: SKILLS.c,
      prompt: md`Concrete seems permanent, but it cracks as water seeps in and freezes. Engineers have begun mixing in bacteria that sleep until water reaches them. The bacteria then produce limestone, which fills the crack. In tests, small cracks closed within three weeks.

Which choice best states the main idea of the text?`,
      choices: [
        'Concrete cracks more easily than limestone in cold weather.',
        'Bacteria are the main reason that concrete breaks over time.',
        'Bacteria added to concrete can help it repair its own cracks.',
        'Engineers have stopped using water when they mix concrete.',
      ],
      answer: 'C',
      explanation: 'The text states a problem (cracks) and a solution (bacteria that fill them with limestone).',
    },
    {
      skill: SKILLS.e,
      prompt: md`Ornithologist Dalia Haddad claims that city sparrows sing at a higher pitch in order to be heard over traffic.

Which finding, if true, would most directly support Haddad's claim?`,
      choices: [
        'On a day when traffic was stopped, the city sparrows sang at a lower pitch.',
        'City sparrows and forest sparrows have been found to eat the same foods.',
        'Sparrows in quiet forests sing for more hours a day than city sparrows do.',
        'Some city sparrows build their nests on buildings beside very busy roads.',
      ],
      answer: 'A',
      explanation: 'If pitch falls when the traffic stops, the noise is the likely cause. The other findings say nothing about traffic and pitch together.',
    },
    {
      skill: SKILLS.e,
      prompt: md`A teacher claims that short walks help students concentrate.

Which finding, if true, would most directly support the teacher's claim?`,
      choices: [
        'Students who walked for ten minutes said that they enjoyed being outside the building.',
        'Students at the school walk more on average than students at other schools in the area.',
        'Students who walked for ten minutes made fewer errors on a task than students who sat.',
        'Students who make few errors on tasks also tend to get good grades in their classes.',
      ],
      answer: 'C',
      explanation: 'The claim links walking to concentration. Only a comparison of walkers and sitters on a task tests that link.',
    },
    {
      skill: SKILLS.e,
      prompt: md`In an original poem, "The Clockmaker", the speaker presents the clockmaker as someone who values his work more than praise.

Which quotation from the poem most effectively illustrates this claim?`,
      choices: [
        '"His shop stood at the narrow end / of a street that smelled of rain."',
        "\"They clapped; he had already turned / to hear the next clock's heart.\"",
        '"He counted coins by candlelight / and locked them in a drawer."',
        '"The town set all its mornings by / the bell above his door."',
      ],
      answer: 'B',
      explanation: "He turns away from the applause and back to a clock. The other lines show the place, money and the town's trust.",
    },
    {
      skill: SKILLS.e,
      prompt: md`Historian Kofi Mensah claims that the port of Sela grew rich mainly from repairing ships, not from trading goods.

Which finding, if true, would most directly support Mensah's claim?`,
      choices: [
        "Tax records show that most of the port's income came from its shipyards.",
        'Letters show that many foreign traders spent the winter in the port.',
        'Drawings show that the port had a large market beside its main harbor.',
        'Maps show that several important sea routes passed close to the port.',
      ],
      answer: 'A',
      explanation: 'Income from shipyards speaks directly to the source of wealth. Traders and a market would fit the view that Mensah rejects.',
    },
    {
      skill: SKILLS.e,
      prompt: md`A scientist claims that a certain moth finds flowers by smell and not by sight.

Which finding, if true, would most directly support the scientist's claim?`,
      choices: [
        'The moths flew to a hidden cloth that had been rubbed with the flowers.',
        'The moths flew to paper flowers that looked real but had no smell.',
        'The moths visited white flowers more often than they visited red ones.',
        'The moths were more active on warm nights than they were on cold ones.',
      ],
      answer: 'A',
      explanation: 'The cloth was hidden and smelled of flowers, so the moths had only smell to guide them. Visiting paper flowers would support sight instead.',
    },
    {
      skill: SKILLS.e,
      prompt: md`Economist Rosa Lindqvist claims that the new bridge helped small businesses on the island.

Which finding, if true, would most directly weaken Lindqvist's claim?`,
      choices: [
        'Sales at small island businesses fell after the bridge opened.',
        'Most people on the island use the bridge at least once a week.',
        'Several large businesses on the mainland opposed the bridge.',
        'The bridge took two years longer to build than was planned.',
      ],
      answer: 'A',
      explanation: 'To weaken a claim of help, show harm. Falling sales after the opening do that.',
    },
    {
      skill: SKILLS.e,
      prompt: md`In an original short story, the narrator presents Mr. Osei as a strict teacher who secretly cares about his students.

Which quotation from the story most effectively illustrates both parts of this claim?`,
      choices: [
        '"He marked my essay in angry red, and then left a warm coat on my chair without a word."',
        '"He closed the door at nine exactly, and anyone who came later stood in the hall."',
        '"He smiled at us on the first day, and he smiled at us again on the last."',
        '"He had taught in the same room for thirty years, and the clock had never worked."',
      ],
      answer: 'A',
      explanation: 'The red marks show strictness, and the coat left "without a word" shows secret care. The line about the door shows only strictness.',
    },
    {
      skill: SKILLS.e,
      prompt: md`**Water used per day by four homes, in liters**

$$
\begin{array}{|l|c|c|}
\hline
 & \text{Before repairs} & \text{After repairs} \\ \hline
\text{Home 1} & 420 & 310 \\ \hline
\text{Home 2} & 380 & 375 \\ \hline
\text{Home 3} & 510 & 340 \\ \hline
\text{Home 4} & 290 & 285 \\ \hline
\end{array}
$$

The repairs were meant to reduce the use of water. An engineer claims that they helped some homes much more than others.

Which choice uses data from the table to support the engineer's claim?`,
      choices: [
        'Home 3 used 170 fewer liters after the repairs, but Home 4 used only 5 fewer.',
        'Home 3 used more water than any of the other homes did before the repairs.',
        'Home 1 used 310 liters after the repairs, which was less than Home 2 used.',
        'Home 2 and Home 4 each used exactly 5 fewer liters after the repairs.',
      ],
      answer: 'A',
      explanation: 'The claim is about unequal benefits. Comparing $510 - 340 = 170$ with $290 - 285 = 5$ shows it.',
    },
    {
      skill: SKILLS.e,
      prompt: md`**Water used per day by four homes, in liters**

$$
\begin{array}{|l|c|c|}
\hline
 & \text{Before repairs} & \text{After repairs} \\ \hline
\text{Home 1} & 420 & 310 \\ \hline
\text{Home 2} & 380 & 375 \\ \hline
\text{Home 3} & 510 & 340 \\ \hline
\text{Home 4} & 290 & 285 \\ \hline
\end{array}
$$

Which home used the least water after the repairs, according to the table?`,
      choices: [
        'Home 1',
        'Home 2',
        'Home 3',
        'Home 4',
      ],
      answer: 'D',
      explanation: 'After the repairs, Home 4 used 285 liters. The others used 310, 375 and 340.',
    },
    {
      skill: SKILLS.e,
      prompt: md`**Water used per day by four homes, in liters**

$$
\begin{array}{|l|c|c|}
\hline
 & \text{Before repairs} & \text{After repairs} \\ \hline
\text{Home 1} & 420 & 310 \\ \hline
\text{Home 2} & 380 & 375 \\ \hline
\text{Home 3} & 510 & 340 \\ \hline
\text{Home 4} & 290 & 285 \\ \hline
\end{array}
$$

A resident claims that after the repairs, every home used less than 350 liters a day.

Which choice uses data from the table to show that the resident is wrong?`,
      choices: [
        'Home 3 used 510 liters a day before the repairs.',
        'Home 3 used 340 liters a day after the repairs.',
        'Home 1 used 420 liters a day before the repairs.',
        'Home 2 used 375 liters a day after the repairs.',
      ],
      answer: 'D',
      explanation: "One home above 350 after the repairs is enough. Figures from before the repairs don't test this claim.",
    },
    {
      skill: SKILLS.e,
      prompt: md`**Average number of birds counted each morning**

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Spring} & \text{Summer} & \text{Fall} \\ \hline
\text{Marsh} & 64 & 41 & 88 \\ \hline
\text{Meadow} & 35 & 47 & 22 \\ \hline
\text{Forest} & 52 & 50 & 49 \\ \hline
\end{array}
$$

A student claims that the number of birds depends on the season in some places but hardly changes in others.

Which choice uses data from the table to support the student's claim?`,
      choices: [
        'The marsh count was higher in the fall than the meadow count was in any season.',
        'The meadow count ranged from 22 to 47, and the marsh count ranged from 41 to 88.',
        'The marsh count ranged from 41 to 88, while the forest count ranged only from 49 to 52.',
        'The forest count was 52 in the spring, 50 in the summer and 49 in the fall.',
      ],
      answer: 'C',
      explanation: "The claim needs one place that changes and one that doesn't. Marsh and forest give both. Marsh and meadow both change.",
    },
    {
      skill: SKILLS.e,
      prompt: md`**Average number of birds counted each morning**

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Spring} & \text{Summer} & \text{Fall} \\ \hline
\text{Marsh} & 64 & 41 & 88 \\ \hline
\text{Meadow} & 35 & 47 & 22 \\ \hline
\text{Forest} & 52 & 50 & 49 \\ \hline
\end{array}
$$

In which place and season was the highest average number of birds counted?`,
      choices: [
        'The marsh in the spring',
        'The forest in the spring',
        'The meadow in the summer',
        'The marsh in the fall',
      ],
      answer: 'D',
      explanation: 'The highest number in the table is 88, for the marsh in the fall.',
    },
    {
      skill: SKILLS.e,
      prompt: md`**Average number of birds counted each morning**

$$
\begin{array}{|l|c|c|c|}
\hline
 & \text{Spring} & \text{Summer} & \text{Fall} \\ \hline
\text{Marsh} & 64 & 41 & 88 \\ \hline
\text{Meadow} & 35 & 47 & 22 \\ \hline
\text{Forest} & 52 & 50 & 49 \\ \hline
\end{array}
$$

A guide says that summer is the best season to see birds in the meadow.

Which choice uses data from the table to support the guide's statement?`,
      choices: [
        'The meadow count in the summer was higher than the marsh count in the summer.',
        'The forest count in the summer was 50, which was higher than the meadow count.',
        'The marsh count was lowest in the summer, when an average of 41 birds were counted.',
        'The meadow count was 47 in the summer, compared with 35 in the spring and 22 in the fall.',
      ],
      answer: 'D',
      explanation: "The statement compares seasons within the meadow. Comparing the meadow with the marsh doesn't show which season is best.",
    },
    {
      skill: SKILLS.e,
      prompt: md`**Results of two reading programs**

$$
\begin{array}{|l|c|c|}
\hline
 & \text{Program A} & \text{Program B} \\ \hline
\text{Students who began} & 200 & 200 \\ \hline
\text{Students who finished} & 90 & 170 \\ \hline
\text{Average gain of those who finished} & 14 & 12 \\ \hline
\end{array}
$$

A principal claims that Program B is a better choice for a large school because it keeps students involved.

Which choice uses data from the table to support the principal's claim?`,
      choices: [
        'Students who finished Program A gained an average of 14 points, compared with 12 for B.',
        'Both of the programs began with 200 students, so the two groups were the same size.',
        'Of the 200 students who began each program, 170 finished B but only 90 finished A.',
        'Students who finished Program B gained an average of 12 points over the whole program.',
      ],
      answer: 'C',
      explanation: 'Keeping students involved means that they finish. The gains are about learning, and they favor Program A.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Visitors to a museum spent about 15 seconds with each painting. When the labels were removed, they spent nearly 40 seconds, although many said that they missed the information. This suggests that ______

Which choice most logically completes the text?`,
      choices: [
        'visitors do not want any information about the paintings.',
        'museums should display a much smaller number of paintings.',
        'the labels had contained mistakes about many of the paintings.',
        'labels may take attention away from the paintings themselves.',
      ],
      answer: 'D',
      explanation: 'People looked longer without labels, so the labels may have been competing for attention. They missed the information, so they did want it.',
    },
    {
      skill: SKILLS.i,
      prompt: md`A fruit tree on the island makes seeds that sprout only after passing through the stomach of a large bird. That bird died out about 300 years ago. Almost every one of these trees alive today is more than 300 years old. It is therefore likely that ______

Which choice most logically completes the text?`,
      choices: [
        'the trees caused the bird to disappear from the island.',
        'the bird ate the seeds of every kind of tree on the island.',
        'few new trees have grown since the bird disappeared.',
        'the trees will begin to produce a different kind of fruit.',
      ],
      answer: 'C',
      explanation: 'Without the bird the seeds rarely sprout, which explains why nearly all the trees are older than its disappearance.',
    },
    {
      skill: SKILLS.i,
      prompt: md`A company let its workers choose their own hours. Managers feared that less work would be done. After a year, the amount of work was the same, and far fewer workers had quit. Since training a new worker is expensive, the change probably ______

Which choice most logically completes the text?`,
      choices: [
        'reduced the number of hours worked.',
        'saved the company money.',
        'made the work easier to do.',
        'cost more than it was worth.',
      ],
      answer: 'B',
      explanation: "Fewer people quit, so fewer had to be trained, and training is expensive. The amount of work didn't change.",
    },
    {
      skill: SKILLS.i,
      prompt: md`Two copies of an old poem survive. The copy made in 1420 includes a verse about a flood. The copy made in 1390 does not. Town records show that a great flood took place in 1405. The verse was most likely ______

Which choice most logically completes the text?`,
      choices: [
        'written by the author of the first copy.',
        'removed from the poem before 1390.',
        'added to the poem after the flood.',
        'based on a flood in another town.',
      ],
      answer: 'C',
      explanation: 'The verse appears only in the copy made after the flood of 1405, so the event probably inspired an addition.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Bees usually avoid flowers that another bee has just visited, because little nectar is left. They detect a scent that the earlier bee leaves behind. The scent fades in about 40 minutes, which is roughly the time the flower needs to refill. The fading scent thus ______

Which choice most logically completes the text?`,
      choices: [
        'warns bees that a flower is dangerous to them.',
        'tells bees when a flower is worth visiting again.',
        'helps the flower to produce nectar more quickly.',
        'leads bees to visit the same flower twice in a row.',
      ],
      answer: 'B',
      explanation: 'The scent disappears just when nectar is back, so its absence signals a flower that is ready.',
    },
    {
      skill: SKILLS.i,
      prompt: md`A survey found that residents rated their bus service as poor. Yet when asked about their own last bus trip, most said that it had been on time and comfortable. The low ratings therefore may reflect ______

Which choice most logically completes the text?`,
      choices: [
        'the fact that most residents have never traveled on a city bus.',
        'the general reputation of the service more than personal experience.',
        'a recent increase in the price of traveling by bus in the city.',
        'the poor quality of the last trip that most of the residents took.',
      ],
      answer: 'B',
      explanation: 'Their own trips were good, so the low rating must come from something else, such as what people say about the buses.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Archaeologists found shells at a site 400 kilometers from the sea. The shells had small holes and traces of string. No river connects the site to the coast. The shells were most likely ______

Which choice most logically completes the text?`,
      choices: [
        'left there by a sea that once covered the site.',
        'washed there by a river during a large flood.',
        'carried there by people and worn as jewelry.',
        'eaten as food by the people who lived there.',
      ],
      answer: 'C',
      explanation: 'The holes and string point to a necklace. With no river and a long distance, people must have brought the shells.',
    },
    {
      skill: SKILLS.i,
      prompt: md`The novelist claimed that she never planned her books. After her death, however, her family found notebooks filled with detailed outlines, each dated months before the matching book was begun. The notebooks suggest that ______

Which choice most logically completes the text?`,
      choices: [
        "the novelist's family wrote a large part of her published books.",
        "the novelist's own account of how she worked was not accurate.",
        "the novelist's later books were less successful than her first.",
        "the novelist's outlines were written after her books were finished.",
      ],
      answer: 'B',
      explanation: 'The outlines were dated before the books were begun, so she did plan them, in spite of what she claimed.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Farmers on the plain planted a new kind of wheat that needs less water. Each field now uses 20 percent less. Encouraged, the farmers planted twice as many fields as before. As a result, the total amount of water used on the plain has probably ______

Which choice most logically completes the text?`,
      choices: [
        'fallen by 20 percent, just as in each field.',
        'stayed the same, since the wheat is different.',
        'fallen by half, since there are more fields.',
        'increased, even though each field needs less.',
      ],
      answer: 'D',
      explanation: 'Twice as many fields at 80 percent of the water each gives 1.6 times the original amount.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Some birds line their nests with strongly scented leaves. Researchers replaced these leaves with unscented ones in half of a group of nests. Those nests soon held more biting insects, and the chicks in them weighed less. The scented leaves probably ______

Which choice most logically completes the text?`,
      choices: [
        'protect the chicks by keeping insects away.',
        'provide the chicks with an extra source of food.',
        'help the parent birds to find their own nests.',
        'attract the insects that the chicks like to eat.',
      ],
      answer: 'A',
      explanation: 'Without the scent there were more biting insects and lighter chicks. So the scent seems to drive insects away.',
    },
    {
      skill: SKILLS.i,
      prompt: md`A city closed one of its two main roads for repairs and expected heavy traffic on the other. Traffic there rose only slightly. Counts of people using trains and bicycles did not change much either. It appears that during the repairs, many people ______

Which choice most logically completes the text?`,
      choices: [
        'switched from driving to taking the train.',
        'used the closed road in spite of the repairs.',
        'made fewer trips than they usually did.',
        'drove on the open road at busier times.',
      ],
      answer: 'C',
      explanation: 'The missing drivers did not show up on the other road, on trains or on bicycles, so many trips were probably not made.',
    },
    {
      skill: SKILLS.i,
      prompt: md`The label on the violin says that it was made in Cremona in 1715. But the wood of its front comes from a tree that, according to its rings, was still growing in 1740. The label must therefore ______

Which choice most logically completes the text?`,
      choices: [
        'have been written by a famous violin maker.',
        'describe a violin that was made of older wood.',
        'prove that the violin was not made in Cremona.',
        'give a date that is too early for this violin.',
      ],
      answer: 'D',
      explanation: 'The tree was alive in 1740, so the violin was made after that. The rings say nothing about the place.',
    },
    {
      skill: SKILLS.i,
      prompt: md`Children in one study were shown a toy with a hidden button. Children who were told how it worked pressed the button and stopped. Children who were told nothing found the button and three other features as well. The researchers concluded that instruction can sometimes ______

Which choice most logically completes the text?`,
      choices: [
        'help children to find more features than they otherwise would.',
        'make a toy too difficult for most children to use.',
        'teach children to design better toys by themselves.',
        'discourage children from exploring on their own.',
      ],
      answer: 'D',
      explanation: 'The children who were shown one feature stopped there, while the others kept exploring and found more.',
    },
  ],
};
