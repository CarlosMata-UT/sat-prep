import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Transitions';

export const lesson7_1: SeedModule = {
  title: '7.1 Transitions',
  body: md`## What you will learn

A transition is a word or phrase that shows how two ideas connect: *however*, *for example*, *as a result*. These questions come up on every test. You don't need a feeling for which word "sounds good". You need to name the **relationship**, and then the word follows.

By the end of this lesson you will be able to:

- name the relationship between two sentences
- know which transitions belong to each relationship
- choose between close options

### The idea

Read these two sentences:

*The bridge was closed for repairs. ______ we took the ferry.*

Closing the bridge **caused** the change of plan, so *As a result* or *Therefore* fits. Change the second sentence to "______ some people tried to cross it", and now the ideas **pull against** each other, so *Nevertheless* fits. The first sentence is the same. The relationship decides.

### The main families

- **Add a similar point:** also, in addition, furthermore, moreover, similarly, likewise
- **Contrast:** however, by contrast, on the other hand, nevertheless, still, instead
- **Cause and result:** therefore, thus, as a result, consequently, accordingly
- **Example:** for example, for instance
- **Say it more exactly or strongly:** in fact, indeed, specifically, in other words
- **Time and order:** first, next, then, later, meanwhile, finally, previously
- **Sum up:** in short, overall, ultimately

### Step by step

1. **Cover the choices.** Read the sentence **before** the blank and the sentence **with** the blank.
2. Put each one into a few plain words.
3. Ask: does the second **add**, **oppose**, **result from**, **illustrate** or **follow in time**?
4. Say your own simple word: *and*, *but*, *so*, *for example*, *then*.
5. Choose the option from that family. Cross out any two that mean the same thing, because they can't both be right.

### Worked example 1: result

*The winter was unusually warm. ______ the apple trees bloomed three weeks early.*

1. Warm winter. Early blooms.
2. The first caused the second. My word: *so*.
3. *As a result,* fits. *For example* fails, because early blooming isn't an example of a warm winter.

### Worked example 2: contrast

*Most frogs lay their eggs in water. ______ this species carries its eggs on its back.*

My word is *but*. *By contrast,* fits, because two different things are compared.

### Close options in the contrast family

- **By contrast:** two different things are compared. *Most frogs… By contrast, this species…*
- **Nevertheless / Still:** something is true **in spite of** what came before. *It was raining. Nevertheless, they played.*
- **Instead:** one thing **replaces** another that didn't happen. *She didn't call. Instead, she wrote.*
- **However:** works for most contrasts.

### Worked example 3: instead

*The team did not rebuild the old engine. ______ it designed a new one.*

The first sentence says what did **not** happen, and the second says what took its place. That is *Instead*.

### Close options in the "more" family

- **For example:** the second sentence is **one case** of a general idea.
- **In fact:** the second sentence makes the same point **more strongly**.
- **Specifically:** the second sentence gives the **exact details**.
- **In other words:** the second sentence **repeats** the idea more simply.

### Worked example 4: a harder question

*The island's birds have no fear of people. ______ one landed on a visitor's hat and stayed there for an hour.*

1. General idea: no fear. Then one particular bird.
2. This is one case, so *For example* or *For instance* fits.
3. Compare: "The island's birds have no fear of people. ______ they often walk up to visitors." This isn't one case. It makes the point stronger, so *In fact* fits better.

### Worked example 5: looking further back

*Critics praised the play's music and its costumes. They also admired the set. ______ few of them had anything good to say about the story.*

Here the blank contrasts with **both** sentences before it. When the nearest sentence isn't enough, read the whole paragraph. The relationship is contrast, so *However* fits.

### Common traps

- **Choosing by sound.** *Moreover* sounds serious, but it means "and also".
- **Reading only the sentence with the blank.**
- **Mixing up cause and time.** *Later* says only that something came after.
- **Choosing *therefore* when nothing was caused.**

### Try it yourself

Name the relationship and give a transition.

1. *The soup needs six hours. ______ most cooks start it in the morning.*
2. *Some spiders don't build webs. ______ the wolf spider hunts on the ground.*
3. *The critic disliked the first film. ______ she praised the second.*

**Answers**

1. Result: *For this reason* or *Therefore*.
2. Example: *For example* or *For instance*.
3. Contrast: *By contrast* or *However*.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Expression of ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-expression-of-ideas-and-standard-english-conventions' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The town's only bakery closed in March. ______ residents now drive twenty minutes to buy fresh bread.

Which choice completes the text with the most logical transition?`,
      choices: [
        'As a result,',
        'For example,',
        'Similarly,',
        'Nevertheless,',
      ],
      answer: 'A',
      explanation: 'The closing caused the long drive, so a result transition fits.',
    },
    {
      skill: SKILL,
      prompt: md`Most owls hunt at night. ______ the burrowing owl is often active during the day.

Which choice completes the text with the most logical transition?`,
      choices: [
        'By contrast,',
        'Therefore,',
        'In addition,',
        'In other words,',
      ],
      answer: 'A',
      explanation: 'The second sentence describes an owl that behaves differently from most owls.',
    },
    {
      skill: SKILL,
      prompt: md`Many desert plants have ways of saving water. ______ the barrel cactus stores it in its thick stem.

Which choice completes the text with the most logical transition?`,
      choices: [
        'However,',
        'For example,',
        'As a result,',
        'Meanwhile,',
      ],
      answer: 'B',
      explanation: 'The barrel cactus is one case of the general statement.',
    },
    {
      skill: SKILL,
      prompt: md`The committee did not choose a winner. ______ it divided the prize among the three finalists.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Similarly,',
        'For instance,',
        'Instead,',
        'Furthermore,',
      ],
      answer: 'C',
      explanation: "The first sentence says what didn't happen. The second says what was done in its place.",
    },
    {
      skill: SKILL,
      prompt: md`The first test of the engine failed within seconds. ______ the team learned more from that failure than from any later success.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Therefore,',
        'Still,',
        'Likewise,',
        'For example,',
      ],
      answer: 'B',
      explanation: 'A failure would seem to be a bad thing, but the team gained from it. "Still" shows something true in spite of what came before.',
    },
    {
      skill: SKILL,
      prompt: md`The library offers free language classes on weekday evenings. ______ it lends headphones and recordings for practice at home.

Which choice completes the text with the most logical transition?`,
      choices: [
        'By contrast,',
        'Consequently,',
        'In addition,',
        'In conclusion,',
      ],
      answer: 'C',
      explanation: 'The second sentence adds another service of the same kind.',
    },
    {
      skill: SKILL,
      prompt: md`To make the glaze, the potter first grinds the ash into a fine powder. ______ she mixes the powder with water and clay.

Which choice completes the text with the most logical transition?`,
      choices: [
        'However,',
        'For instance,',
        'In fact,',
        'Next,',
      ],
      answer: 'D',
      explanation: 'The word "first" shows steps in order. This is the second step.',
    },
    {
      skill: SKILL,
      prompt: md`The comet will not be visible again for another 76 years. ______ thousands of people stayed awake to see it on its last clear night.

Which choice completes the text with the most logical transition?`,
      choices: [
        'By comparison,',
        'In other words,',
        'On the other hand,',
        'For this reason,',
      ],
      answer: 'D',
      explanation: 'People stayed awake **because** the chance was so rare.',
    },
    {
      skill: SKILL,
      prompt: md`The river looks calm from the shore. ______ strong currents run just below the surface.

Which choice completes the text with the most logical transition?`,
      choices: [
        'As a result,',
        'In reality,',
        'For example,',
        'Similarly,',
      ],
      answer: 'B',
      explanation: 'The second sentence corrects the appearance described in the first.',
    },
    {
      skill: SKILL,
      prompt: md`The new material is light. It is also extremely strong. ______ a strip as thin as a hair can hold the weight of a car.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Nevertheless,',
        'Instead,',
        'In fact,',
        'Previously,',
      ],
      answer: 'C',
      explanation: 'The second part makes the point about strength more strongly with a striking detail.',
    },
    {
      skill: SKILL,
      prompt: md`Architect Lena Roth spent a year studying how wind moves through the valley. ______ she began to draw the first plans for the tower.

Which choice completes the text with the most logical transition?`,
      choices: [
        'For instance,',
        'By contrast,',
        'In other words,',
        'Only then',
      ],
      answer: 'D',
      explanation: 'The sentences are in time order: a year of study came before the drawing.',
    },
    {
      skill: SKILL,
      prompt: md`Bats are often thought to be blind. ______ all bats can see, and some see very well.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Accordingly,',
        'In addition,',
        'For instance,',
        'On the contrary,',
      ],
      answer: 'D',
      explanation: 'The second sentence states the opposite of the common belief.',
    },
    {
      skill: SKILL,
      prompt: md`In the north of the country, houses have steep roofs so that snow slides off. ______ houses in the rainy west have steep roofs that quickly carry water away.

Which choice completes the text with the most logical transition?`,
      choices: [
        'However,',
        'Similarly,',
        'Consequently,',
        'Instead,',
      ],
      answer: 'B',
      explanation: 'Both regions use steep roofs to deal with the weather, so the relationship is likeness.',
    },
    {
      skill: SKILL,
      prompt: md`The documentary took nine years to make. Its director ran out of money twice, and a flood destroyed part of the film. ______ she never considered giving up.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Even so,',
        'Thus,',
        'Specifically,',
        'Likewise,',
      ],
      answer: 'A',
      explanation: 'She went on in spite of the problems. "Even so" means "in spite of that".',
    },
    {
      skill: SKILL,
      prompt: md`The researchers wanted to know how the medicine affected sleep. ______ they measured how long it took each person to fall asleep and how often each one woke up.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Nevertheless,',
        'By contrast,',
        'Specifically,',
        'In conclusion,',
      ],
      answer: 'C',
      explanation: 'The second sentence gives the exact details of what they measured.',
    },
    {
      skill: SKILL,
      prompt: md`The first printed version of the play appeared in 1610. ______ actors had been performing it from handwritten copies for at least eight years.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Before that,',
        'As a result,',
        'For example,',
        'Similarly,',
      ],
      answer: 'A',
      explanation: 'The performances came earlier than the printed version, so a transition that looks back in time fits.',
    },
    {
      skill: SKILL,
      prompt: md`Studies of the two vaccines gave very similar results. Both prevented the disease in about 90 percent of people, and both caused few side effects. ______ one of them costs half as much as the other.

Which choice completes the text with the most logical transition?`,
      choices: [
        'However,',
        'Therefore,',
        'In other words,',
        'For instance,',
      ],
      answer: 'A',
      explanation: 'After two likenesses, the last sentence gives a difference.',
    },
    {
      skill: SKILL,
      prompt: md`The soil on the slope is thin, rainfall is rare, and the wind never stops. ______ it is a hard place for anything to grow.

Which choice completes the text with the most logical transition?`,
      choices: [
        'For example,',
        'In short,',
        'Meanwhile,',
        'On the other hand,',
      ],
      answer: 'B',
      explanation: 'The last sentence sums up the three conditions.',
    },
    {
      skill: SKILL,
      prompt: md`Some of the letters are dated. Others mention events, such as a flood or an election, that can be found in newspapers. ______ historians have been able to put nearly all of them in order.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Nevertheless,',
        'By contrast,',
        'Consequently,',
        'For instance,',
      ],
      answer: 'C',
      explanation: 'The dates and events are what make it possible to order the letters, so this is a result.',
    },
    {
      skill: SKILL,
      prompt: md`Critics in the capital ignored the exhibition. ______ in the small town where it opened, people stood in line for hours to see it.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Therefore,',
        'For example,',
        'In other words,',
        'Meanwhile,',
      ],
      answer: 'D',
      explanation: "Two different things were happening at the same time in two places. The lines of people weren't caused by the critics.",
    },
  ],
};
