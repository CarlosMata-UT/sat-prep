import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Boundaries';
const SKILL_2 = 'Form, Structure, and Sense';
const SKILL_3 = 'Transitions';
const SKILL_4 = 'Rhetorical Synthesis';

export const writingModule: SeedModule = {
  title: '8.6 Review: Grammar in depth and using notes',
  formerTitle: 'Grammar in depth and using notes',
  body: md`## What you will learn

This module goes deeper than "Grammar and transitions". It covers every grammar rule the test uses often, plus the questions that give you a list of notes.

> **Look at the choices first.** If they differ in punctuation, it is a boundaries question. If they differ in the form of a verb or pronoun, check agreement. If they are transition words, look at how the ideas connect.

## Part 1: Boundaries

### 1. Three building blocks

- **Independent clause:** has a subject and a verb and can stand alone. *The lake froze.*
- **Dependent clause:** has a subject and a verb, but starts with a word such as *because*, *although*, *when* or *if*. It cannot stand alone. *Because the lake froze*
- **Phrase:** is missing a subject or a verb. *Frozen since December*

### 2. Joining two independent clauses

These are correct:

- **Period:** *The lake froze. The ferry stopped.*
- **Semicolon:** *The lake froze; the ferry stopped.*
- **Comma + and, but, so, or, yet:** *The lake froze, so the ferry stopped.*
- **Colon**, if the second part explains the first: *The ferry stopped for one reason: the lake froze.*

These are wrong:

- **Comma alone:** *The lake froze, the ferry stopped.*
- **Nothing at all:** *The lake froze the ferry stopped.*

A period and a semicolon do the same job here. If two choices differ only in that way, neither can be right.

### 3. Extra information

Extra information can be lifted out and the sentence still works. It needs the **same mark on both sides**: two commas, two dashes, or a pair of parentheses.

*The ferry, built in 1951, still runs daily.*

**The lift-out test.** Remove the words between the marks. If the rest is a complete sentence, the marks are right.

**When not to use commas.** Do not separate information the reader needs to know *which one* you mean.

- *Drivers **who speed** pay higher fines.* No commas, because only some drivers speed.
- *The novelist **Amara Osei** won the prize.* No commas, because "The novelist" alone does not say who.
- *Amara Osei, **a novelist**, won the prize.* Commas, because the name already tells us who.

### 4. Words that look like joiners

*However*, *therefore* and *moreover* **cannot** join two sentences with a comma. Decide which sentence the word belongs to, then put the strong mark on the other side of it.

*The trail was closed; however, hikers kept coming.*

### 5. Where punctuation never goes

- between a subject and its verb
- between a verb and its object
- after *such as* or *including*

Also, never put a **colon** after words that are not a full sentence.

## Part 2: Form, structure and sense

### 6. Subjects and verbs

Find the real subject by crossing out everything between it and the verb.

*The box (of old letters and photographs) **is** heavy.*

Tricky singular subjects include *each*, *every*, *everyone*, *neither*, group words such as *team*, and *-ing* phrases (*Growing orchids **takes** patience*).

Sometimes the subject comes **after** the verb: *Beside the barn **stand** two oak trees.*

### 7. Verb tense

Match the time clues in the sentence.

- A finished time (*in 1990*) takes the simple past: *moved*
- From the past until now (*since 1990*) takes *has* or *have*: *has lived*
- The **earlier** of two past events takes *had*: *By the time we arrived, the train **had left**.*

### 8. Every sentence needs a main verb

Words such as *running*, *to run* and *having run* cannot be the main verb. If the sentence has no other verb, choose the plain form: *runs* or *ran*.

### 9. Pronouns and apostrophes

- A pronoun must match its noun in number. *The committee published **its** report.*
- **its, their, whose, your** show ownership. **it's, they're, who's, you're** are short for two words.
- One owner: *the artist's studio*. Several owners: *the artists' studio*.
- No ownership means no apostrophe: *The artists share a studio.*

### 10. Modifiers and matching forms

An opening phrase describes the **first noun after the comma**. Ask "who or what is doing this?"

- Wrong: *Walking home, the rain soaked Priya.* The rain was not walking.
- Right: *Walking home, Priya got soaked.*

Items in a list or a comparison need the same form.

- *She likes **hiking**, **cooking** and **reading**.*
- *The climate of Peru is milder than **that of** Chile.* Compare a climate with a climate, not with a country.

## Part 3: Transitions

### 11. Name the relationship first

Cover the choices. Read the sentence before and the sentence after, and say how they connect:

- **Same direction, more information:** in addition, moreover, similarly
- **Opposite direction:** however, by contrast, nevertheless
- **Cause and result:** therefore, consequently, as a result
- **Example or detail:** for example, specifically
- **Restating:** in other words, that is
- **Time order:** first, next, finally, meanwhile
- **Replacing an idea:** instead, rather

If two choices mean the same thing, such as *therefore* and *consequently*, neither can be the answer.

## Part 4: Using notes

### 12. The goal is everything

These questions give you a list of notes and a **goal**. All four choices are usually true. Only one does what the goal asks.

1. **Read the goal first** and pick out its key words.
2. Turn it into a checklist. "Emphasize a **difference** between the **two bridges**" needs both bridges and a difference.
3. Cross out choices that miss any item on the list.

**Watch the audience.** If the audience **already knows** the topic, skip the definition. If it does **not**, the answer should explain it.

### Common traps

- Matching the verb to the nearest noun instead of the subject
- Opening extra information with a comma and closing it with a dash
- Choosing the note choice with the most facts instead of the one that meets the goal

### Before the quiz

1. Fix this: *The bus was late, we missed the show.* *(Add "so" after the comma, or use a semicolon)*
2. Which is right: *Each of the players has* or *have*? *(Has)*
3. What should you read first in a notes question? *(The goal)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`The first version of the bridge could carry only foot ______ engineers later widened it so that carts could cross as well.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'traffic,',
        'traffic',
        'traffic;',
        'traffic, and,',
      ],
      answer: 'C',
      explanation: 'Both sides are independent clauses, so a semicolon can join them. A comma alone makes a comma splice, and "and" should not be followed by a comma here.',
    },
    {
      skill: SKILL_1,
      prompt: md`The botanist Lucia ______ has spent twenty years cataloging the mosses that grow on city walls.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'Ferrante,',
        'Ferrante—',
        'Ferrante:',
        'Ferrante',
      ],
      answer: 'D',
      explanation: 'The name tells the reader which botanist is meant, so it is needed information. "The botanist Lucia Ferrante" is the subject, and no mark belongs between a subject and its verb.',
    },
    {
      skill: SKILL_1,
      prompt: md`The village's oldest building—a stone mill that once ground grain for three neighboring ______ now a small museum.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'towns, is',
        'towns—is',
        'towns is',
        'towns; is',
      ],
      answer: 'B',
      explanation: "The extra information opens with a dash, so it must close with a dash. Lift it out and the sentence still works: \"The village's oldest building is now a small museum.\"",
    },
    {
      skill: SKILL_1,
      prompt: md`Paper wasps build their nests from an unusual ______ they scrape wood fibers from fences and chew them into a soft pulp.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'material',
        'material:',
        'material,',
        'material, which',
      ],
      answer: 'B',
      explanation: 'The words before the blank form a complete sentence, and the words after it explain what the material is. A colon can introduce an explanation.',
    },
    {
      skill: SKILL_1,
      prompt: md`The harbor lights were switched off during the ______ the captain guided the ship in by watching the stars.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'storm, nevertheless,',
        'storm nevertheless',
        'storm; nevertheless,',
        'storm, nevertheless',
      ],
      answer: 'C',
      explanation: '"Nevertheless" cannot join two independent clauses. A semicolon ends the first clause, and a comma follows "nevertheless".',
    },
    {
      skill: SKILL_1,
      prompt: md`Because the soil on the hillside drains so ______ farmers there plant olives instead of rice.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'quickly,',
        'quickly;',
        'quickly.',
        'quickly',
      ],
      answer: 'A',
      explanation: 'The part that starts with "Because" is a dependent clause, so it cannot be followed by a period or a semicolon. A comma joins it to the main clause.',
    },
    {
      skill: SKILL_2,
      prompt: md`The sound of the bells that hang in the three towers ______ across the valley every morning.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'carry',
        'carries',
        'are carrying',
        'have carried',
      ],
      answer: 'B',
      explanation: 'The subject is "sound", which is singular. "Bells" and "towers" belong to the phrases that describe it.',
    },
    {
      skill: SKILL_2,
      prompt: md`By the time the rescue team reached the island, the stranded sailors ______ a shelter out of driftwood and sailcloth.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'have built',
        'build',
        'will have built',
        'had built',
      ],
      answer: 'D',
      explanation: "The building happened before another past event, the team's arrival. The earlier of two past events takes \"had\".",
    },
    {
      skill: SKILL_2,
      prompt: md`Known for its bright blue feathers and loud call, ______

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'the kingfisher is easy to spot along the river.',
        'spotting the kingfisher along the river is easy.',
        'visitors can easily spot the kingfisher along the river.',
        'the river is home to the kingfisher, which is easy to spot.',
      ],
      answer: 'A',
      explanation: 'The opening phrase describes something with feathers and a call. Only the kingfisher fits, so "the kingfisher" must come right after the comma.',
    },
    {
      skill: SKILL_2,
      prompt: md`The company redesigned ______ packaging last year, replacing plastic trays with molded paper.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        "it's",
        'their',
        "they're",
        'its',
      ],
      answer: 'D',
      explanation: "\"The company\" is one thing, so the pronoun is singular: \"its\". \"It's\" means \"it is\".",
    },
    {
      skill: SKILL_2,
      prompt: md`The winters in the northern valley are much colder than ______ on the southern coast.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'those',
        'that',
        'the southern coast',
        'it',
      ],
      answer: 'A',
      explanation: 'The comparison must match winters with winters. "Winters" is plural, so "those" can stand in for it. "That" and "it" are singular.',
    },
    {
      skill: SKILL_2,
      prompt: md`The new community center offers classes in pottery, supports local musicians, and ______ meals to older residents.

Which choice completes the text so that it follows the conventions of Standard English?`,
      choices: [
        'delivering',
        'to deliver',
        'it delivers',
        'delivers',
      ],
      answer: 'D',
      explanation: 'The items in the list must have the same form. "Offers" and "supports" are present tense verbs, so "delivers" matches them.',
    },
    {
      skill: SKILL_3,
      prompt: md`Many people assume that deserts are always hot. ______ the Gobi Desert in Asia can fall far below freezing in winter.

Which choice completes the text with the most logical transition?`,
      choices: [
        'Similarly,',
        'For this reason,',
        'In fact,',
        'In other words,',
      ],
      answer: 'C',
      explanation: 'The second sentence corrects the belief in the first with a fact that goes against it. "In fact" introduces that kind of correction.',
    },
    {
      skill: SKILL_3,
      prompt: md`The orchestra had planned to perform outdoors in the park, but the forecast warned of heavy thunderstorms. ______ the musicians moved the concert to the school gym.

Which choice completes the text with the most logical transition?`,
      choices: [
        'For example,',
        'By contrast,',
        'Consequently,',
        'Likewise,',
      ],
      answer: 'C',
      explanation: 'The warning caused the move, so a transition that shows a result fits.',
    },
    {
      skill: SKILL_3,
      prompt: md`Glass is recycled by melting it and shaping it again, a process that can be repeated without any loss of quality. Paper fibers, ______ become shorter each time they are recycled.

Which choice completes the text with the most logical transition?`,
      choices: [
        'as a result,',
        'by contrast,',
        'for instance,',
        'in addition,',
      ],
      answer: 'B',
      explanation: 'Glass keeps its quality and paper does not, so the second sentence shows a difference between the two.',
    },
    {
      skill: SKILL_3,
      prompt: md`The museum wanted to help visitors with low vision enjoy its sculptures. ______ it made small copies that visitors are invited to touch.

Which choice completes the text with the most logical transition?`,
      choices: [
        'To that end,',
        'Even so,',
        'On the other hand,',
        'In comparison,',
      ],
      answer: 'A',
      explanation: 'The first sentence gives a goal, and the second gives an action taken to reach it. "To that end" means "for that purpose".',
    },
    {
      skill: SKILL_4,
      prompt: md`While researching a topic, a student has taken the following notes:

- Tidal pools are areas of seawater left behind on rocky shores at low tide.
- Animals in the pools face rapid changes in temperature and saltiness.
- Sea anemones pull in their tentacles to avoid drying out.
- Limpets clamp their shells tightly against the rock to hold in water.

The student wants to emphasize a similarity between sea anemones and limpets. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Sea anemones pull in their tentacles, while limpets clamp their shells against the rock.',
        'Tidal pools, where limpets live, are left behind on rocky shores at low tide.',
        'Both sea anemones and limpets have ways to keep from drying out in tidal pools.',
        'Animals in tidal pools, such as sea anemones, face rapid changes in temperature.',
      ],
      answer: 'C',
      explanation: 'The goal needs both animals and something they share. The choice with "while" names both animals, but it stresses how their methods differ.',
    },
    {
      skill: SKILL_4,
      prompt: md`While researching a topic, a student has taken the following notes:

- A sundial shows the time by the position of a shadow.
- The part that casts the shadow is called a gnomon.
- Sundials do not work at night or under heavy cloud.
- Water clocks measure time by the steady flow of water from a container.
- Water clocks work in darkness.

The student wants to explain an advantage of water clocks over sundials. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Water clocks measure time by the steady flow of water from a container.',
        'Sundials show the time by the position of a shadow, which is cast by a part called a gnomon.',
        'Sundials and water clocks are two devices that have been used to measure time.',
        'Unlike sundials, which need sunlight, water clocks can measure time in darkness.',
      ],
      answer: 'D',
      explanation: 'An advantage over sundials must compare the two and say what water clocks do better. Only one choice says that water clocks work when sundials cannot.',
    },
    {
      skill: SKILL_4,
      prompt: md`While researching a topic, a student has taken the following notes:

- Kintsugi is a Japanese method of repairing broken pottery.
- The pieces are joined with lacquer, and the seams are covered with powdered gold.
- The repaired cracks stand out clearly.
- Many people see the method as a way of honoring an object's history.

The student wants to introduce kintsugi to an audience unfamiliar with it. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Kintsugi is a Japanese method of repairing broken pottery with lacquer and powdered gold.',
        'In kintsugi, the cracks stand out clearly instead of being hidden.',
        'Many people see kintsugi as a way of honoring the history of an object.',
        'The gold used in kintsugi is powdered and covers the seams between the pieces.',
      ],
      answer: 'A',
      explanation: 'An audience that does not know the topic needs to be told what it is. Only one choice defines kintsugi. The others assume the reader already knows that it is a way of repairing pottery.',
    },
    {
      skill: SKILL_4,
      prompt: md`While researching a topic, a student has taken the following notes:

- Dr. Hana Sato studied how background noise affects reading.
- She asked 90 volunteers to read the same article.
- One group read in silence, and the other read with recorded café noise.
- The silent group answered 82% of the questions about the article correctly.
- The café noise group answered 71% correctly.

The student wants to present the main finding of Sato's study. Which choice most effectively uses information from the notes to accomplish this goal?`,
      choices: [
        'Sato asked 90 volunteers to read the same article, either in silence or with recorded café noise.',
        "In Sato's study, volunteers who read in silence answered more questions correctly (82%) than those who read with café noise (71%).",
        'Dr. Hana Sato wanted to know how background noise affects the way that people read.',
        "In Sato's study, volunteers in the silent group did well, answering 82% of the questions about the article correctly after reading it in silence.",
      ],
      answer: 'B',
      explanation: 'A finding is what the study showed, and here that is the difference between the two groups. One choice gives only the method, one gives only the aim, and one leaves out the group being compared.',
    },
  ],
};
