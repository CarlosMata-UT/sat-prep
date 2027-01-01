import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Form, Structure, and Sense';

export const lesson8_4: SeedModule = {
  title: '8.4 Pronouns, possessives and modifiers',
  body: md`## What you will learn

This lesson covers three small topics that come back again and again: words such as *it* and *their*, the apostrophe, and descriptions that are in the wrong place. Each has a quick test.

By the end of this lesson you will be able to:

- match a pronoun with the noun it stands for
- use apostrophes in singular and plural possessives
- place a modifier next to the thing it describes
- keep lists and comparisons parallel

### Pronouns

A pronoun stands for a noun. Find that noun, and match it.

- Singular: *it, its, this, he, she*
- Plural: *they, them, their, these*

### Worked example 1

*Companies that train ______ workers well keep them longer.* (its / their / it's / they're)

1. Whose workers? *Companies*.
2. *Companies* is plural, so: *their*.

Watch out for words in between. In *The team of engineers finished **its** report*, the noun is *team*, which is singular.

### Apostrophes

Ask two questions. Does something **belong** to the noun? If yes, is the noun one or more than one?

- **No belonging:** no apostrophe. *Three **dogs** ran past.*
- **One owner:** add *'s*. *the **dog's** tail*
- **More than one owner, ending in *s*:** add only the apostrophe. *the **dogs'** tails*
- **Plural without *s*:** add *'s*. *the **children's** books*

### Pronouns never use an apostrophe to show belonging

- *its* = belonging to it. *it's* = it is.
- *their* = belonging to them. *they're* = they are. *there* = a place.
- *whose* = belonging to whom. *who's* = who is.
- *your* = belonging to you. *you're* = you are.

**The test:** say the long form. *The cat washed **it is** paws* makes no sense, so it must be *its*.

### Worked example 2: two nouns

*The ______ were painted by local artists.* (two schools' walls / two school's walls / two schools walls / two schools walls')

1. The walls belong to the schools, so *schools* needs an apostrophe.
2. There are two schools, so it goes after the *s*: *schools'*.
3. Nothing belongs to *walls*. It is a simple plural.
4. Answer: *two schools' walls*.

### Modifiers

A description must stand **next to** the thing it describes.

*Running for the bus, **my hat** fell off.* Who was running? As it stands, the hat. This is a **dangling modifier**. Fix: *Running for the bus, **I** lost my hat.*

### Step by step: opening descriptions

1. Read the words before the first comma.
2. Ask **who or what** they describe.
3. That noun must come **directly after** the comma.

### Worked example 3

*Built in 1720 and restored in 1998, ______*

- *visitors admire the house every summer.* Were the visitors built in 1720? No.
- *the house's garden attracts visitors.* Was the garden built? No. *House's* only describes *garden*.
- *the house attracts visitors every summer.* Yes. The house was built and restored.

The second choice is the trap to remember. The **owner** is not the subject.

### Parallel form

Items in a list, or two sides of a comparison, must have the same form.

- Wrong: *She likes swimming, hiking and **to read**.*
- Right: *She likes swimming, hiking and **reading**.*

Compare things of the same kind:

- Wrong: *The streets of Rome are older than **New York**.* This compares streets with a city.
- Right: *The streets of Rome are older than **those of** New York.*

### Worked example 4: a harder question

*Like many painters of her time, ______* (Roth's studio was small. / Roth worked in a small studio. / the studio of Roth was small. / it was in a small studio that Roth worked.)

*Like many painters* must be followed by a painter. Only *Roth worked in a small studio* puts the person directly after the comma.

### Common traps

- ***Its'*** is never correct.
- **Adding an apostrophe to a simple plural.** *Apple's for sale* is wrong.
- **Accepting a possessive after an opening description.**
- **Comparing a person with a thing.**

### Try it yourself

1. *The birds returned to (its / their) nests.*
2. *The (childrens' / children's) room is upstairs.*
3. Fix: *Covered in snow, we couldn't see the car.*

**Answers**

1. *Their*. *Birds* is plural.
2. *Children's*. *Children* is already plural and doesn't end in *s*.
3. For example: *Covered in snow, the car was impossible to see.* The car was covered, not us.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT grammar practice', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The company moved ______ main office to a smaller city to reduce costs.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'their',
        "it's",
        "they're",
        'its',
      ],
      answer: 'D',
      explanation: "\"The company\" is singular, and the office belongs to it. \"It's\" means \"it is\".",
    },
    {
      skill: SKILL,
      prompt: md`Many plants close ______ leaves at night.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'its',
        'their',
        'there',
        "they're",
      ],
      answer: 'B',
      explanation: '"Plants" is plural, and the leaves belong to them.',
    },
    {
      skill: SKILL,
      prompt: md`The ______ were covered with notes in three colors of ink.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'notebooks pages',
        "notebook's pages",
        "notebook's page's",
        "notebooks pages'",
      ],
      answer: 'B',
      explanation: "The pages belong to one notebook, so \"notebook\" takes 's. \"Pages\" is a simple plural.",
    },
    {
      skill: SKILL,
      prompt: md`The three ______ agreed on almost every detail.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "witness's stories",
        'witnesses stories',
        "witnesses' stories",
        "witnesses' story's",
      ],
      answer: 'C',
      explanation: 'The stories belong to three witnesses. The plural "witnesses" ends in s, so only an apostrophe is added.',
    },
    {
      skill: SKILL,
      prompt: md`Trained as a dancer, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Rivera brings a sense of movement to her sculptures.',
        "Rivera's sculptures have a sense of movement.",
        "a sense of movement can be seen in Rivera's sculptures.",
        "there is a sense of movement in Rivera's sculptures.",
      ],
      answer: 'A',
      explanation: 'The person who was trained as a dancer must come directly after the comma. That is Rivera, not her sculptures.',
    },
    {
      skill: SKILL,
      prompt: md`The mayor promised to lower taxes, repair roads, and ______ two new schools.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'building',
        'to have built',
        'she would build',
        'build',
      ],
      answer: 'D',
      explanation: 'The list needs matching forms: "lower", "repair", "build".',
    },
    {
      skill: SKILL,
      prompt: md`The winters in Minsk are colder than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'those in Lisbon.',
        'Lisbon.',
        'that in Lisbon.',
        'in the winter of Lisbon.',
      ],
      answer: 'A',
      explanation: 'Winters must be compared with winters. "Those" stands for "the winters" and is plural.',
    },
    {
      skill: SKILL,
      prompt: md`The scientist ______ work led to the discovery did not live to see it used.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "who's",
        'whose',
        'whom',
        'which',
      ],
      answer: 'B',
      explanation: "The work belongs to the scientist, so \"whose\" is right. \"Who's\" means \"who is\".",
    },
    {
      skill: SKILL,
      prompt: md`Found in a box under the stairs, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Mrs. Cole had not read the letters for eighty years.',
        'eighty years had passed since anyone read the letters.',
        'the letters had not been read for eighty years.',
        'no one had read the letters for eighty years.',
      ],
      answer: 'C',
      explanation: 'The letters were found in the box, so they must come directly after the comma.',
    },
    {
      skill: SKILL,
      prompt: md`The bird is known for ______ ability to copy the sounds of machines.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'its',
        "it's",
        'their',
        "its'",
      ],
      answer: 'A',
      explanation: "The ability belongs to \"the bird\", which is singular. \"Its'\" is never correct.",
    },
    {
      skill: SKILL,
      prompt: md`The gallery displays ______ drawings beside works by famous artists.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "childrens'",
        'childrens',
        'children',
        "children's",
      ],
      answer: 'D',
      explanation: "\"Children\" is a plural that doesn't end in s, so add 's.",
    },
    {
      skill: SKILL,
      prompt: md`To reach the summit before noon, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'the camp must be left by climbers by three in the morning.',
        'leaving the camp by three in the morning is necessary.',
        'it is three in the morning when the camp must be left.',
        'climbers must leave the camp by three in the morning.',
      ],
      answer: 'D',
      explanation: 'The people who want to reach the summit are the climbers, so "climbers" must follow the comma.',
    },
    {
      skill: SKILL,
      prompt: md`The tools on this table are older than ______ on the shelf.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'that',
        'the ones',
        'this',
        'it',
      ],
      answer: 'B',
      explanation: 'The pronoun stands for "the tools", which is plural. The other choices are singular.',
    },
    {
      skill: SKILL,
      prompt: md`The new engine is lighter, quieter, and ______ than the old one.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'it is more reliable',
        'with more reliability',
        'more reliable',
        'having more reliability',
      ],
      answer: 'C',
      explanation: 'The list needs matching describing words: "lighter", "quieter", "more reliable".',
    },
    {
      skill: SKILL,
      prompt: md`Unlike the novels of her brother, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "Ada's novels take place in the future.",
        'Ada writes novels that take place in the future.',
        "the future is where Ada's novels take place.",
        'Ada sets her novels in the future.',
      ],
      answer: 'A',
      explanation: "Novels must be compared with novels, so \"Ada's novels\" must come after the comma.",
    },
    {
      skill: SKILL,
      prompt: md`Although the two reports were written by the same author, ______ reach different conclusions.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'it',
        'this',
        'they',
        'one',
      ],
      answer: 'C',
      explanation: 'The pronoun stands for "the two reports", which is plural, and the verb "reach" is plural too.',
    },
    {
      skill: SKILL,
      prompt: md`The ______ depends on the temperature of the water.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'turtles behavior',
        "turtle's behavior's",
        "turtles behaviors'",
        "turtles' behavior",
      ],
      answer: 'D',
      explanation: 'The behavior belongs to the turtles, so an apostrophe is needed after the plural. "Behavior" owns nothing here.',
    },
    {
      skill: SKILL,
      prompt: md`Worried that the dam would fail, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'the water level was lowered by engineers during the night.',
        'engineers worked through the night to lower the water level.',
        'the night was spent lowering the level of the water.',
        'lowering the water level took engineers the whole night.',
      ],
      answer: 'B',
      explanation: 'The engineers were worried, not the water, the night or the lowering. They must come directly after the comma.',
    },
    {
      skill: SKILL,
      prompt: md`The committee published the results of ______ investigation in May.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'its',
        "their's",
        "it's",
        'there',
      ],
      answer: 'A',
      explanation: '"The committee" is treated as singular here, and the investigation belongs to it.',
    },
    {
      skill: SKILL,
      prompt: md`The prices at the market are lower than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'the supermarket.',
        'that of the supermarket.',
        'those at the supermarket.',
        "at the supermarket's.",
      ],
      answer: 'C',
      explanation: 'Prices must be compared with prices. "Those" stands for "the prices".',
    },
  ],
};
