import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  t: 'Transitions',
  s: 'Rhetorical Synthesis',
};

export const exam7: SeedModule = {
  title: 'Unit 7 exam: Expression of ideas',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- transitions
- using notes to reach a goal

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
    { type: 'khan', title: 'Khan Academy: Expression of ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.t,
      prompt: md`The museum expected about 200 visitors on its first day. ______ more than 3,000 people lined up outside.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Instead,',
        'Therefore,',
        'For example,',
        'Similarly,',
      ],
      answer: 'A',
      explanation: 'The second sentence replaces what was expected with what really happened.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Spiders are not insects. ______ they have eight legs rather than six, and they have no antennae.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Specifically,',
        'However,',
        'As a result,',
        'Meanwhile,',
      ],
      answer: 'A',
      explanation: 'The second sentence gives the exact details behind the first statement.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The road to the village was blocked by snow for three days. ______ the school stayed closed.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Nevertheless,',
        'In contrast,',
        'Consequently,',
        'Likewise,',
      ],
      answer: 'C',
      explanation: 'The blocked road is the cause, and the closed school is its effect.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The paint dries in under an hour. ______ it is easy to wash off brushes with plain water.

Which choice completes the text with the most logical transition?`,
      choices: [
        'For this reason,',
        'On the contrary,',
        'In addition,',
        'Instead,',
      ],
      answer: 'C',
      explanation: 'Both sentences name an advantage, so the second adds to the first. Drying fast is not the reason that it washes off.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The actor forgot two of his lines on opening night. ______ the audience gave him a standing ovation.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Accordingly,',
        'Nonetheless,',
        'In other words,',
        'For instance,',
      ],
      answer: 'B',
      explanation: 'The applause is surprising after a mistake, so a word that signals contrast is needed.',
    },
    {
      skill: SKILLS.t,
      prompt: md`First, the seeds are soaked overnight. ______ they are spread on a tray and covered with a damp cloth.

Which choice completes the text with the most logical transition?`,
      choices: [
        'In fact,',
        'However,',
        'Similarly,',
        'Next,',
      ],
      answer: 'D',
      explanation: 'The sentences give steps in order.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Many plants close their leaves at night. The prayer plant, ______ folds its leaves upward like a pair of hands.

Which choice completes the text with the most logical transition?`,
      choices: [
        'on the other hand,',
        'for example,',
        'as a result,',
        'in conclusion,',
      ],
      answer: 'B',
      explanation: 'The prayer plant is one of the many plants that do this.',
    },
    {
      skill: SKILLS.t,
      prompt: md`In the north, builders used stone because it was plentiful. In the south, ______ stone was rare, and houses were made of clay.

Which choice completes the text with the most logical transition?`,
      choices: [
        'by contrast,',
        'in short,',
        'therefore,',
        'for example,',
      ],
      answer: 'A',
      explanation: 'North and south are opposites here: stone was plentiful in one and rare in the other.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The fossil has feathers, hollow bones and a wishbone. ______ it looks a great deal like a modern bird.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Even so,',
        'Previously,',
        'Instead,',
        'In short,',
      ],
      answer: 'D',
      explanation: 'The second sentence sums up the three features in the first.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The composer wrote her first symphony at nineteen. ______ when she was seventy, she completed her ninth.

Which choice completes the text with the most logical transition?`,
      choices: [
        'In other words,',
        'For instance,',
        'As a result,',
        'Decades later,',
      ],
      answer: 'D',
      explanation: 'From nineteen to seventy is about fifty years, so a phrase about time fits.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The medicine is safe for most adults. ______ it should not be given to children under six.

Which choice completes the text with the most logical transition?`,
      choices: [
        'That said,',
        'Indeed,',
        'Likewise,',
        'Consequently,',
      ],
      answer: 'A',
      explanation: 'The second sentence limits the first one. "That said" introduces such a limit.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Silk is soft and light. Many people ______ assume that it is weak, but a silk thread is stronger than a steel thread of the same weight.

Which choice completes the text with the most logical transition?`,
      choices: [
        'likewise',
        'nevertheless',
        'instead',
        'therefore',
      ],
      answer: 'D',
      explanation: 'People draw a conclusion from the softness of silk, so a word for a result fits. "Nevertheless" would signal a contrast.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The town could not afford a new library. ______ residents turned an empty fire station into one and filled it with donated books.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Likewise,',
        'In contrast,',
        'For instance,',
        'So',
      ],
      answer: 'D',
      explanation: 'The lack of money led the residents to find another way.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Coffee plants grow best in cool mountain air. ______ as temperatures rise, farmers are moving their fields higher up the slopes.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Nevertheless,',
        'By contrast,',
        'Accordingly,',
        'In other words,',
      ],
      answer: 'C',
      explanation: 'The move follows from the need for cool air and the rising temperatures.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Most critics disliked the building when it opened. ______ it appears on postcards and is the city's most loved landmark.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Today,',
        'Therefore,',
        'For example,',
        'In particular,',
      ],
      answer: 'A',
      explanation: "The text contrasts the past with the present, so a time word fits. Critics' dislike didn't cause the later love.",
    },
    {
      skill: SKILLS.t,
      prompt: md`The experiment did not prove the theory wrong. ______ it showed that the theory works only at low temperatures.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Similarly,',
        'Finally,',
        'For example,',
        'Rather,',
      ],
      answer: 'D',
      explanation: '"Rather" corrects the first idea: not wrong, but limited.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Octopuses can open jars, solve mazes and recognize faces. ______ they are among the most intelligent animals without a backbone.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Otherwise,',
        'Clearly,',
        'Meanwhile,',
        'However,',
      ],
      answer: 'B',
      explanation: 'The abilities are evidence, and the second sentence is the conclusion that they make obvious.',
    },
    {
      skill: SKILLS.t,
      prompt: md`You should water the plant only when its soil is dry. ______ its roots will rot.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Otherwise,',
        'Likewise,',
        'Therefore,',
        'In addition,',
      ],
      answer: 'A',
      explanation: 'The roots rot if the advice is not followed, and that is what "otherwise" means.',
    },
    {
      skill: SKILLS.t,
      prompt: md`The orchestra lost its concert hall in the fire. ______ the musicians have been performing in schools, churches and even a train station.

Which choice completes the text with the most logical transition?`,
      choices: [
        'In other words,',
        'For this purpose,',
        'By comparison,',
        'Since then,',
      ],
      answer: 'D',
      explanation: 'The performances began after the fire and continue, so "since then" fits.',
    },
    {
      skill: SKILLS.t,
      prompt: md`Bats help farmers by eating insects that damage crops. ______ bees help farmers by carrying pollen from plant to plant.

Which choice completes the text with the most logical transition?`,
      choices: [
        'As a result,',
        'On the contrary,',
        'Even so,',
        'Similarly,',
      ],
      answer: 'D',
      explanation: 'Both animals help farmers, so the second sentence gives a like case.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- The Atacama Desert is in Chile.
- It is one of the driest places on Earth.
- Some of its weather stations have recorded no rain for years at a time.
- After rare heavy rains, its soil can be covered with flowers.

The student wants to emphasize how dry the Atacama Desert is. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'The Atacama Desert, which is in Chile, can be covered with flowers after it rains.',
        'At some weather stations in the Atacama Desert, years can pass without any rain.',
        'Chile is home to the Atacama Desert, where there are several weather stations.',
        "When heavy rain falls in the Atacama Desert, flowers can cover the desert's soil.",
      ],
      answer: 'B',
      explanation: 'Years without rain shows how dry the desert is. Flowers after rain draw attention to something else.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Wilma Okoro is a contemporary sculptor.
- She works with metal from old bicycles.
- *Turning* (2018) is made of 300 bicycle wheels.
- *Chainmail* (2021) is made of more than 2,000 bicycle chains.

The student wants to emphasize a similarity between the two sculptures. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        '*Turning* is made of 300 wheels, while *Chainmail* is made of over 2,000 chains.',
        'Wilma Okoro used parts of old bicycles to make both *Turning* and *Chainmail*.',
        'Wilma Okoro completed *Chainmail* in 2021, three years after she made *Turning*.',
        'The sculptor Wilma Okoro used over 2,000 bicycle chains to make *Chainmail*.',
      ],
      answer: 'B',
      explanation: '"Both" points to what the works share: old bicycle parts. The sentence with "while" gives a difference.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Mount Kessa and Mount Oril are volcanoes.
- Mount Kessa is 2,100 meters tall and last erupted in 1911.
- Mount Oril is 3,400 meters tall and last erupted in 2019.

The student wants to contrast the two volcanoes by their most recent eruptions. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Mount Oril is 3,400 meters tall, while Mount Kessa is 2,100 meters tall.',
        'Mount Kessa and Mount Oril are both volcanoes that erupted after 1900.',
        'Mount Kessa, a volcano that is 2,100 meters tall, last erupted in 1911.',
        'Mount Oril erupted in 2019, but Mount Kessa has not erupted since 1911.',
      ],
      answer: 'D',
      explanation: 'The goal is a contrast of eruptions, so both dates and a contrast word are needed. Height is a different contrast.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Researchers wanted to know how crows react to danger.
- They wore masks while they trapped and released several crows.
- Later, they walked through the same area with and without the masks.
- Crows scolded people in the masks, even years afterward.

The student wants to present the study's main finding. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Researchers wore masks while they trapped and then released several crows.',
        'Years after being trapped, crows still scolded people who wore the same masks.',
        'Researchers set out to learn how crows react to danger in their own area.',
        'The researchers walked through the area both with and without their masks.',
      ],
      answer: 'B',
      explanation: 'The finding is what the crows did. The other sentences give the question or the method.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Basalt is a dark volcanic rock.
- Farmers can spread crushed basalt on their fields.
- It slowly releases minerals that plants need.
- It also absorbs carbon dioxide from the air as it breaks down.

The student wants to explain an environmental benefit of using crushed basalt. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'As crushed basalt breaks down in fields, it absorbs carbon dioxide from the air.',
        'Basalt, which comes from volcanoes, is a dark rock that farmers can crush.',
        'Farmers who want to feed their plants can spread crushed basalt on their fields.',
        'Crushed basalt is slow to release the minerals that plants in a field need.',
      ],
      answer: 'A',
      explanation: 'Taking carbon dioxide out of the air helps the environment. Feeding plants is a benefit for farmers.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Lucía Ferrán (1888–1961) was a Spanish astronomer.
- She discovered four comets.
- One of them, Comet Ferrán, returns every 71 years.
- It will next be visible in 2034.

The student wants to introduce Lucía Ferrán to readers who have never heard of her. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Comet Ferrán, which returns every 71 years, will next be visible in the year 2034.',
        'Lucía Ferrán, a Spanish astronomer who lived from 1888 to 1961, discovered four comets.',
        'Ferrán discovered four comets, including one that is named after her.',
        "Of the four comets that she discovered, Ferrán's best known will return in 2034.",
      ],
      answer: 'B',
      explanation: 'New readers need to know who she was: her nationality, her job and when she lived.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Wool and cotton are natural fibers.
- Wool can absorb up to 30 percent of its weight in water before it feels wet.
- Cotton can absorb about 8 percent.
- Hikers often wear wool socks.

The student wants to explain why hikers might choose wool socks over cotton ones. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Wool and cotton are natural fibers, and both of them can absorb some water.',
        'Hikers often wear socks that are made of wool, which is a natural fiber.',
        'Wool can absorb far more water than cotton can before it begins to feel wet.',
        'Cotton can absorb about 8 percent of its weight in water before it feels wet.',
      ],
      answer: 'C',
      explanation: 'The reason must compare the two fibers in a way that matters to feet. Saying that hikers wear wool gives no reason.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- The Tarn Bridge opened in 1932.
- It was designed for 6,000 cars a day.
- By 2020, 41,000 cars were using it every day.
- A second bridge opened in 2023.

The student wants to emphasize how much the traffic on the Tarn Bridge had grown. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'The Tarn Bridge, which opened in 1932, was joined by a second bridge in 2023.',
        'Designed for 6,000 cars a day, the Tarn Bridge was carrying 41,000 a day by 2020.',
        'By 2020, a total of 41,000 cars were using the Tarn Bridge every single day.',
        'When the Tarn Bridge opened in 1932, it was designed for 6,000 cars a day.',
      ],
      answer: 'B',
      explanation: "Growth needs both numbers. The choices with only one number don't show a change.",
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- *The Glass Orchard* is a 2016 novel by Mei Sorensen.
- It is told by three sisters.
- Each sister describes the same summer.
- Their accounts disagree about what happened.

The student wants to describe how the novel is told. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Mei Sorensen is the author of *The Glass Orchard*, which was published in 2016.',
        '*The Glass Orchard*, a novel by Mei Sorensen, describes the events of one summer.',
        'In *The Glass Orchard*, three sisters give conflicting accounts of the same summer.',
        'Mei Sorensen wrote about three sisters in her 2016 novel, *The Glass Orchard*.',
      ],
      answer: 'C',
      explanation: 'How it is told means who narrates and in what way: three narrators who disagree.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Tardigrades are animals less than a millimeter long.
- They can survive without water for decades.
- They can survive temperatures close to absolute zero.
- In 2007, some survived ten days in open space.

The student wants to make a generalization about tardigrades. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'In 2007, a group of tardigrades survived for ten days in open space.',
        'Tardigrades can survive without any water for a period of several decades.',
        'Tardigrades can survive conditions that would kill most other living things.',
        'Tardigrades, which are animals, are less than a single millimeter long.',
      ],
      answer: 'C',
      explanation: 'A generalization covers all the examples. The other choices each give one fact.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Saffron is a spice made from crocus flowers.
- Each flower produces three red threads.
- The threads must be picked by hand.
- It takes about 150 flowers to make one gram.

The student wants to explain why saffron is expensive. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Saffron, a spice that is made from the crocus flower, comes in the form of red threads.',
        'One gram of saffron takes about 150 flowers, and the threads must be picked by hand.',
        'Every crocus flower produces three of the red threads that are used to make saffron.',
        'Saffron is a spice that is sold by the gram and made from a flower called the crocus.',
      ],
      answer: 'B',
      explanation: 'A large number of flowers and work by hand explain a high price.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Architect Samir Halabi designed the Norvik Library.
- Its roof collects rain.
- The rain is stored under the building.
- It is used to water the gardens and flush the toilets.

The student wants to explain how the library uses the rain that it collects. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'The Norvik Library, which has a roof and gardens, was designed by Samir Halabi.',
        'Samir Halabi designed a library with a roof that is able to collect rain.',
        'Rain from the roof of the Norvik Library waters its gardens and flushes its toilets.',
        'The rain that falls on the Norvik Library is stored under the building.',
      ],
      answer: 'C',
      explanation: 'The goal is the use of the water. Collecting and storing it are earlier steps.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Some historians think that the Lorne stones were a calendar.
- Others think that they marked a burial place.
- In 2015, a team found human remains beneath three of the stones.
- The remains are as old as the stones.

The student wants to present evidence for one of the explanations. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Human remains as old as the Lorne stones support the idea that they marked a burial place.',
        'Historians disagree about whether the Lorne stones were a calendar or marked a burial place.',
        'In 2015, a team of researchers examined the ground that lies beneath the Lorne stones.',
        'Some historians think that the Lorne stones were once used by people as a calendar.',
      ],
      answer: 'A',
      explanation: 'Evidence and the explanation it supports must both be there. The other choices give only views or a method.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Green sea turtles eat mostly sea grass.
- Hawksbill turtles eat mostly sponges.
- Both species live in warm oceans.
- Both are at risk of extinction.

The student wants to emphasize a difference between the two species. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Green sea turtles and hawksbill turtles are both species that live in warm oceans.',
        'Like hawksbill turtles, green sea turtles are a species at risk of extinction.',
        'Hawksbill turtles, which live in warm oceans, eat a diet of mostly sponges.',
        'Green sea turtles eat mostly sea grass, whereas hawksbill turtles eat mostly sponges.',
      ],
      answer: 'D',
      explanation: '"Whereas" sets the two diets against each other. Where they live and their risk are similarities.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- In 1854, a town replaced its wells with piped water.
- Cases of a serious stomach illness fell by 80 percent in two years.
- A nearby town kept its wells.
- Cases there did not change.

The student wants to use a comparison to show that piped water improved health. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Two years after a town replaced its wells with piped water, cases of illness fell by 80 percent.',
        'Illness fell by 80 percent in the town with piped water but not in the nearby town with wells.',
        'A town replaced its wells with piped water in 1854, and a nearby town decided to keep its wells.',
        'In a town that kept its wells, the number of cases of a serious stomach illness did not change.',
      ],
      answer: 'B',
      explanation: "A comparison needs the results of both towns. The choice about one town's 80 percent fall leaves out the other town.",
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Jun Takeda invented a folding wheelchair in 1987.
- It weighed 9 kilograms.
- Earlier wheelchairs weighed about 22 kilograms.
- Takeda had used a wheelchair since childhood.

The student wants to emphasize the advantage of Takeda's wheelchair over earlier ones. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Jun Takeda, who had used a wheelchair since childhood, invented one that folds.',
        'In 1987, Jun Takeda invented a folding wheelchair that weighed 9 kilograms.',
        "At 9 kilograms, Takeda's wheelchair weighed less than half as much as earlier ones.",
        'Before 1987, when Takeda invented his, wheelchairs weighed about 22 kilograms.',
      ],
      answer: 'C',
      explanation: 'The advantage is the lower weight, and it takes both weights to show it. 9 is less than half of 22.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Ice cores are long tubes of ice drilled from glaciers.
- Each year of snow forms a layer.
- Bubbles in the ice hold ancient air.
- Scientists measure the gases in the bubbles.

The student wants to explain how ice cores give information about the air of the past. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Scientists can measure the gases of ancient air that is held in bubbles in ice cores.',
        'Ice cores, which are long tubes of ice, are drilled from glaciers by scientists.',
        'Every year of snow on a glacier forms one of the layers that are seen in an ice core.',
        'Scientists study ice cores, which contain both layers of snow and many small bubbles.',
      ],
      answer: 'A',
      explanation: 'The link between the ice and past air is the ancient air in the bubbles, which can be measured.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- The Halden Prize is given to one scientist each year.
- It was first given in 1950.
- Chemist Aaliyah Brooks won it in 2022.
- She developed a plastic that breaks down in seawater.

The student wants to state why Aaliyah Brooks won the Halden Prize. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Aaliyah Brooks, who is a chemist, won the Halden Prize, which has been given since 1950.',
        'In 2022, the scientist who won the Halden Prize was a chemist named Aaliyah Brooks.',
        'Aaliyah Brooks won the 2022 Halden Prize for developing a plastic that breaks down in seawater.',
        'The Halden Prize, which is given to one scientist each year, was won by Brooks in 2022.',
      ],
      answer: 'C',
      explanation: 'The reason is her work on the plastic. The other choices say only that she won.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- City gardens in Dorvale produce 90 tons of vegetables a year.
- They also give 2,300 people a place to meet.
- Some gardens have soil that contains lead.
- Testing the soil costs \$40 per garden.

The student wants to mention both a benefit and a risk of the gardens. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'The gardens in Dorvale produce 90 tons of vegetables a year and give 2,300 people a place to meet.',
        md`Some of the gardens in Dorvale have soil that contains lead, and testing the soil costs \$40 each.`,
        'The gardens in Dorvale produce 90 tons of vegetables a year, but some contain lead in their soil.',
        'The city gardens in Dorvale are a place where as many as 2,300 people are able to meet.',
      ],
      answer: 'C',
      explanation: 'Vegetables are a benefit and lead is a risk. The other choices give two benefits, a risk and its cost, or one benefit.',
    },
    {
      skill: SKILLS.s,
      prompt: md`While researching a topic, a student has taken the following notes:

- Many people think that lemmings jump off cliffs on purpose.
- A 1958 film showed them falling into the sea.
- The filmmakers had pushed them.
- Lemmings do sometimes drown when they cross rivers.

The student wants to correct a common belief about lemmings. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        'Lemmings do not jump off cliffs on purpose: in a famous film, they had been pushed.',
        'Many people believe that lemmings sometimes jump off cliffs into the sea on purpose.',
        'A film that was made in 1958 showed a group of lemmings as they fell into the sea.',
        'Lemmings sometimes drown when they try to cross rivers in the places where they live.',
      ],
      answer: 'A',
      explanation: 'To correct a belief, the sentence must say that it is false. One choice only repeats the belief.',
    },
  ],
};
