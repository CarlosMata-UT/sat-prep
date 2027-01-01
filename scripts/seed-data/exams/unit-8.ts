import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  b: 'Boundaries',
  f: 'Form, Structure, and Sense',
};

export const exam8: SeedModule = {
  title: 'Unit 8 exam: Grammar and punctuation',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- sentence boundaries, commas, dashes and colons
- verbs, pronouns, possessives and modifiers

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
    { type: 'khan', title: 'Khan Academy: SAT grammar practice', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:digital-sat-grammar-practice' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.b,
      prompt: md`The lighthouse was built in ______ still guides ships into the bay.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        '1874, and',
        '1874 and',
        '1874; and',
        '1874. And',
      ],
      answer: 'B',
      explanation: 'One subject (the lighthouse) has two verbs (was built, guides), so no punctuation goes before "and".',
    },
    {
      skill: SKILLS.b,
      prompt: md`The tide went out farther than anyone had ever ______ the wreck of an old ship appeared in the sand.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'seen',
        'seen,',
        'seen;',
        'seen, but,',
      ],
      answer: 'C',
      explanation: "There are two complete sentences. A semicolon can join them, but a comma alone can't.",
    },
    {
      skill: SKILLS.b,
      prompt: md`Because the bakery had run out of ______ bought crackers for the soup instead.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'bread we',
        'bread, we',
        'bread; we',
        'bread. We',
      ],
      answer: 'B',
      explanation: "\"Because…bread\" is a dependent clause, so it needs a comma and can't stand as its own sentence.",
    },
    {
      skill: SKILLS.b,
      prompt: md`The botanist studied a plant that flowers only at ______ she worked from dusk until dawn.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'night so,',
        'night, so,',
        'night, so',
        'night so;',
      ],
      answer: 'C',
      explanation: 'A comma and "so" join two complete sentences. No comma goes after "so".',
    },
    {
      skill: SKILLS.b,
      prompt: md`Three students won ______ Amara, Diego, and Lin.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'prizes:',
        'prizes,',
        'prizes;',
        'prizes',
      ],
      answer: 'A',
      explanation: 'A colon after a complete sentence introduces the list. What follows a semicolon would have to be a sentence.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The composer's last work, a short piece for two ______ was never performed during her lifetime.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'flutes',
        'flutes,',
        'flutes;',
        'flutes—',
      ],
      answer: 'B',
      explanation: 'The phrase "a short piece for two flutes" is extra information. It opens with a comma, so it must close with a comma.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The river—which had been dry for eleven ______ returned after a single night of rain.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'years—',
        'years,',
        'years',
        'years;',
      ],
      answer: 'A',
      explanation: 'The extra information opens with a dash, so it must close with a dash.',
    },
    {
      skill: SKILLS.b,
      prompt: md`Engineer Tunde ______ invented a pump that runs without electricity.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Bello,',
        'Bello',
        'Bello:',
        'Bello—',
      ],
      answer: 'B',
      explanation: '"Engineer" is a title in front of the name. No punctuation separates the subject "Engineer Tunde Bello" from its verb.',
    },
    {
      skill: SKILLS.b,
      prompt: md`Most of the paintings were saved from the ______ of them, however, are still missing.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'flood, two',
        'flood two',
        'flood. Two',
        'flood, two,',
      ],
      answer: 'C',
      explanation: '"Two of them, however, are still missing" is a complete sentence, so a period must come before it.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The guide warned us that the path was ______ that we should bring extra water.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'steep; and',
        'steep and',
        'steep. And',
        'steep, and,',
      ],
      answer: 'B',
      explanation: 'She warned us of two things: that it was steep and that we needed water. Nothing separates the two parts.',
    },
    {
      skill: SKILLS.b,
      prompt: md`What makes the beetle so hard to ______ its color, which matches the bark exactly.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'find, is',
        'find; is',
        'find: is',
        'find is',
      ],
      answer: 'D',
      explanation: 'The whole phrase "What makes the beetle so hard to find" is the subject. No punctuation goes between it and the verb.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The festival has events in Oslo, ______ Lagos, Nigeria; and Lima, Peru.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'Norway;',
        'Norway,',
        'Norway:',
        'Norway',
      ],
      answer: 'A',
      explanation: 'The items contain commas, so semicolons separate them.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The old map shows a second ______ no trace of it has ever been found.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'harbor, but',
        'harbor but,',
        'harbor, but,',
        'harbor',
      ],
      answer: 'A',
      explanation: 'Two complete sentences are joined with a comma and "but".',
    },
    {
      skill: SKILLS.b,
      prompt: md`The speech was short. It lasted only four ______ people still quote it today.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'minutes yet,',
        'minutes, yet,',
        'minutes',
        'minutes, yet',
      ],
      answer: 'D',
      explanation: '"Yet" is one of the seven words that can join two sentences after a comma. No comma goes after it.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The marathon runner had one ______ finish before sunset.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'goal: to',
        'goal; to',
        'goal. To',
        'goal, to,',
      ],
      answer: 'A',
      explanation: "The colon introduces what the goal was. \"To finish before sunset\" isn't a sentence, so it can't follow a semicolon or a period.",
    },
    {
      skill: SKILLS.b,
      prompt: md`The physicist who designed the ______ also an accomplished pianist.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'experiment, was',
        'experiment—was',
        'experiment was',
        'experiment; was',
      ],
      answer: 'C',
      explanation: '"Who designed the experiment" tells us which physicist, so it is necessary and takes no commas.',
    },
    {
      skill: SKILLS.b,
      prompt: md`Honeybees do not ______ they gather in a ball and shiver to keep warm.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'hibernate, instead,',
        'hibernate instead',
        'hibernate, instead',
        'hibernate. Instead,',
      ],
      answer: 'D',
      explanation: "\"Instead\" can't join two sentences with commas. A period ends the first sentence.",
    },
    {
      skill: SKILLS.b,
      prompt: md`After the storm had ______ farmers walked through their fields to count the damaged trees.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'passed the',
        'passed; the',
        'passed. The',
        'passed, the',
      ],
      answer: 'D',
      explanation: 'An opening dependent clause is followed by a comma.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The chef grows her own herbs, bakes her own ______ makes her own cheese.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'bread, and,',
        'bread; and',
        'bread and,',
        'bread, and',
      ],
      answer: 'D',
      explanation: 'A comma goes before "and" in a list of three, and no comma goes after it.',
    },
    {
      skill: SKILLS.b,
      prompt: md`The desert fox has large ______ help it lose heat on hot days.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'ears that',
        'ears, that',
        'ears; that',
        'ears: that',
      ],
      answer: 'A',
      explanation: '"That help it lose heat" is necessary information, and clauses with "that" take no comma.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The box of old photographs ______ kept on the top shelf.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'are',
        'is',
        'were',
        'have been',
      ],
      answer: 'B',
      explanation: 'The subject is "box", not "photographs", so the verb is singular.',
    },
    {
      skill: SKILLS.f,
      prompt: md`By the time the rescue team arrived, the hikers ______ their own way down the mountain.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'find',
        'had found',
        'will find',
        'have found',
      ],
      answer: 'B',
      explanation: 'They found the way before the team arrived. The earlier of two past events takes "had".',
    },
    {
      skill: SKILLS.f,
      prompt: md`Every musician in the group writes ______ own parts.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'there',
        "they're",
        'its',
        'his or her',
      ],
      answer: 'D',
      explanation: "\"Every musician\" is singular and a person. \"There\" and \"they're\" aren't possessive, and \"its\" isn't used for people.",
    },
    {
      skill: SKILLS.f,
      prompt: md`The ______ uniforms were washed after every game, and each player then collected her own.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "players'",
        "player's",
        'players',
        "players's",
      ],
      answer: 'A',
      explanation: 'The uniforms belong to all the players. A plural that ends in "s" takes only an apostrophe.',
    },
    {
      skill: SKILLS.f,
      prompt: md`Walking along the beach at sunrise, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'a bottle with a note inside was found by Elena.',
        'a note inside a bottle caught the eye of Elena.',
        'Elena found a bottle with a note inside.',
        'there was a bottle that had a note inside it.',
      ],
      answer: 'C',
      explanation: "The person walking must come right after the comma. A bottle or a note can't walk.",
    },
    {
      skill: SKILLS.f,
      prompt: md`The company redesigned ______ logo last spring, and customers noticed at once.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "it's",
        'its',
        'their',
        "its'",
      ],
      answer: 'B',
      explanation: '"Company" is singular, and the possessive "its" has no apostrophe.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The scientists measured the ice, recorded the temperature, and ______ to the camp before dark.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'returning',
        'returned',
        'to return',
        'they returned',
      ],
      answer: 'B',
      explanation: 'Items in a list need the same form: measured, recorded, returned.',
    },
    {
      skill: SKILLS.f,
      prompt: md`Neither the coach nor the players ______ what had caused the delay.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'know',
        'knows',
        'is knowing',
        'has known',
      ],
      answer: 'A',
      explanation: 'With "neither…nor", the verb agrees with the nearer subject, "players", which is plural.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The population of the three islands ______ steadily since 1990.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'have grown',
        'grow',
        'has grown',
        'are growing',
      ],
      answer: 'C',
      explanation: 'The subject "population" is singular, and "since 1990" calls for "has grown".',
    },
    {
      skill: SKILLS.f,
      prompt: md`In 1926, Gertrude Ederle ______ the first woman to swim across the English Channel.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'becomes',
        'has become',
        'became',
        'will become',
      ],
      answer: 'C',
      explanation: 'A finished event with a past date takes the simple past.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The salaries of nurses in the city are higher than ______ in the nearby towns.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'nurses',
        'that of nurses',
        'the nurses',
        'those of nurses',
      ],
      answer: 'D',
      explanation: 'Salaries must be compared with salaries, and "those" stands for the plural "salaries".',
    },
    {
      skill: SKILLS.f,
      prompt: md`The committee, which includes members from nine countries, ______ twice a year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'meet',
        'are meeting',
        'have met',
        'meets',
      ],
      answer: 'D',
      explanation: "The subject is \"committee\", which is singular. The words between the commas don't change it.",
    },
    {
      skill: SKILLS.f,
      prompt: md`The novel tells the story of two sisters ______ open a bakery in an old train station.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'whom',
        'which',
        'who',
        'whose',
      ],
      answer: 'C',
      explanation: '"Who" is used for people and is the subject of "open".',
    },
    {
      skill: SKILLS.f,
      prompt: md`If the rain ______ before noon, the match will go ahead.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'stops',
        'will stop',
        'stopped',
        'had stopped',
      ],
      answer: 'A',
      explanation: 'With "will go ahead" in the main part, the "if" part takes the present tense.',
    },
    {
      skill: SKILLS.f,
      prompt: md`Painted in only three days, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'the artist covered the whole side of the school.',
        'the school has a mural that covers one whole side.',
        'students admired the mural on the side of the school.',
        'the mural covers the whole side of the school.',
      ],
      answer: 'D',
      explanation: 'The mural was painted in three days, so "the mural" must follow the comma.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The ______ nest was hidden so well that it took the researchers a week to find it and the single bird inside.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        "birds'",
        'birds',
        "birds's",
        "bird's",
      ],
      answer: 'D',
      explanation: "There is a single bird, so the possessive is \"bird's\".",
    },
    {
      skill: SKILLS.f,
      prompt: md`One of the oldest trees in the park ______ cut down after it was struck by lightning.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'were',
        'have been',
        'was',
        'are',
      ],
      answer: 'C',
      explanation: 'The subject is "one", which is singular. "Trees" is part of the phrase after it.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The museum asked visitors not to touch the statues because ______ were recently cleaned.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'the statues',
        'they',
        'it',
        'these ones',
      ],
      answer: 'A',
      explanation: '"They" could mean the visitors or the statues. Naming the statues makes the meaning clear.',
    },
    {
      skill: SKILLS.f,
      prompt: md`Scientists believe that the crater ______ about 50,000 years ago.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'forms',
        'is forming',
        'formed',
        'has been forming',
      ],
      answer: 'C',
      explanation: '"About 50,000 years ago" marks a finished past event, so the simple past is needed.',
    },
    {
      skill: SKILLS.f,
      prompt: md`The gallery owner enjoys meeting artists, visiting studios, and ______ new work.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        'to discover',
        'discovering',
        'she discovers',
        'discovered',
      ],
      answer: 'B',
      explanation: 'The list needs matching forms: meeting, visiting, discovering.',
    },
  ],
};
