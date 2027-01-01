import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Boundaries';

export const lesson8_2: SeedModule = {
  title: '8.2 Commas, dashes and colons',
  body: md`## What you will learn

Inside a sentence, punctuation marks act like signs on a road. They show which words are essential and which are extra, and when something is about to be explained. A few rules cover almost every question on the SAT.

By the end of this lesson you will be able to:

- set off extra information with a matching pair of marks
- use a colon and a dash correctly
- punctuate lists and names with titles
- know when to use **no** punctuation at all

### Extra information comes in pairs

Some words could be removed without harming the sentence. They need a mark **before** and a mark **after**, and the two must **match**:

- two commas: *The bridge, built in 1888, is closed.*
- two dashes: *The bridge—built in 1888—is closed.*
- two parentheses: *The bridge (built in 1888) is closed.*

You can't start with a dash and end with a comma.

### The removal test

Take the words out. If the sentence still works **and still means the same thing**, they are extra and need the pair.

- *My oldest sister, **who lives in Texas**, is a nurse.* I have only one oldest sister, so this is extra.
- *Students **who live in Texas** pay less.* Without these words, the meaning changes to **all** students. So this is essential, and there are **no** commas.

### Worked example 1: find the other mark

*The okapi—a shy animal that lives in dense ______ not photographed in the wild until 2008.* The choices are *forests, was* / *forests—was* / *forests was* / *forests; was*.

1. There is a dash after *okapi*. It opens the extra part.
2. The extra part ends at *forests*. Test: *The okapi was not photographed…* works.
3. The closing mark must match: *forests—was*.

### The colon

A colon says "here it is". It introduces a list, an explanation or an example.

**The one rule:** the words **before** a colon must be a complete sentence. What comes after can be anything.

- Right: *She packed three things: a map, a lamp and a rope.*
- Wrong: *She packed: a map, a lamp and a rope.* "She packed" isn't complete here, because we need to know what.
- Wrong: *She packed things such as: a map and a lamp.*

### The single dash

A single dash can do the same job as a colon, and it often adds drama: *There was only one way out—the window.* If a colon and a dash appear in two choices with nothing else changed, neither is likely to be the answer.

### Lists

- Use commas between items: *red, blue, and green*.
- If the items already contain commas, use **semicolons** between them: *Lima, Peru; Cairo, Egypt; and Oslo, Norway*.

### Names and titles

- A title directly before a name takes **no** commas: *Biologist Ana Ruiz found the shell.*
- A full description with *a*, *an* or *the* is usually extra: *Ana Ruiz, **a biologist from Chile**, found the shell.*

### Worked example 2: title before a name

*In 2014, ______ discovered a new species of frog.* The choices are *biologist, Ana Ruiz,* / *biologist Ana Ruiz* / *biologist Ana Ruiz,* / *biologist, Ana Ruiz*.

*Biologist* works as a title here, and the name is essential. Without it, we have "In 2014, biologist discovered", which isn't correct English. So use no commas: *biologist Ana Ruiz*.

### When to use nothing

More mistakes come from **extra** commas than from missing ones. Never put a single comma:

- between a subject and its verb: *The tall man in the gray coat, left.* Wrong.
- between a verb and its object: *She said, that it was late.* Wrong.
- before *that* or before a preposition with no reason.

### Step by step

1. Look for a mark **earlier** in the sentence that needs a partner.
2. Try the removal test on any description.
3. If there is a colon, check that a complete sentence comes before it.
4. If nothing requires a mark, choose the option **without** one.

### Worked example 3: a harder question

*The festival celebrates the three foods that made the town ______ oysters, oranges, and salt.* The choices are *famous* / *famous,* / *famous:* / *famous;*.

1. Before the blank: "The festival celebrates the three foods that made the town famous". Complete.
2. After it: a list that names the three foods.
3. That is the colon's job: *famous:*. A semicolon fails, because the list isn't a complete sentence.

### Common traps

- **Different marks** at the two ends of an extra part.
- **A colon after *such as*, *including* or a verb.**
- **One lonely comma** between a subject and its verb.
- **Commas around essential words.** *The poet, Ines Roy, won* and *Poet Ines Roy won* are both correct. *Poet, Ines Roy, won* is not.

### Try it yourself

Add marks if they are needed.

1. *The blue whale the largest animal on Earth eats tiny shrimp.*
2. *People who exercise often sleep better than those who do not.*
3. *He wanted only one thing a quiet room.*

**Answers**

1. *The blue whale, the largest animal on Earth, eats tiny shrimp.* Two dashes also work.
2. Nothing. *Who exercise often* is essential.
3. *He wanted only one thing: a quiet room.* A dash also works.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT grammar practice', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The axolotl, a salamander that can regrow its ______ found in only one lake in Mexico.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'legs is',
        'legs—is',
        'legs, is',
        'legs; is',
      ],
      answer: 'C',
      explanation: 'The description opens with a comma after "axolotl", so it must close with a comma.',
    },
    {
      skill: SKILL,
      prompt: md`The expedition carried only what it could not do ______ water, maps, and warm clothing.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'without',
        'without;',
        'without, and',
        'without:',
      ],
      answer: 'D',
      explanation: 'A complete sentence comes before the blank and a list follows, so a colon is right.',
    },
    {
      skill: SKILL,
      prompt: md`The concert hall—designed by a student who had never built anything ______ now considered one of the finest in the country.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'before—is',
        'before, is',
        'before is',
        'before; is',
      ],
      answer: 'A',
      explanation: 'The extra part opens with a dash, so it must close with a dash.',
    },
    {
      skill: SKILL,
      prompt: md`In 1987, ______ published the first complete dictionary of the language.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'linguist, Mara Petrov,',
        'linguist Mara Petrov,',
        'linguist, Mara Petrov',
        'linguist Mara Petrov',
      ],
      answer: 'D',
      explanation: '"Linguist" is a title directly before the name, so no commas are used.',
    },
    {
      skill: SKILL,
      prompt: md`The tour stops in three ______ Norway; Lima, Peru; and Cairo, Egypt.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'cities; Oslo,',
        'cities: Oslo,',
        'cities, Oslo',
        'cities: Oslo;',
      ],
      answer: 'B',
      explanation: 'A complete sentence comes before the list, so use a colon. Inside each item, a comma separates the city from the country.',
    },
    {
      skill: SKILL,
      prompt: md`The paint that covers the walls of the oldest ______ made from crushed shells.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'rooms, was',
        'rooms was',
        'rooms: was',
        'rooms—was',
      ],
      answer: 'B',
      explanation: '"The paint … was made" is the subject and its verb. Nothing extra stands between them, so no punctuation is needed.',
    },
    {
      skill: SKILL,
      prompt: md`Astronomer Vera Santos has one rule for her ______ check every measurement twice.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'students,',
        'students',
        'students; to',
        'students:',
      ],
      answer: 'D',
      explanation: 'The words before the blank are a complete sentence, and the rule follows. A colon introduces it.',
    },
    {
      skill: SKILL,
      prompt: md`Visitors ______ may enter the garden free of charge.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'who live in the town,',
        ', who live in the town',
        'who live in the town',
        '—who live in the town',
      ],
      answer: 'C',
      explanation: 'The words tell us **which** visitors may enter free. They are essential, so they take no punctuation.',
    },
    {
      skill: SKILL,
      prompt: md`The river is home to several rare ______ the giant otter and the pink dolphin.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'animals, including',
        'animals including:',
        'animals, including:',
        'animals; including',
      ],
      answer: 'A',
      explanation: '"Including" introduces examples and is set off with a comma. No colon follows it, and a semicolon would need a complete sentence after it.',
    },
    {
      skill: SKILL,
      prompt: md`The oldest building in the ______ was once used as a prison.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'village, a stone tower',
        'village a stone tower,',
        'village; a stone tower,',
        'village, a stone tower,',
      ],
      answer: 'D',
      explanation: '"A stone tower" is extra information, so it needs a comma on each side.',
    },
    {
      skill: SKILL,
      prompt: md`What surprised the researchers was not the size of the ______ its age.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'fossil but',
        'fossil, but,',
        'fossil; but',
        'fossil: but',
      ],
      answer: 'A',
      explanation: "\"Not the size … but its age\" is one connected phrase. \"Its age\" isn't a complete sentence, so no strong mark is needed.",
    },
    {
      skill: SKILL,
      prompt: md`Ice from the lake—cut into blocks, packed in straw, and loaded onto ______ shipped as far as India.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'trains, was',
        'trains—was',
        'trains was',
        'trains: was',
      ],
      answer: 'B',
      explanation: 'The extra part begins with a dash and has commas inside it. It must end with a dash.',
    },
    {
      skill: SKILL,
      prompt: md`The author's first ______ was rejected by eleven publishers before it became a best seller.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'novel, *The Glass Orchard*',
        'novel, *The Glass Orchard*,',
        'novel *The Glass Orchard*,',
        'novel: *The Glass Orchard*,',
      ],
      answer: 'B',
      explanation: 'An author has only one first novel, so the title is extra information and takes a comma on each side.',
    },
    {
      skill: SKILL,
      prompt: md`The study found ______ people who walked to work reported less stress.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'that,',
        'that:',
        'that;',
        'that',
      ],
      answer: 'D',
      explanation: '"That" introduces what the study found. No punctuation follows it.',
    },
    {
      skill: SKILL,
      prompt: md`Three inventions changed the way the town's farmers ______ the steel plow, the seed drill, and the tractor.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'worked;',
        'worked,',
        'worked:',
        'worked',
      ],
      answer: 'C',
      explanation: 'The words before the blank are a complete sentence, and the list names the three inventions. Use a colon.',
    },
    {
      skill: SKILL,
      prompt: md`The head gardener, ______ plants the same number of roses every year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Theo Marsh',
        'Theo Marsh,',
        'Theo Marsh—',
        'Theo Marsh;',
      ],
      answer: 'B',
      explanation: 'The name is extra information after "The head gardener" and already has a comma before it. It needs a matching comma after it.',
    },
    {
      skill: SKILL,
      prompt: md`Salt was used for much more than ______ it preserved meat, cleaned wounds, and melted ice.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'cooking,',
        'cooking',
        'cooking:',
        'cooking: and',
      ],
      answer: 'C',
      explanation: 'The second part explains the first. A colon can introduce an explanation that is a complete sentence. A comma alone would be a splice.',
    },
    {
      skill: SKILL,
      prompt: md`The bird's ______ helps it crack the hardest seeds.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'short, thick, beak',
        'short thick, beak',
        'short, thick beak',
        'short, thick beak,',
      ],
      answer: 'C',
      explanation: 'A comma goes between two describing words that could be joined by "and". No comma goes between the last one and the noun, or between the subject and the verb.',
    },
    {
      skill: SKILL,
      prompt: md`The prize went to a poem about ______ a subject that few poets had ever written about.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'concrete,',
        'concrete;',
        'concrete. A',
        'concrete a',
      ],
      answer: 'A',
      explanation: "\"A subject that few poets had ever written about\" describes concrete and isn't a complete sentence. A comma sets it off.",
    },
    {
      skill: SKILL,
      prompt: md`According to historian Paul ______ the town was founded by fishermen.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Adeyemi,',
        'Adeyemi;',
        'Adeyemi:',
        'Adeyemi',
      ],
      answer: 'A',
      explanation: '"According to historian Paul Adeyemi" is an opening phrase, and a comma separates it from the main clause.',
    },
  ],
};
