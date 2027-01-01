import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Inferences';

export const lesson5_4: SeedModule = {
  title: '5.4 Inferences',
  body: md`## What you will learn

An inference is something the text doesn't say but that **must follow** from what it does say. On the SAT, these questions usually end with a blank, and you choose the most logical ending. The right answer is often less exciting than the wrong ones, because it goes only as far as the evidence does.

By the end of this lesson you will be able to:

- follow the steps of a short argument
- predict the ending before you look at the choices
- reject endings that go too far

### The idea

If you come home and find the street wet, the cars wet and your neighbor closing an umbrella, you can infer that it rained. You can't infer that it rained **all day**, or that it will rain **tomorrow**. Those might be true, but your evidence doesn't reach that far.

SAT inference questions work in the same way. Stay inside what the evidence proves.

### Step by step

1. **List the facts.** Put each sentence into a few simple words.
2. **Look for the turn.** Words like *but* or *however* show where the facts pull against each other. The ending often explains that pull.
3. **Ask "so what?"** Put the facts together and finish the sentence yourself.
4. **Compare** your ending with the choices.
5. **Test the winner:** "Could all the facts be true and this choice still be false?" If yes, it goes too far.

### Worked example 1: fitting two facts together

*The museum's oldest clock was made in 1650. Tests show that the clock's wooden case comes from a tree that was still growing in 1720. This suggests that ______*

1. The facts: clock made in 1650, but the case comes from a tree alive in 1720.
2. The pull: a case can't be made from a tree that hasn't been cut yet.
3. So what? The case must be **newer** than the clock.
4. Good ending: "the clock's case is not the original one."
5. Too far: "the clock is a fake." The clock itself could still be from 1650.

### Worked example 2: ruling out an explanation

*Some researchers think that the birds left the island because food ran out. But surveys from that period show that the island's plants and insects were as plentiful as ever. Therefore, ______*

If food was plentiful, a lack of food can't explain the departure. Good ending: "something other than a lack of food probably caused the birds to leave."

The text doesn't say **what** the other cause was. A choice such as "the birds left because of storms" invents a fact.

### Worked example 3: two groups

*In one test, a dog found hidden food when its owner pointed at the right box. It also found the food when a stranger pointed. When nobody pointed, the dog chose a box at random. This suggests that the dog ______*

1. Pointing helps, because without it the dog guesses.
2. **Who** points doesn't matter.
3. Good ending: "can follow a human's pointing, even if the person is unfamiliar."
4. Wrong: "found the food by smell." With smell, it would also succeed when nobody pointed.

Comparing what **changed** with what **stayed the same** is the key to questions about experiments.

### Strong words and careful words

Right answers often include *may*, *probably*, *some* or *at least*. Wrong answers often include *all*, *never*, *only*, *the best* or *proves*. This isn't a rule, so always check the facts, but a strong word should make you look twice.

### Worked example 4: a harder question

*Letters from the 1700s suggest that the composer wrote quickly. But letters were often written to impress rich supporters. His notebooks, which he showed to no one, are full of crossed-out pages and repeated attempts. Therefore, ______*

1. One source (the letters) says quick. But it may not be honest.
2. Another source (the notebooks) shows slow, repeated work. He had no reason to lie there.
3. Good ending: "the composer may have worked more slowly than his letters suggest."

Ask which source the author **trusts**. The reason for doubt is given in the text.

### Common traps

- **Going too far.** The most common trap of all.
- **Bringing in outside knowledge.**
- **Repeating a fact** from the text instead of drawing a conclusion.
- **Getting the direction backward**, for example saying that the older object is newer.

### Try it yourself

Finish each one in your own words.

1. *The bakery sells out by 9 a.m. on weekdays. On Saturdays it bakes twice as much bread and still sells out by 9 a.m. So on Saturdays, ______*
2. *The paint on the wall contains a pigment first made in 1856. So the paint ______*
3. *Plants near the window grew tall, and so did plants far from it under a lamp. Plants far from it with no lamp stayed small. So the plants probably need ______*

**Answers**

1. …the bakery sells about twice as much bread in the same time.
2. …can't have been applied before 1856.
3. …light, which can come from either the sun or a lamp.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Information and ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-information-and-ideas' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`A wooden boat was found beneath a layer of volcanic ash. The ash has been dated to an eruption that took place about 3,000 years ago. Because the ash lies on top of the boat and has not been disturbed, the boat most likely ______

Which choice most logically completes the text?`,
      choices: [
        'was built some time after the volcano erupted.',
        'was destroyed by people fleeing the volcano.',
        'was carried there by the ash.',
        'was already there when the volcano erupted.',
      ],
      answer: 'D',
      explanation: 'The ash fell on top of the boat, so the boat must have been there first. Nothing is said about people fleeing.',
    },
    {
      skill: SKILL,
      prompt: md`A shop owner lowered the price of umbrellas on rainy days, expecting to sell more. Sales on rainy days stayed the same as before. This suggests that on rainy days, people who buy umbrellas ______

Which choice most logically completes the text?`,
      choices: [
        'prefer to buy more than one umbrella at once.',
        'have not noticed that it is raining.',
        'do so because they need one, whatever the price.',
        'would rather buy umbrellas on sunny days.',
      ],
      answer: 'C',
      explanation: "The lower price made no difference, so price isn't what decides these purchases. Need is the best explanation.",
    },
    {
      skill: SKILL,
      prompt: md`Some fish in a dark cave have no working eyes, yet they avoid rocks as well as fish that can see. When researchers covered the nerve cells along the fish's sides, the fish began to bump into rocks. This suggests that the fish ______

Which choice most logically completes the text?`,
      choices: [
        'use those nerve cells to sense objects around them.',
        'can see a little when they are close to rocks.',
        'avoid rocks by remembering where they are.',
        'swim more slowly than fish that are able to see.',
      ],
      answer: 'A',
      explanation: 'When the cells were covered, the skill disappeared. So the cells are what the fish use to avoid rocks.',
    },
    {
      skill: SKILL,
      prompt: md`Historians have a map that the trader claimed to have drawn during his journey in 1610. But the map shows a town that was not founded until 1634. Therefore, the map ______

Which choice most logically completes the text?`,
      choices: [
        'shows that the trader never really went on any journey.',
        'was probably not completed during the 1610 journey.',
        'proves that the town was founded before 1610.',
        'was the first map to show the town.',
      ],
      answer: 'B',
      explanation: "A map finished in 1610 couldn't show a town from 1634. But the trader may still have made the journey, so choice A goes too far.",
      formerExplanation: "A map finished in 1610 couldn't show a town from 1634. But the trader may still have made the journey, so the second choice goes too far.",
    },
    {
      skill: SKILL,
      prompt: md`In a study, one group of people read a story on paper and another read it on a screen. Both groups understood the events equally well. But when asked to put the events in order, the paper readers did much better. This suggests that reading on paper may ______

Which choice most logically completes the text?`,
      choices: [
        'help readers understand every single part of a story better.',
        'help readers remember when things happened in a story.',
        'take readers less time than reading on a screen.',
        'make readers enjoy a story more than a screen does.',
      ],
      answer: 'B',
      explanation: 'The groups were equal in understanding. The only difference was the order of events, so the inference must be about that.',
    },
    {
      skill: SKILL,
      prompt: md`Bakers in the town say that the soft local water makes their bread special. However, a baker who moved to a city with hard water, using the same recipe and flour, made bread that tasters could not tell apart from the original. This suggests that ______

Which choice most logically completes the text?`,
      choices: [
        "the town's water may not be the reason its bread is special.",
        "the town's bread is not special in any way.",
        "hard water makes better bread than the town's soft water does.",
        'the baker used the wrong recipe in the city.',
      ],
      answer: 'A',
      explanation: "The water changed, but the bread didn't. So the water is probably not the cause. The bread may still be special for another reason.",
    },
    {
      skill: SKILL,
      prompt: md`The novelist told interviewers that she never planned her books. After her death, her desk was found to contain detailed outlines, dated before each novel was written. It is therefore likely that the novelist ______

Which choice most logically completes the text?`,
      choices: [
        'wrote her outlines after finishing her books.',
        'did not write the novels herself.',
        'planned her books more than she admitted.',
        'stopped planning her books later in life.',
      ],
      answer: 'C',
      explanation: 'The outlines are dated before the novels, so she did plan. That contradicts what she told interviewers.',
    },
    {
      skill: SKILL,
      prompt: md`A species of moth is found only where a certain cactus grows. The moth lays its eggs on the cactus, and its young eat nothing else. If the cactus were to disappear from an area, the moth would most likely ______

Which choice most logically completes the text?`,
      choices: [
        'begin to lay its eggs on other plants.',
        'grow larger than before.',
        'become active during the day.',
        'disappear from that area as well.',
      ],
      answer: 'D',
      explanation: "The young eat nothing but the cactus, so the moth couldn't survive without it.",
    },
    {
      skill: SKILL,
      prompt: md`Two teams built towers from the same kit. The first team spent most of its time planning and built one tower. The second team built quickly, watched each tower fall, and built again. The second team's final tower was much taller. This suggests that, for this task, ______

Which choice most logically completes the text?`,
      choices: [
        'planning was of no use to either of the teams.',
        'the second team had been given a better kit.',
        'learning from failed attempts was more useful than long planning.',
        'the first team did not really want to build a tall tower for this task.',
      ],
      answer: 'C',
      explanation: "The kits were the same. The difference was testing and trying again. \"Of no use\" goes too far, because the text doesn't show that.",
    },
    {
      skill: SKILL,
      prompt: md`Many people assume that the desert town grew because of its gold mine. But records show that the town's population had already doubled before gold was discovered there. Therefore, the town's early growth ______

Which choice most logically completes the text?`,
      choices: [
        'was slower than people believed.',
        'ended when gold was discovered.',
        'must have had a cause other than gold.',
        'was caused by rumors of a gold mine.',
      ],
      answer: 'C',
      explanation: "Growth that came before the discovery can't have been caused by it. The text doesn't say what the real cause was.",
    },
    {
      skill: SKILL,
      prompt: md`Birds that eat seeds have thick, strong beaks. Birds that drink from flowers have long, thin ones. A newly found fossil bird has a thick, strong beak. Based on this information, the fossil bird most likely ______

Which choice most logically completes the text?`,
      choices: [
        'ate seeds.',
        'drank from flowers.',
        'could not fly.',
        'lived near water.',
      ],
      answer: 'A',
      explanation: 'Its beak matches the beaks of seed eaters. The text says nothing about flying or water.',
    },
    {
      skill: SKILL,
      prompt: md`Visitors often say that the painting's blue sky looks cheerful. Chemists have found that the blue paint was originally a pale gray that changed color over centuries. This means that the cheerful sky ______

Which choice most logically completes the text?`,
      choices: [
        'was added by another painter several centuries later.',
        'will soon turn back to its original gray.',
        "was the painter's favorite part of the work.",
        'was probably not what the painter meant viewers to see.',
      ],
      answer: 'D',
      explanation: "The painter used gray, and the blue came later through a chemical change. So the cheerful effect wasn't the plan.",
    },
    {
      skill: SKILL,
      prompt: md`When a teacher praised students for being smart, the students later chose easy puzzles. When she praised them for working hard, they chose difficult ones. The puzzles and the students' abilities were similar in both groups. This suggests that ______

Which choice most logically completes the text?`,
      choices: [
        'students should never be praised for their work or for their abilities.',
        'the kind of praise students hear can affect the challenges they choose.',
        'students who are smart do not like difficult puzzles.',
        'difficult puzzles make students work harder in school.',
      ],
      answer: 'B',
      explanation: 'Everything was similar except the kind of praise, so the praise is the best explanation for the different choices.',
    },
    {
      skill: SKILL,
      prompt: md`A letter describes the bridge as "new". The bridge was finished in 1802 and destroyed by a flood in 1809. The letter itself has no date, but it must have been written ______

Which choice most logically completes the text?`,
      choices: [
        'no later than a few years after the bridge was finished.',
        'before work on the bridge had started.',
        'by the same person who designed and built the bridge.',
        'many years after the flood of 1809.',
      ],
      answer: 'A',
      explanation: 'The writer saw a "new" bridge, so the letter dates from after 1802 and probably before the flood in 1809.',
    },
    {
      skill: SKILL,
      prompt: md`Sales of printed cookbooks have risen, even though free recipes are easy to find online. In surveys, most buyers say that they rarely cook from the books but enjoy looking at them and giving them as gifts. This suggests that people buy cookbooks ______

Which choice most logically completes the text?`,
      choices: [
        'because online recipes are unreliable.',
        'mainly because they want to learn to cook.',
        'less often than they did in the past.',
        'for reasons other than needing recipes.',
      ],
      answer: 'D',
      explanation: 'Buyers rarely cook from the books. Looking and giving are other reasons. Sales have risen, so choice C is false.',
      formerExplanation: 'Buyers rarely cook from the books. Looking and giving are other reasons. Sales have risen, so the last choice is false.',
    },
    {
      skill: SKILL,
      prompt: md`In one forest, trees on the north side of a hill are older than those on the south side. A large fire burned the south side 90 years ago but did not reach the north side. It is reasonable to conclude that most trees on the south side ______

Which choice most logically completes the text?`,
      choices: [
        'began to grow after the fire.',
        'are more than 90 years old.',
        'survived the fire without damage.',
        'grow more slowly than those on the north side.',
      ],
      answer: 'A',
      explanation: 'The fire explains why the trees on the south side are younger: they grew after it.',
    },
    {
      skill: SKILL,
      prompt: md`Some scholars believe that one person carved all twelve statues. But the tool marks on six of them slant to the left, while the marks on the other six slant to the right, which is typical of carvers who use different hands. The statues, then, ______

Which choice most logically completes the text?`,
      choices: [
        'were certainly made by twelve different carvers.',
        'may have been made by more than one carver.',
        'were probably carved at different times by the same person.',
        'must have been carved with very old tools.',
      ],
      answer: 'B',
      explanation: 'Marks in two directions suggest two carvers or more. "Certainly" and "twelve" go further than the evidence.',
    },
    {
      skill: SKILL,
      prompt: md`A city planted trees along half of its streets. The next summer, those streets were cooler than the streets without trees. But the city had chosen its widest, breeziest streets for planting. Before concluding that the trees cooled the streets, researchers should therefore ______

Which choice most logically completes the text?`,
      choices: [
        'ask the residents of those streets whether they like the new trees.',
        'plant more trees along the same streets.',
        'find out whether those streets were already cooler than the others.',
        'measure the temperature again in the winter.',
      ],
      answer: 'C',
      explanation: 'The chosen streets were different from the start. Only a comparison with earlier temperatures can show what the trees did.',
    },
    {
      skill: SKILL,
      prompt: md`The orchestra's recordings from the 1950s sound faster than those it makes today. However, engineers have found that the old machines played recordings back slightly too quickly. The difference in speed, then, ______

Which choice most logically completes the text?`,
      choices: [
        'proves that musicians played better in the 1950s.',
        'may be partly the result of the old equipment.',
        'shows that the orchestra dislikes its old recordings.',
        'cannot be heard by most people today.',
      ],
      answer: 'B',
      explanation: 'The machines made the recordings sound faster, so at least part of the difference may not come from the musicians.',
    },
    {
      skill: SKILL,
      prompt: md`Young sea turtles crawl toward the brightest part of the horizon, which on a dark beach is the sky over the sea. On beaches near hotels, many young turtles crawl inland instead. This is most likely because ______

Which choice most logically completes the text?`,
      choices: [
        'the turtles are looking for food that people leave near the hotels.',
        'the sand near the hotels is warmer at night.',
        'the turtles cannot see the sky from those beaches.',
        'the lights of the hotels are brighter than the sky over the sea.',
      ],
      answer: 'D',
      explanation: 'The turtles move toward the brightest area. Near hotels, that is inland, so the lights must be brighter.',
    },
  ],
};
