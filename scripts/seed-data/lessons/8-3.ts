import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Form, Structure, and Sense';

export const lesson8_3: SeedModule = {
  title: '8.3 Verbs and agreement',
  body: md`## What you will learn

Verb questions ask two things. Does the verb match its **subject**? Does it match the **time**? Both can be worked out with simple checks, even when the sentence is long and full of distractions.

By the end of this lesson you will be able to:

- find the real subject of a long sentence
- make the verb singular or plural to match
- choose a tense from the clues in the text
- tell a main verb from other verb forms

### Subject and verb must agree

- A **singular** subject takes a singular verb: *The bird sings.*
- A **plural** subject takes a plural verb: *The birds sing.*

Notice that the *-s* moves. In the present tense, the verb with *-s* is the **singular** one.

### Step by step: agreement

1. Find the verb. Ask **who or what** does it.
2. **Cross out** everything between the subject and the verb: phrases with *of, in, with, along with, as well as*, and anything between commas.
3. Read only the subject and the verb together.

### Worked example 1: words in between

*The collection of rare stamps ______ worth a fortune.* (is / are)

Cross out *of rare stamps*. *The collection ______ worth a fortune.* The subject is singular: *is*.

The word just before the blank, *stamps*, is there to trick you. A noun after *of* is almost never the subject.

### Tricky subjects

- **Always singular:** *each, every, either, neither, one, everyone, anybody, nothing*. *Each of the players **has** a number.*
- **Two things joined by *and*:** plural. *The cat and the dog **are** asleep.*
- **Joined by *or* or *nor*:** match the **nearer** one. *Neither the captain nor the players **were** ready.*
- **Groups** such as *team, committee, family*: usually singular in American English.
- **An *-ing* phrase as subject:** singular. *Collecting old coins **is** her hobby.*

### Worked example 2: the subject comes later

*Under the old stairs ______ three boxes of letters.* (was / were)

*Stairs* isn't the subject, because it follows *under*. Ask what was there: *three boxes*. So: *were*. Watch for sentences that start with *here, there* or a phrase of place.

### Verb tense

The tense must fit the **other verbs** and the **time words**.

- **Simple past**, *walked*: finished. *In 1950, she walked…*
- **Present perfect**, *has walked*: started in the past and still connected with now. *Since 2010, she has walked…*
- **Past perfect**, *had walked*: earlier than another past action. *By the time I arrived, she had walked…*
- **Simple present**, *walks*: facts, habits, and what happens in books and films.
- **Future**, *will walk*.

### Worked example 3: tense

*By the time the rescue team arrived, the sailors ______ the fire.* (put out / had put out / have put out / will put out)

Two past actions: arriving, and putting out the fire. The fire came **first**. The earlier of two past actions takes the past perfect: *had put out*.

### Worked example 4: consistent tense

*The bird builds its nest in spring. It ______ twigs and lines the inside with feathers.* (gathers / gathered / had gathered / would gather)

The verbs around the blank, *builds* and *lines*, are in the present. So: *gathers*.

### Main verbs and other forms

Every sentence needs one **finite** (main) verb. These forms can't do the job alone:

- *-ing* forms: *running*
- *to* forms: *to run*
- past participles: *broken*, *written*

### Worked example 5: a harder question

*The letters, hidden behind a wall for two centuries and ______ only when the house was repaired, describe a secret trip to Spain.* (discovered / were discovered / they were discovered / had discovered)

1. Look for a main verb: *The letters… **describe***. There is one already.
2. So the blank isn't the main verb. It belongs to the description, and it must match *hidden*.
3. *Hidden … and **discovered**.* Two participles, side by side.

If you choose *were discovered*, the parts no longer match.

### Common traps

- **Matching the verb to the nearest noun.**
- **Treating *each* or *neither* as plural.**
- **Counting *along with* or *as well as* as *and*.** *The teacher, along with her students, **is** here.*
- **Using *had* for every past action.** You need it only for the earlier of two.

### Try it yourself

1. *The price of the tickets (has / have) risen.*
2. *Neither of the answers (is / are) correct.*
3. *Since the park opened in 2015, more than a million people (visited / have visited) it.*

**Answers**

1. *Has*. The subject is *price*.
2. *Is*. *Neither* is singular.
3. *Have visited*. *Since* connects the past with now.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT grammar practice', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The sound of the waves ______ visitors to sleep each night.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'lull',
        'are lulling',
        'lulls',
        'have lulled',
      ],
      answer: 'C',
      explanation: 'The subject is "sound", which is singular. "Of the waves" only describes it.',
    },
    {
      skill: SKILL,
      prompt: md`Each of the twelve paintings ______ a different month of the year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'represent',
        'represents',
        'are representing',
        'have represented',
      ],
      answer: 'B',
      explanation: '"Each" is always singular, whatever comes after it.',
    },
    {
      skill: SKILL,
      prompt: md`Beneath the floor of the old theater ______ two tunnels that once led to the river.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'lies',
        'has lain',
        'lie',
        'is lying',
      ],
      answer: 'C',
      explanation: 'The subject is "two tunnels", which comes after the verb and is plural.',
    },
    {
      skill: SKILL,
      prompt: md`The chef, along with her three assistants, ______ at five every morning.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'arrive',
        'are arriving',
        'have arrived',
        'arrives',
      ],
      answer: 'D',
      explanation: '"Along with her three assistants" is extra information. The subject is "The chef", which is singular.',
    },
    {
      skill: SKILL,
      prompt: md`By the time the doctor reached the village, most of the patients ______ already.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'recover',
        'have recovered',
        'will recover',
        'had recovered',
      ],
      answer: 'D',
      explanation: 'Recovering happened before another past action, "reached", so the past perfect is needed.',
    },
    {
      skill: SKILL,
      prompt: md`Since it opened in 2011, the museum ______ more than four million visitors.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'has welcomed',
        'welcomed',
        'welcomes',
        'had welcomed',
      ],
      answer: 'A',
      explanation: '"Since it opened" connects the past with the present, so use the present perfect.',
    },
    {
      skill: SKILL,
      prompt: md`In 1843, the inventor ______ his machine to a crowd of fewer than twenty people.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'presented',
        'presents',
        'has presented',
        'will present',
      ],
      answer: 'A',
      explanation: '"In 1843" is a finished time in the past, so use the simple past.',
    },
    {
      skill: SKILL,
      prompt: md`The spider spins a web each evening and ______ it the next morning.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'ate',
        'had eaten',
        'eating',
        'eats',
      ],
      answer: 'D',
      explanation: 'The habit is described in the present: "spins". The second verb must match.',
    },
    {
      skill: SKILL,
      prompt: md`The manuscripts, damaged by water and ______ by insects, were repaired page by page.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'were eaten',
        'eaten',
        'they were eaten',
        'ate',
      ],
      answer: 'B',
      explanation: 'The main verb is "were repaired". The blank must match "damaged" in the description, so it is the participle "eaten".',
    },
    {
      skill: SKILL,
      prompt: md`Neither the director nor the actors ______ happy with the new ending.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'were',
        'was',
        'is',
        'has been',
      ],
      answer: 'A',
      explanation: 'With "nor", the verb matches the nearer subject. "Actors" is plural.',
    },
    {
      skill: SKILL,
      prompt: md`Learning the names of the stars ______ patience.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'require',
        'requires',
        'are requiring',
        'have required',
      ],
      answer: 'B',
      explanation: 'The subject is the whole phrase "Learning the names of the stars", which counts as one thing.',
    },
    {
      skill: SKILL,
      prompt: md`The number of people who cycle to work ______ every year since the lanes were built.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'have grown',
        'grow',
        'has grown',
        'are growing',
      ],
      answer: 'C',
      explanation: '"The number" is singular, and "since" calls for the present perfect.',
    },
    {
      skill: SKILL,
      prompt: md`There ______ several reasons why the experiment failed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'was',
        'is',
        'has been',
        'were',
      ],
      answer: 'D',
      explanation: 'The subject is "several reasons", which is plural.',
    },
    {
      skill: SKILL,
      prompt: md`The historian believes that the letter, which was found in a library in Spain, ______ by the queen herself.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'were written',
        'writing',
        'was written',
        'to be written',
      ],
      answer: 'C',
      explanation: 'The subject of this clause is "the letter", which is singular, and the clause needs a complete verb.',
    },
    {
      skill: SKILL,
      prompt: md`If the temperature falls below freezing, the pipes ______.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'would have burst',
        'had burst',
        'bursting',
        'will burst',
      ],
      answer: 'D',
      explanation: '"If" with the present tense describes a possible future, so the result takes "will".',
    },
    {
      skill: SKILL,
      prompt: md`A group of scientists from four countries ______ the coral for the past six years.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'has been studying',
        'have been studying',
        'are studying',
        'study',
      ],
      answer: 'A',
      explanation: 'The subject is "A group", which is singular. "For the past six years" needs a form that continues up to now.',
    },
    {
      skill: SKILL,
      prompt: md`The composer, known for her short piano pieces, ______ only one symphony, which was never performed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'writing',
        'having written',
        'wrote',
        'to write',
      ],
      answer: 'C',
      explanation: "The sentence needs a main verb for \"The composer\". The other forms can't stand alone as main verbs.",
    },
    {
      skill: SKILL,
      prompt: md`Both the color and the shape of the leaf ______ it hide from insects.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'help',
        'helps',
        'is helping',
        'has helped',
      ],
      answer: 'A',
      explanation: '"Both the color and the shape" names two things, so the verb is plural.',
    },
    {
      skill: SKILL,
      prompt: md`When the curtain finally rose, the audience ______ for nearly an hour.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'is waiting',
        'had been waiting',
        'has been waiting',
        'will have waited',
      ],
      answer: 'B',
      explanation: 'The waiting happened before the curtain "rose", which is past. So the past perfect form is needed.',
    },
    {
      skill: SKILL,
      prompt: md`Scientists hoped that the new telescope ______ them see farther than ever before.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'will help',
        'would help',
        'helps',
        'has helped',
      ],
      answer: 'B',
      explanation: 'After a past verb like "hoped", a later action is described with "would".',
    },
  ],
};
