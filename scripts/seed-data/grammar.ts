import type { SeedModule } from './types.ts';

const BOUND = 'Boundaries';
const FORM = 'Form, Structure, and Sense';
const TRANS = 'Transitions';
const GRAMMAR_ASK = 'Which choice completes the text so that it follows the conventions of Standard English?';
const TRANSITION_ASK = 'Which choice completes the text with the most logical transition?';

export const grammarModule: SeedModule = {
  title: '8.5 Review: Grammar and transitions',
  formerTitle: 'Grammar and transitions',
  formerBodyHash: '74c13e03d51118ad9d8c16a0d9d573d3a8d7c626209f64a2cb19bc5c3b447bcc',
  body: `## What you will learn

This review mixes the skills from lessons 7.1 and 8.1 to 8.4. Grammar questions reward clear rules more than a good ear. The most useful habit is to look at the **choices** first, because they tell you which rule is being tested.

By the end of this review you will be able to:

- tell from the choices which rule a question is testing
- join, separate and punctuate sentences correctly
- match verbs, pronouns and descriptions
- choose a transition by its meaning

### What are the choices changing?

- **Punctuation changes:** boundaries. Look for complete sentences on both sides.
- **The verb changes:** find the subject, and then the time.
- **A pronoun or an apostrophe changes:** find the noun, and ask who owns what.
- **The whole ending changes** after an opening phrase: modifier. Ask who or what is being described.
- **Words like *however* and *therefore*:** transition. Name the relationship.

### 1. Boundaries

An **independent clause** can stand alone as a sentence. To join two of them, use one of these:

- A period or a semicolon: *The rain stopped; the game began.*
- A comma **with** a word such as *and*, *but* or *so*: *The rain stopped, so the game began.*

A comma alone is not enough. Other rules to know:

- A **colon** follows an independent clause and introduces a list or explanation.
- **Extra information** needs matching punctuation on both sides: two commas or two dashes.
- Never put a single punctuation mark between a subject and its verb.

### Worked example 1

*The lighthouse was built in ______ light could be seen from forty miles away.* The choices are *1870, its* / *1870; its* / *1870 its* / *1870: and its*.

1. Before the blank is a complete sentence. After it is another one.
2. A comma alone is a splice, and nothing at all is a run-on.
3. The semicolon works: *1870; its*.

### 2. Verbs and agreement

Find the real subject, then match the verb. In *the box of pens is heavy*, the subject is *box*. Every sentence also needs a main verb. Words such as *running* or *to run* cannot do that job alone.

### Worked example 2

*The list of names, along with two old photographs, ______ in the drawer.* (was / were)

1. Cross out *of names* and the part between the commas.
2. What is left is *The list ______ in the drawer.*
3. The subject is singular: *was*.

### 3. Pronouns, apostrophes and modifiers

- *Its* and *their* show ownership. *It's* means *it is*.
- *The dog's bowl* has one dog. *The dogs' bowl* has more than one.
- An opening phrase must describe the noun right after the comma.

### Worked example 3

*Painted in only three days, ______* Which ending is right: *the artist sold the mural at once* or *the mural sold at once*?

Ask what was painted in three days. It was the mural and not the artist. So: *the mural sold at once.*

### 4. Transitions

Cover the choices first. Decide how the two sentences are related, then pick the word that matches:

- **Result:** therefore, as a result
- **Contrast:** however, even so, by contrast
- **Example:** for example, for instance
- **Addition:** in addition, moreover
- **Next step:** next, then, finally

### Worked example 4

*The medicine worked well in the laboratory. ______ it had no effect on patients.*

It worked in one place and failed in another. The ideas pull against each other, so you need a contrast: *However*.

### A harder example: two rules at once

*The engineers' first plan, which used steel cables, ______ too expensive; therefore, they chose rope.* (was / were / being)

1. Remove the description: *The engineers' first plan ______ too expensive*.
2. The subject is *plan*, not *engineers*, so the verb is singular.
3. *Being* can't be a main verb. So: *was*.

### Common traps

- **Trusting your ear.** Many wrong choices sound natural in speech.
- **Adding commas where you would pause.**
- **Matching the verb to the nearest noun.**
- **Choosing a transition because it sounds formal.**

### Try it yourself

1. Correct or incorrect? *The store was closed, however, the lights were on.*
2. *Each of the windows (has / have) a blue frame.*
3. *The cat licked (its / it's) paw.*

**Answers**

1. Incorrect. *However* can't join two sentences with commas. Use *closed; however,*.
2. *Has*. *Each* is singular.
3. *Its*. The paw belongs to the cat.

If one of these surprised you, go back to its lesson before you take the quiz.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: BOUND,
      prompt: `The biologist spent three winters recording whale calls off the coast of ______ recordings later helped shipping companies choose quieter routes.\n\n${GRAMMAR_ASK}`,
      choices: ['Alaska, her', 'Alaska; her', 'Alaska her', 'Alaska, and, her'],
      answer: 'B',
      explanation: 'Both sides are independent clauses, so a semicolon can join them. A comma alone creates a comma splice.',
    },
    {
      skill: BOUND,
      prompt: `Mei Tanaka, an architect based in ______ designed the curved roof of the new library.\n\n${GRAMMAR_ASK}`,
      choices: ['Oslo,', 'Oslo', 'Oslo;', 'Oslo—'],
      answer: 'A',
      explanation: 'The phrase "an architect based in Oslo" is extra information. It opens with a comma, so it must close with a comma.',
    },
    {
      skill: BOUND,
      prompt: `For the final climb, the expedition carried only three ______ a compass, a hand lens, and a notebook.\n\n${GRAMMAR_ASK}`,
      choices: ['tools;', 'tools', 'tools, they were', 'tools:'],
      answer: 'D',
      explanation: 'The words before the blank form an independent clause, and a list follows. A colon introduces the list.',
    },
    {
      skill: BOUND,
      prompt: `The oldest of the four bridges that cross the ______ rebuilt after the flood of 1936.\n\n${GRAMMAR_ASK}`,
      choices: ['river, was', 'river: was', 'river was', 'river; was'],
      answer: 'C',
      explanation: 'The subject is "The oldest of the four bridges that cross the river" and the verb is "was". No punctuation belongs between them.',
    },
    {
      skill: BOUND,
      prompt: `Although the comet is visible from Earth only once every 76 ______ have mapped its path in great detail.\n\n${GRAMMAR_ASK}`,
      choices: ['years; astronomers', 'years, astronomers', 'years astronomers', 'years. Astronomers'],
      answer: 'B',
      explanation: 'The part that starts with "Although" cannot stand alone. A comma joins it to the main clause that follows.',
    },
    {
      skill: BOUND,
      prompt: `The desert tortoise—an animal that can survive for a year without ______ water in its bladder.\n\n${GRAMMAR_ASK}`,
      choices: ['drinking—stores', 'drinking, stores', 'drinking stores', 'drinking; stores'],
      answer: 'A',
      explanation: 'The extra information opens with a dash, so it must close with a dash.',
    },
    {
      skill: BOUND,
      prompt: `The first prototype overheated within ______ second ran for six hours without trouble.\n\n${GRAMMAR_ASK}`,
      choices: ['minutes, however, the', 'minutes however, the', 'minutes however the', 'minutes; however, the'],
      answer: 'D',
      explanation: '"However" cannot join two independent clauses by itself. A semicolon separates the clauses, and a comma follows "however".',
    },
    {
      skill: BOUND,
      prompt: `The orchestra's spring tour stopped in Lyon, France; Turin, ______ and Basel, Switzerland.\n\n${GRAMMAR_ASK}`,
      choices: ['Italy,', 'Italy', 'Italy;', 'Italy:'],
      answer: 'C',
      explanation: 'The items in this list contain commas, so semicolons separate the items. The same mark must be used throughout the list.',
    },
    {
      skill: FORM,
      prompt: `The collection of letters, written over a period of forty years, ______ how the friendship between the two scientists changed.\n\n${GRAMMAR_ASK}`,
      choices: ['reveal', 'reveals', 'are revealing', 'have revealed'],
      answer: 'B',
      explanation: 'The subject is "collection", which is singular. "Letters" is only part of the phrase that describes it.',
    },
    {
      skill: FORM,
      prompt: `Each of the island's research stations sends ______ measurements to a central server every hour.\n\n${GRAMMAR_ASK}`,
      choices: ["it's", "they're", 'their', 'its'],
      answer: 'D',
      explanation: 'The word "Each" is singular, so the pronoun is "its". "It\'s" means "it is".',
    },
    {
      skill: FORM,
      prompt: `In 1912, after a decade of planning, the engineer finally ______ the design she had been refining since college.\n\n${GRAMMAR_ASK}`,
      choices: ['submitted', 'submits', 'will submit', 'has submitted'],
      answer: 'A',
      explanation: 'The action happened at a finished time, 1912, so the simple past tense is correct.',
    },
    {
      skill: FORM,
      prompt: `Hoping to reduce the noise in the reading room, ______\n\n${GRAMMAR_ASK}`,
      choices: [
        'cork panels were installed by the librarians.',
        'the installation of cork panels was completed by the librarians.',
        'the librarians installed cork panels.',
        'there were cork panels that the librarians installed.',
      ],
      answer: 'C',
      explanation: 'The opening phrase describes whoever was hoping. Only the librarians can hope, so "the librarians" must come right after the comma.',
    },
    {
      skill: FORM,
      prompt: `The storm damaged two towers on the east side of campus, and both ______ roofs had to be replaced.\n\n${GRAMMAR_ASK}`,
      choices: ["tower's", "towers'", 'towers', "towers's"],
      answer: 'B',
      explanation: 'The roofs belong to two towers. A plural noun that ends in s shows ownership with an apostrophe after the s.',
    },
    {
      skill: FORM,
      prompt: `The coral reef, home to more than 400 species of fish, ______ the shoreline from waves that would otherwise wear it away.\n\n${GRAMMAR_ASK}`,
      choices: ['protecting', 'to protect', 'having protected', 'protects'],
      answer: 'D',
      explanation: 'The sentence needs a main verb for "The coral reef". Only "protects" can be a main verb by itself.',
    },
    {
      skill: TRANS,
      prompt: `Early maps of the region were drawn from sailors' memories instead of measurements. ______ many of them show islands where there is only open water.\n\n${TRANSITION_ASK}`,
      choices: ['Nevertheless,', 'Similarly,', 'As a result,', 'Meanwhile,'],
      answer: 'C',
      explanation: 'The mistakes on the maps were caused by relying on memory, so a transition that shows a result fits.',
    },
    {
      skill: TRANS,
      prompt: `Most cacti store water in their thick stems. The living stone plant, ______ stores water in a pair of swollen leaves.\n\n${TRANSITION_ASK}`,
      choices: ['by contrast,', 'therefore,', 'for instance,', 'in other words,'],
      answer: 'A',
      explanation: 'The second plant stores water in a different place from the first, so a contrast transition fits.',
    },
    {
      skill: TRANS,
      prompt: `Some birds use simple tools to find food. ______ the woodpecker finch holds a cactus spine in its beak to pull insects out of bark.\n\n${TRANSITION_ASK}`,
      choices: ['However,', 'For example,', 'Consequently,', 'Instead,'],
      answer: 'B',
      explanation: 'The finch is one of the birds that use tools, so the second sentence is an example of the first.',
    },
    {
      skill: TRANS,
      prompt: `To make paper by hand, workers first soak plant fibers in water until the fibers soften. ______ they beat the softened fibers into a smooth pulp.\n\n${TRANSITION_ASK}`,
      choices: ['Nonetheless,', 'In other words,', 'On the contrary,', 'Next,'],
      answer: 'D',
      explanation: 'The word "first" signals a series of steps, and the second sentence gives the following step.',
    },
    {
      skill: TRANS,
      prompt: `The novel sold poorly when it was published and soon went out of print. ______ it is now taught in schools around the world.\n\n${TRANSITION_ASK}`,
      choices: ['Even so,', 'Likewise,', 'For instance,', 'As a result,'],
      answer: 'A',
      explanation: 'The success of the novel today is surprising after its poor start, so a contrast transition fits.',
    },
    {
      skill: TRANS,
      prompt: `The new window glass lets in visible light but reflects most of the sun's heat. ______ rooms stay bright without warming up quickly in summer.\n\n${TRANSITION_ASK}`,
      choices: ['However,', 'By comparison,', 'Therefore,', 'Previously,'],
      answer: 'C',
      explanation: 'Bright, cool rooms are the result of how the glass works, so a transition that shows a result fits.',
    },
  ],
};
