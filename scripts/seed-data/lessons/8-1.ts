import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Boundaries';

export const lesson8_1: SeedModule = {
  title: '8.1 Sentence boundaries',
  body: md`## What you will learn

Where does one sentence end and the next begin? Many grammar questions test only this. The good news is that the rules are strict, so you never have to trust your ear. If you can spot a complete sentence, you can answer these every time.

By the end of this lesson you will be able to:

- tell an independent clause from a dependent one
- join two sentences in four correct ways
- fix run-ons, comma splices and fragments

### The idea

A **clause** has a subject and a verb. There are two kinds:

- An **independent clause** can stand alone: *The rain stopped.*
- A **dependent clause** can't: *When the rain stopped…* You are left waiting for more.

Words that make a clause dependent include *because, although, when, while, if, since, after, before, unless, which, who* and *that*.

### Four correct ways to join two independent clauses

Take *The rain stopped* and *we went outside*.

1. **Period:** The rain stopped. We went outside.
2. **Semicolon:** The rain stopped; we went outside.
3. **Comma + FANBOYS:** The rain stopped, so we went outside.
4. **Make one dependent:** When the rain stopped, we went outside.

FANBOYS are *for, and, nor, but, or, yet, so*. Only these seven short words can join two full sentences with a comma.

### Two mistakes to spot

- **Comma splice:** only a comma between two full sentences. *The rain stopped, we went outside.* Wrong.
- **Run-on:** nothing between them. *The rain stopped we went outside.* Wrong.

### Step by step

1. Look at the words **before** the blank. Could they be a complete sentence?
2. Look at the words **after** the blank. Could they be a complete sentence?
3. **Both complete?** You need a period, a semicolon or a comma with a FANBOYS word.
4. **Only one complete?** Don't use a period or a semicolon.
5. Cross out choices that do the same job. If a period and a semicolon both appear with nothing else changed, neither can be the answer, because both would be right.

### Worked example 1: both complete

*The telescope was finished in ______ first images reached Earth a year later.* The choices are *2019, its* / *2019 its* / *2019. Its* / *2019, and, its*.

1. Before: "The telescope was finished in 2019". Complete.
2. After: "its first images reached Earth a year later". Complete.
3. You need a strong mark: *2019. Its*.
4. *2019, its* is a comma splice, and *2019 its* is a run-on.

### Worked example 2: only one complete

*Although the path was ______ the hikers finished before dark.* The choices are *steep. The* / *steep; the* / *steep, the* / *steep the*.

*Although the path was steep* is dependent, so it can't be followed by a period or a semicolon. When a dependent clause comes **first**, use a comma: *steep, the*.

### However, therefore, for example

These words are **not** FANBOYS. They can't join two sentences with commas alone.

- Wrong: *The test was hard, however, everyone passed.*
- Right: *The test was hard; however, everyone passed.*
- Right: *The test was hard. However, everyone passed.*

### Worked example 3: a conjunctive adverb in the other sentence

*The first design was too ______ the second was strong enough.* The choices are *weak, however,* / *weak; however,* / *weak however* / *weak, however;*.

1. Both sides are complete.
2. Ask which sentence *however* belongs to. The contrast arrives with the second design, so it goes with the second sentence.
3. Put the semicolon **before** it: *weak; however,*.

### Fragments

A fragment is missing a subject, a verb, or both, or it is a dependent clause on its own.

### Worked example 4

*The island's oldest tree, a cedar that has survived three ______ near the harbor.* The choices are *storms, standing* / *storms, stands* / *storms and standing* / *storms, which stands*.

1. Find the subject: *tree*. Remove the description between the commas: *The island's oldest tree ______ near the harbor.*
2. It needs a main verb: *stands*.
3. *Standing* can't be a main verb alone. *Which stands* makes another dependent clause. So: *storms, stands*.

### A verb ending in *-ing* alone is not a main verb

*The birds flying south* is a fragment. *The birds are flying south* and *The birds fly south* are sentences.

### Common traps

- **Thinking that long means complete.** *Because the old harbor that the sailors loved had finally closed* is still a fragment.
- **Thinking that short means incomplete.** *It rained* is complete.
- **Using a comma before *however*** to join two sentences.
- **Trusting a pause.** Commas don't simply go where you breathe.

### Try it yourself

Correct or incorrect? If it is incorrect, fix it.

1. *The bus was late, we missed the film.*
2. *Because the bus was late, we missed the film.*
3. *The bus was late; therefore, we missed the film.*

**Answers**

1. Incorrect: a comma splice. Add *so* after the comma, or use a semicolon.
2. Correct. The dependent clause comes first and is followed by a comma.
3. Correct. The semicolon joins the sentences, and a comma follows *therefore*.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT grammar practice', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The glacier is moving faster than it did a decade ______ scientists are not yet sure why.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'ago,',
        'ago but,',
        'ago',
        'ago, but',
      ],
      answer: 'D',
      explanation: 'Both sides are complete sentences, so a comma needs a FANBOYS word after it: "ago, but".',
    },
    {
      skill: SKILL,
      prompt: md`Potter Ada Lim never throws away broken ______ she grinds them up and mixes them into new clay.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'pieces,',
        'pieces;',
        'pieces',
        'pieces, and,',
      ],
      answer: 'B',
      explanation: 'Two complete sentences can be joined with a semicolon. A comma alone makes a comma splice.',
    },
    {
      skill: SKILL,
      prompt: md`When the last passenger had left the ______ the driver switched off the lights.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'train,',
        'train;',
        'train.',
        'train, and',
      ],
      answer: 'A',
      explanation: '"When the last passenger had left the train" is a dependent clause. When it comes first, a comma follows it.',
    },
    {
      skill: SKILL,
      prompt: md`The town planted 400 trees along the ______ had died by the following summer.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'highway, half of them',
        'highway. Half of them',
        'highway half of them',
        'highway, half, of them',
      ],
      answer: 'B',
      explanation: '"Half of them had died by the following summer" is a complete sentence, so a period is needed before it.',
    },
    {
      skill: SKILL,
      prompt: md`Early maps showed the region as an ______ it was in fact home to dozens of villages.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'empty plain, however,',
        'empty plain; however,',
        'empty plain however',
        'empty plain, however;',
      ],
      answer: 'B',
      explanation: "\"However\" can't join two sentences with commas. It belongs to the second sentence, so the semicolon goes before it.",
    },
    {
      skill: SKILL,
      prompt: md`The violinist, who had practiced the piece for eleven ______ it without a single mistake.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'months, performing',
        'months, she performed',
        'months, performed',
        'months performed',
      ],
      answer: 'C',
      explanation: 'The main clause is "The violinist performed it". The description needs a comma at its end, and the sentence needs a main verb.',
    },
    {
      skill: SKILL,
      prompt: md`Because the seeds need light in order to ______ should not be covered with soil.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'sprout. They',
        'sprout; they',
        'sprout they',
        'sprout, they',
      ],
      answer: 'D',
      explanation: 'The "Because" clause is dependent, so it must be joined to the main clause with a comma.',
    },
    {
      skill: SKILL,
      prompt: md`The library stays open until midnight during exam ______ students often have the reading room to themselves after ten.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'week, so',
        'week,',
        'week so,',
        'week; so,',
      ],
      answer: 'A',
      explanation: 'Two complete sentences are joined with a comma and "so".',
    },
    {
      skill: SKILL,
      prompt: md`Most of the letters were lost in a ______ that survived describe daily life in the camp.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'fire, the few',
        'fire the few',
        'fire. The few',
        'fire, the few,',
      ],
      answer: 'C',
      explanation: '"The few that survived describe daily life in the camp" is a complete sentence, so a period comes before it.',
    },
    {
      skill: SKILL,
      prompt: md`The engineers tested the new valve for six ______ no leaks in that time.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'weeks, and they, found',
        'weeks and found',
        'weeks; and found',
        'weeks. And found',
      ],
      answer: 'B',
      explanation: '"Found no leaks" has no subject of its own. It shares "The engineers", so no comma, semicolon or period is needed.',
    },
    {
      skill: SKILL,
      prompt: md`The bridge looks ______ it has carried traffic safely since 1934.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'fragile,',
        'fragile yet,',
        'fragile, yet',
        'fragile; yet,',
      ],
      answer: 'C',
      explanation: '"Yet" is a FANBOYS word. With a comma before it, it can join two complete sentences.',
    },
    {
      skill: SKILL,
      prompt: md`Among the objects found in the tomb ______ a small wooden boat with its oars still in place.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'being',
        'which was',
        'was',
        'having been',
      ],
      answer: 'C',
      explanation: 'The sentence needs a main verb. Its subject is "a small wooden boat", which comes after the verb. The other choices leave a fragment.',
    },
    {
      skill: SKILL,
      prompt: md`The chef buys her fish at the harbor every ______ the boats return at dawn.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'morning,',
        'morning; when',
        'morning. When',
        'morning, when',
      ],
      answer: 'D',
      explanation: "\"When the boats return at dawn\" is a dependent clause, so it can't stand after a semicolon or as a separate sentence. Without \"when\", the comma would be a splice.",
    },
    {
      skill: SKILL,
      prompt: md`The comet was visible for only four ______ astronomers took more than a thousand photographs of it.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'nights, nevertheless,',
        'nights nevertheless',
        'nights; nevertheless,',
        'nights, nevertheless;',
      ],
      answer: 'C',
      explanation: "\"Nevertheless\" isn't a FANBOYS word. The semicolon joins the sentences, and a comma follows \"nevertheless\".",
    },
    {
      skill: SKILL,
      prompt: md`Having traveled for two days without ______ the messenger fell asleep as soon as he had delivered the letter.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'rest;',
        'rest.',
        'rest, and',
        'rest,',
      ],
      answer: 'D',
      explanation: "\"Having traveled for two days without rest\" isn't a complete sentence. It is an opening phrase and is followed by a comma.",
    },
    {
      skill: SKILL,
      prompt: md`The museum's newest gallery, which took nine years to ______ more than 300 works by local artists.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'build, holds',
        'build, holding',
        'build, it holds',
        'build holds',
      ],
      answer: 'A',
      explanation: "The main clause is \"The museum's newest gallery holds more than 300 works\". The \"which\" description ends with a comma.",
    },
    {
      skill: SKILL,
      prompt: md`Some birds use the stars to find their ______ rely on landmarks such as rivers and coasts.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'way, others',
        'way others',
        'way, others,',
        'way; others',
      ],
      answer: 'D',
      explanation: '"Others rely on landmarks" is a complete sentence. A semicolon joins it to the first one correctly.',
    },
    {
      skill: SKILL,
      prompt: md`The recipe is simple ______ it takes three days to complete.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'in theory, but in practice,',
        'in theory, in practice,',
        'in theory, but, in practice;',
        'in theory but; in practice',
      ],
      answer: 'A',
      explanation: 'A comma with "but" joins the two sentences, and a comma after the opening phrase "in practice" is correct.',
    },
    {
      skill: SKILL,
      prompt: md`Although the two rivers begin only a mile ______ one flows east, and the other flows west.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'apart;',
        'apart,',
        'apart.',
        'apart, but',
      ],
      answer: 'B',
      explanation: "The \"Although\" clause is dependent. A comma joins it to the main clause. \"But\" isn't used together with \"although\".",
    },
    {
      skill: SKILL,
      prompt: md`Researchers placed cameras along the ______ see which animals crossed it at night.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'trail to',
        'trail; to',
        'trail. To',
        'trail, and to',
      ],
      answer: 'A',
      explanation: "\"To see which animals crossed it at night\" isn't a complete sentence. It gives the purpose, so it follows directly, without punctuation.",
    },
  ],
};
