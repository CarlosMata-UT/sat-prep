import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Rhetorical Synthesis';

export const lesson7_2: SeedModule = {
  title: '7.2 Using notes to reach a goal',
  body: md`## What you will learn

In these questions, a student has taken four or five notes and has a **goal**. You choose the sentence that reaches the goal. It looks like a lot of reading, but you can save time, because the goal tells you almost everything.

By the end of this lesson you will be able to:

- turn the goal into a short checklist
- remove choices that are true but miss the goal
- handle goals about comparing, introducing and emphasizing

### The idea

All four choices are usually grammatical and usually **true**. They differ in only one way: what they **do**. So don't ask "Is this correct?" Ask "Does this do the job?"

### Step by step

1. **Skip to the goal.** Find "The student wants to…".
2. **Make a checklist.** Underline each thing that the goal demands.
3. **Go to the choices** and test each one against the list.
4. **Use the notes** to check the facts in the choice you want.

### Turning goals into checklists

- **Emphasize a similarity** between A and B: names both A and B, and says what they **share**. Look for *both*, *like*, *as does*.
- **Emphasize a difference** between A and B: names both, and shows a contrast. Look for *while*, *whereas*, *unlike*, *but*.
- **Introduce X to an audience that doesn't know it:** says **who or what X is**.
- **Introduce X to an audience that already knows it:** doesn't waste words on explaining what X is.
- **Present the study and its findings:** says what was done **and** what was found out.
- **Make a generalization:** says something broad, not one example.
- **Explain an advantage:** says what is **better**, and than what.
- **Give a reason:** contains the *why*.

### Worked example 1: a difference

Notes:

- *The Arctic fox lives in the far north.*
- *Its fur is white in winter and brown in summer.*
- *The fennec fox lives in deserts.*
- *Its fur is a pale sand color all year.*

*The student wants to emphasize a difference between the two foxes.*

1. Checklist: both foxes, one contrast.
2. Judge the choices:
   - "The Arctic fox, which lives in the far north, has white fur in winter." Only one fox.
   - "The Arctic fox and the fennec fox are both kinds of fox." A similarity.
   - "The fennec fox lives in deserts and has pale fur." Only one fox.
   - "The Arctic fox's fur changes color with the seasons, while the fennec fox's stays the same." Both foxes and a contrast.

### Worked example 2: who is the audience?

*The student wants to introduce the sculptor Ada Kemp to an audience unfamiliar with her.*

The audience doesn't know her, so the sentence must say who she is: "Ada Kemp, a sculptor from Leeds, makes animals out of old farm tools." A sentence like "Kemp's latest work is her largest" would leave these readers asking, "Who is Kemp?"

If the audience **is** familiar with her, the opposite is true. "Her latest work is her largest" would be fine, and an introduction would waste their time.

### Worked example 3: a study and its result

Notes:

- *Researchers wanted to know whether plants respond to sound.*
- *They played a recording of a caterpillar eating to one group of plants.*
- *A second group heard no sound.*
- *The first group produced more of a chemical that caterpillars avoid.*

*The student wants to present the study's **findings**.*

"Researchers played a recording of a caterpillar to plants" is the **method**. The finding is: "Plants that heard a caterpillar eating produced more of a chemical that keeps caterpillars away." Words that mean results include *finding*, *result*, *conclusion* and *outcome*. Words that mean how it was done include *method*, *approach* and *procedure*. *Aim* and *purpose* mean what the researchers wanted to know.

### Worked example 4: a harder question

*The student wants to emphasize **how long** the bridge was in use **and** mention **why** it was closed.*

Two demands mean two checks. A choice that gives the length of use but no reason fails, even if it is beautifully written. So does a choice with only the reason. Number the parts of the goal and tick them off.

### Common traps

- **Choosing the sentence with the most information.** More isn't better. The goal decides.
- **Meeting half of the goal.**
- **Stopping at "true".**
- **Reading the notes first and getting lost in them.** Start with the goal.
- **A choice that changes a fact.** When two seem good, check the numbers and names against the notes.

### Try it yourself

Notes:

- *The Ferris wheel in Milltown opened in 1921.*
- *It was 90 feet tall.*
- *The wheel in Eastport opened in 1934.*
- *It was 90 feet tall.*

1. Write a sentence that emphasizes a **similarity**.
2. Write a sentence that emphasizes a **difference**.
3. Does "The Milltown wheel was 90 feet tall" reach either goal?

**Answers**

1. Both the Milltown and the Eastport wheels were 90 feet tall.
2. The Milltown wheel opened in 1921, thirteen years before the one in Eastport.
3. No. It names only one wheel.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Expression of ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The koala eats mainly eucalyptus leaves.
- It sleeps up to 20 hours a day.
- The giant panda eats mainly bamboo.
- It spends up to 14 hours a day eating.

The student wants to emphasize a similarity between koalas and giant pandas. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Koalas sleep up to 20 hours a day, while giant pandas eat for up to 14 hours a day.',
        'Koalas and giant pandas each depend mainly on a single kind of plant for food.',
        'Giant pandas, which spend up to 14 hours a day eating, feed mainly on bamboo.',
        'Koalas eat eucalyptus leaves, but giant pandas eat a different plant, bamboo.',
      ],
      answer: 'B',
      explanation: 'The goal needs both animals and something they share: relying mainly on one plant. Choice D turns the same facts into a difference.',
      formerExplanation: 'The goal needs both animals and something they share: relying mainly on one plant. The last choice turns the same facts into a difference.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Hedy Brandt was a German photographer.
- She took photographs of factories between 1925 and 1938.
- She often photographed machines from below.
- Her photographs make machines look like giant buildings.

The student wants to introduce Hedy Brandt to an audience unfamiliar with her. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        "Because they were taken from below, Brandt's photographs make machines look enormous.",
        'Between 1925 and 1938, many photographs of machines were taken from below.',
        'Hedy Brandt was a German photographer who took pictures of factories from 1925 to 1938.',
        "Brandt's factory photographs are well known for the unusual angle she often used.",
      ],
      answer: 'C',
      explanation: "An audience that doesn't know her needs to be told who she was. Only choice C does that.",
      formerExplanation: "An audience that doesn't know her needs to be told who she was. Only the first choice does that.",
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Researchers wanted to know whether dogs prefer food or praise.
- They tested 15 dogs.
- Each dog could choose between a bowl of food and its owner.
- Most of the dogs went to their owner at least as often as to the food.

The student wants to present the study's findings. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'To learn what dogs prefer, researchers let 15 dogs choose between food and an owner.',
        'Researchers have studied whether dogs care more about food or about being praised.',
        'Most of the 15 dogs chose their owner at least as often as they chose the food.',
        'Each of the 15 dogs in the study was given a bowl of food and could see its owner.',
      ],
      answer: 'C',
      explanation: 'Findings are what was discovered. The other choices give the aim or the method.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The Strand Bridge was built in 1888.
- It was made of iron.
- It was closed in 1971.
- Rust had weakened its supports.

The student wants to explain why the Strand Bridge was closed. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'The Strand Bridge, which was made of iron, was closed 83 years after it was built.',
        'The Strand Bridge was closed in 1971 because rust had weakened its supports.',
        'Built of iron in 1888, the Strand Bridge was still being used in the 1960s.',
        'Although it was made of iron, the Strand Bridge remained open until 1971.',
      ],
      answer: 'B',
      explanation: 'The goal asks for a reason. Only choice B mentions the rust.',
      formerExplanation: 'The goal asks for a reason. Only the first choice mentions the rust.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- A cello has four strings.
- It is played sitting down.
- A double bass usually has four strings.
- It is usually played standing up.

The student wants to emphasize a difference between the cello and the double bass. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Like the double bass, which is usually played standing up, the cello has four strings.',
        'The cello is played sitting down, whereas the double bass is usually played standing up.',
        'The double bass, an instrument with four strings, is usually played standing up.',
        'The cello and the double bass are both instruments that usually have four strings.',
      ],
      answer: 'B',
      explanation: 'A difference needs both instruments and a contrast. Number of strings is something they share.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Solar panels produce power only when the sun shines.
- Wind turbines can produce power at night.
- Wind turbines are noisier than solar panels.
- Both produce power without burning fuel.

The student wants to explain an advantage of wind turbines over solar panels. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Wind turbines can produce power at night, when solar panels cannot.',
        'Wind turbines, like solar panels, produce power without burning any fuel.',
        'Solar panels are quieter than wind turbines, which can work at night.',
        'Both wind turbines and solar panels are able to produce clean power.',
      ],
      answer: 'A',
      explanation: 'An advantage of wind must say what wind does better. Choice C mainly stresses an advantage of solar panels.',
      formerExplanation: 'An advantage of wind must say what wind does better. The third choice mainly stresses an advantage of solar panels.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The novel *Salt Road* was published in 1952.
- It was written by Irina Volkov.
- It tells the story of three sisters who run a ferry.
- It was made into a film in 1961.

The student wants to describe what *Salt Road* is about to an audience already familiar with Irina Volkov. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Irina Volkov is the author of a novel called *Salt Road*, which was published in 1952.',
        '*Salt Road*, a novel by the writer Irina Volkov, was made into a film in the year 1961.',
        "*Salt Road*, Volkov's 1952 novel, tells the story of three sisters who run a ferry.",
        'Irina Volkov was a writer whose 1952 novel was later turned into a well-known film.',
      ],
      answer: 'C',
      explanation: "The goal is the subject of the book. Only choice C mentions the sisters and the ferry, and it doesn't explain who Volkov is.",
      formerExplanation: "The goal is the subject of the book. Only the first choice mentions the sisters and the ferry, and it doesn't explain who Volkov is.",
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Honeybees live in groups of up to 60,000.
- Bumblebees live in groups of up to 400.
- Most species of bee live alone.
- Honeybees and bumblebees store food.

The student wants to correct the idea that most bees live in large groups. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Honeybees live in groups of up to 60,000, far larger than bumblebee groups.',
        'Both honeybees and bumblebees live together in groups and store their food.',
        'Bumblebees live in groups of up to 400, which is fewer than honeybees do.',
        'Although honeybees live in huge groups, most species of bee live alone.',
      ],
      answer: 'D',
      explanation: 'To correct the idea, the sentence must say that most species live alone.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Glass can be recycled again and again without losing quality.
- Most plastic can be recycled only a few times.
- Glass is heavier than plastic.
- Moving heavier goods uses more fuel.

The student wants to present one benefit **and** one drawback of using glass instead of plastic. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Glass can be recycled again and again, while most plastic can be recycled only a few times.',
        'Glass can be recycled endlessly, but because it is heavier than plastic, moving it uses more fuel.',
        'Because glass is heavier than plastic, more fuel is used when glass is moved from place to place.',
        'Plastic is lighter than glass, and moving lighter goods uses less fuel than moving heavier ones.',
      ],
      answer: 'B',
      explanation: 'The goal has two parts. Only choice B gives a benefit (recycling) and a drawback (weight and fuel).',
      formerExplanation: 'The goal has two parts. Only the first choice gives a benefit (recycling) and a drawback (weight and fuel).',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The city of Lund tested free buses for one year.
- The number of bus passengers rose by 40 percent.
- The number of cars on the road fell by 3 percent.
- Most of the new passengers had walked or cycled before.

The student wants to explain why car traffic fell only slightly. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Car traffic fell by 3 percent in the year when Lund tested free buses for its residents.',
        'When buses were free for one year, the number of bus passengers in Lund rose by 40 percent.',
        'The number of bus passengers rose by 40 percent, while the number of cars fell by 3 percent.',
        'Car traffic fell by only 3 percent because most new bus passengers used to walk or cycle.',
      ],
      answer: 'D',
      explanation: "The reason is who the new passengers were: people who hadn't been driving. Only choice D gives it.",
      formerExplanation: "The reason is who the new passengers were: people who hadn't been driving. Only the first choice gives it.",
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Tea and coffee both contain caffeine.
- A cup of coffee has about 95 milligrams.
- A cup of black tea has about 47 milligrams.
- A cup of green tea has about 28 milligrams.

The student wants to compare the amounts of caffeine in black tea and green tea. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'A cup of coffee has about 95 milligrams of caffeine, which is more than any kind of tea has.',
        'Black tea, green tea, and coffee are three drinks that are known to contain some caffeine.',
        'A cup of black tea has about half as much caffeine as the 95 milligrams in a cup of coffee.',
        'A cup of black tea has about 47 milligrams of caffeine, and a cup of green tea has about 28.',
      ],
      answer: 'D',
      explanation: 'The goal names black tea and green tea, so both amounts must appear.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Sofia Marchetti is a marine engineer.
- In 2019, she designed a robot that cleans ship hulls.
- Clean hulls move through water more easily.
- Ships with clean hulls use up to 10 percent less fuel.

The student wants to emphasize the importance of Marchetti's robot. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        "By keeping hulls clean, Marchetti's robot can help ships use up to 10 percent less fuel.",
        'Sofia Marchetti, who is a marine engineer, designed a robot for cleaning hulls in 2019.',
        "A ship's hull is the part that moves through the water, and it can be cleaned by a robot.",
        'In 2019, a marine engineer named Sofia Marchetti worked on the design of a new robot.',
      ],
      answer: 'A',
      explanation: 'Importance means why it matters. Saving fuel is the effect that matters.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Cave paintings in Region A show mostly animals.
- They are about 17,000 years old.
- Cave paintings in Region B show mostly human hands.
- They are about 30,000 years old.

The student wants to compare the ages of the two groups of paintings. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'The paintings in Region A show animals, while those in Region B show hands.',
        'The paintings in Region B are about 13,000 years older than those in Region A.',
        'The paintings in Region B, which show human hands, are about 30,000 years old.',
        'Both Region A and Region B have cave paintings that are thousands of years old.',
      ],
      answer: 'B',
      explanation: 'Comparing ages needs both groups and the relationship between their ages: $30{,}000 - 17{,}000 = 13{,}000$.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Origami is the art of folding paper.
- Engineers have used origami folds to pack large objects into small spaces.
- One telescope part was folded to fit inside a rocket.
- Airbags are folded so that they open quickly.

The student wants to make a generalization about how origami is used in engineering. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'One part of a telescope was folded so that it would fit in a rocket.',
        'Airbags need to open quickly, so they are folded in a certain way.',
        'Engineers use origami folds to fit large objects into small spaces.',
        'Origami is an art in which pieces of paper are folded into shapes.',
      ],
      answer: 'C',
      explanation: "A generalization covers many cases. The telescope and the airbag are single examples, and choice D isn't about engineering.",
      formerExplanation: "A generalization covers many cases. The telescope and the airbag are single examples, and the last choice isn't about engineering.",
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Ravens were given a box that opened when a stone was dropped into a tube.
- They learned to use the stone.
- The next day, they were offered a choice of objects.
- Most chose the stone, although the box was not there yet.

The student wants to present the study's conclusion that ravens can plan ahead and give the evidence for it. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Ravens seem able to plan: most chose the stone a day later, before the box had returned.',
        'Ravens learned to open a box by dropping a stone into the tube that was attached to it.',
        'Ravens were given a box with a tube, and the next day they were offered several objects.',
        'Ravens may be able to plan ahead, according to a study in which a box and a stone were used.',
      ],
      answer: 'A',
      explanation: "Two parts are needed: the conclusion and the evidence. Choice D gives the conclusion but doesn't say what the ravens did.",
      formerExplanation: "Two parts are needed: the conclusion and the evidence. The last choice gives the conclusion but doesn't say what the ravens did.",
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The first public library in Carter City opened in 1902.
- It had 800 books.
- Today, the library has 240,000 books.
- It also lends tools and musical instruments.

The student wants to emphasize how much the library's collection has grown. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        "The library's collection has grown from 800 books in 1902 to 240,000 books today.",
        'The library, which opened in 1902, now lends tools and instruments as well as books.',
        "Carter City's first public library, which opened in 1902, had a collection of 800 books.",
        'With a collection of 240,000 books, the library in Carter City is open to the public today.',
      ],
      answer: 'A',
      explanation: 'Growth needs a starting number and a later one. Only choice A has both.',
      formerExplanation: 'Growth needs a starting number and a later one. Only the first choice has both.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Ballpoint pens work in any direction because of air pressure and gravity.
- In space, ordinary ballpoint pens may not write well.
- A special pen uses gas to push the ink out.
- It can write upside down and under water.

The student wants to explain how the special pen works. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'The special pen can be used to write upside down and even under the water.',
        'In space, where ordinary ballpoint pens may fail, a special pen can be used.',
        'Ordinary ballpoint pens depend on gravity and may not write well in space.',
        'The special pen uses gas to push its ink out, so it does not depend on gravity.',
      ],
      answer: 'D',
      explanation: 'How it works is the gas that pushes the ink. Choice A says what the pen can do, not how.',
      formerExplanation: 'How it works is the gas that pushes the ink. The second choice says what the pen can do, not how.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- The Aral School taught weaving from 1919 to 1933.
- Its teachers believed that everyday objects should be beautiful.
- Students wove blankets, curtains, and chair covers.
- Many of its designs are still sold today.

The student wants to emphasize the school's lasting influence. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'The Aral School taught weaving for 14 years, beginning in 1919 and ending in 1933.',
        'Students at the Aral School learned to weave blankets, curtains, and chair covers.',
        'Although the Aral School closed in 1933, many of its designs are still sold today.',
        'Teachers at the Aral School believed that objects used every day should be beautiful.',
      ],
      answer: 'C',
      explanation: 'Lasting influence means an effect that continues. Designs that are still sold show this.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Sleep researcher Ngozi Bello studied 60 nurses who worked at night.
- Half of them wore dark glasses on the way home.
- Those nurses slept 40 minutes longer on average.
- Morning light tells the brain to stay awake.

The student wants to explain **why** the dark glasses helped the nurses sleep longer. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        "The glasses blocked morning light, which would otherwise tell the nurses' brains to stay awake.",
        'Nurses who wore dark glasses on their way home slept an average of 40 minutes longer than others.',
        'Ngozi Bello asked half of the 60 nurses in her study to wear dark glasses on their way home.',
        'Ngozi Bello, who studies sleep, looked at the sleep of 60 nurses who worked during the night.',
      ],
      answer: 'A',
      explanation: 'The reason is the effect of morning light on the brain. Choice B gives the result, not the reason.',
      formerExplanation: 'The reason is the effect of morning light on the brain. The second choice gives the result, not the reason.',
    },
    {
      skill: SKILL,
      prompt: md`While researching a topic, a student has taken the following notes:

- Composer Louis Adeyemi wrote *Tidal* in 2003.
- It is played on instruments made from driftwood.
- Composer Mei Lin wrote *Harbor* in 2011.
- It is played on instruments made from ship parts.

The student wants to emphasize a similarity between *Tidal* and *Harbor*. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        '*Tidal*, written in 2003, is played on instruments made from driftwood found beside the sea.',
        '*Harbor* was written by Mei Lin in 2011, eight years after Louis Adeyemi had written *Tidal*.',
        '*Tidal* uses instruments made from driftwood, while *Harbor* uses ones made from ship parts.',
        'Both *Tidal* and *Harbor* are played on instruments made from materials connected with the sea.',
      ],
      answer: 'D',
      explanation: 'Driftwood and ship parts are both connected with the sea. Choice C presents the materials as a difference.',
      formerExplanation: 'Driftwood and ship parts are both connected with the sea. The last choice presents the materials as a difference.',
    },
  ],
};
