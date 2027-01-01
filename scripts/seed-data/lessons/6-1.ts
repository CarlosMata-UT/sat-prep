import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Words in Context';

export const lesson6_1: SeedModule = {
  title: '6.1 Words in context',
  body: md`## What you will learn

These questions give you a short text with a blank, or a word that is already there, and ask about its meaning. Knowing many words helps, but the real skill is different: you use **clues** in the text to decide what the word must mean, **before** you look at the choices.

By the end of this lesson you will be able to:

- find the clue that decides the answer
- predict a word of your own
- choose between two words that seem close

### The idea

The text always contains proof. If a sentence says that the bridge was so ______ that a child's step made it shake, you don't need the choices to know that the word means "weak" or "unsteady". The clue is "a child's step made it shake".

If two choices both seem possible, you have probably missed a clue.

### Step by step

1. **Cover the choices.** They are written to distract you.
2. **Read the whole text** and ask what the blank describes.
3. **Find the clue.** It usually explains, gives an example, or shows a contrast.
4. **Predict** a simple word of your own. It can be very plain, such as "good", "stopped" or "not sure".
5. **Match** your word with a choice.
6. **Put the choice into the sentence** and read it once more.

### Four kinds of clue

- **Explanation.** A colon, a dash or the next sentence says the same thing in other words.
- **Contrast.** *But*, *although*, *instead* and *rather than* tell you that the blank is the opposite of something.
- **Cause and effect.** *Because*, *so* and *as a result* connect the blank with a reason or a result.
- **Examples.** A list shows you what the blank must cover.

### Worked example 1: explanation

*The guide's directions were ______: she named every turn, every gate, and even the color of each door.*

1. The colon introduces an explanation: every turn, every gate, every color.
2. Predict: "very detailed".
3. Among *detailed*, *confusing*, *brief* and *cheerful*, only *detailed* matches. Long directions might confuse someone, but nothing in the text says so.

### Worked example 2: contrast

*Although critics expected the sequel to be ______, it was full of ideas that no one had seen before.*

1. *Although* signals a contrast with "full of ideas that no one had seen before".
2. Predict: "not new" or "the same as the first".
3. The best match is a word such as *unoriginal* or *predictable*.

### Worked example 3: a word with many meanings

*The new evidence did not prove the theory, but it did **lend** the theory some support.*

Here *lend* doesn't mean "give for a short time". It simply means **give**. When the question asks what a word "most nearly means", replace the word with each choice and keep the one that leaves the sentence's meaning unchanged. The most common meaning of the word is often a trap.

Words that often appear in this way include *address* (deal with), *reserve* (keep for a purpose, or a quiet manner), *novel* (new), *check* (stop or slow), *suspend* (pause), *reflect* (show), *sound* (reliable) and *qualify* (limit a claim).

### Positive, negative or neutral?

If you aren't sure of the exact meaning, decide on the **feeling**. Is the blank a good thing or a bad thing? This alone can remove two choices.

### Worked example 4: a harder question

*The two reports do not contradict each other. Rather, they are ______: one explains how the disease spreads, and the other explains why some people resist it.*

1. Contrast: not contradicting. Explanation: each report covers a different part.
2. Predict: "they complete each other".
3. *Complementary* means "completing each other". *Identical* fails, because the reports cover different things. *Complimentary*, with an *i*, means "giving praise" or "free", and is a different word.

### Building your vocabulary

- When you miss a question, write down the word **with its sentence**.
- Learn words in small families: *skeptical*, *skepticism*; *ambiguous*, *ambiguity*.
- Review five words a day. Little and often works best.

### Common traps

- **Choosing a word that fits the topic but not the clue.**
- **Choosing the hardest word** because it looks like an SAT word.
- **Choosing a word that is almost right but too strong**, such as *proved* when the text shows only *suggested*.
- **Reading only the sentence with the blank.** The clue may be in the next one.

### Try it yourself

Predict your own word for each blank.

1. *The soil was so ______ that nothing would grow there, not even weeds.*
2. *Far from being ______, the mayor answered every question and published all the documents.*
3. *The painter's style was ______: one year she used only gray, and the next she covered walls in gold.*

**Answers**

1. Something like "poor" or "barren". The clue is "nothing would grow".
2. Something like "secretive". *Far from being* signals a contrast with openness.
3. Something like "changing" or "varied". The colon introduces examples of change.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`The instructions were remarkably ______: a visitor who had never seen the machine could start it after reading only three short sentences.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'clear',
        'lengthy',
        'optional',
        'technical',
      ],
      answer: 'A',
      explanation: 'A new visitor could follow them after three short sentences, so they were easy to understand.',
    },
    {
      skill: SKILL,
      prompt: md`Although the actor was known for playing loud, confident characters, friends described him as ______ in private, a man who spoke softly and avoided crowds.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'arrogant',
        'humorous',
        'ambitious',
        'reserved',
      ],
      answer: 'D',
      explanation: '"Although" signals a contrast with loud. "Spoke softly and avoided crowds" explains the blank: quiet, or reserved.',
    },
    {
      skill: SKILL,
      prompt: md`The two species look nearly ______; even experienced scientists need a microscope to tell them apart.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'unusual',
        'attractive',
        'delicate',
        'identical',
      ],
      answer: 'D',
      explanation: 'If experts need a microscope to tell them apart, they look almost exactly the same.',
    },
    {
      skill: SKILL,
      prompt: md`Rather than ______ the town's old theater, the council voted to repair it and open it again to the public.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'restore',
        'demolish',
        'advertise',
        'visit',
      ],
      answer: 'B',
      explanation: '"Rather than" signals the opposite of repairing it. To demolish means to tear down.',
    },
    {
      skill: SKILL,
      prompt: md`The early results were promising, but the researchers remained ______, noting that the study had included only twelve people.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'cautious',
        'enthusiastic',
        'indifferent',
        'hostile',
      ],
      answer: 'A',
      explanation: '"But" contrasts with promising. They point out that the study was small, which shows care and not a lack of interest.',
    },
    {
      skill: SKILL,
      prompt: md`Snow covered the signs and erased the path, making it almost impossible for the hikers to ______ where the trail continued.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'forget',
        'discern',
        'alter',
        'regret',
      ],
      answer: 'B',
      explanation: "The signs and path were hidden, so the hikers couldn't see or work out where the trail went. To discern means to recognize.",
    },
    {
      skill: SKILL,
      prompt: md`The senator's speech did not **address** the rising cost of housing, a silence that many voters noticed.

As used in the text, what does the word "address" most nearly mean?`,
      choices: [
        'write to',
        'speak to',
        'send off',
        'deal with',
      ],
      answer: 'D',
      explanation: "The speech was silent about the cost of housing. In other words, it didn't deal with the topic.",
    },
    {
      skill: SKILL,
      prompt: md`The invention was not entirely ______. Its maker had combined parts from several older machines and added only one new feature.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'useful',
        'expensive',
        'original',
        'reliable',
      ],
      answer: 'C',
      explanation: "It was made from parts of older machines with only one new feature, so it wasn't completely new.",
    },
    {
      skill: SKILL,
      prompt: md`Because the witness's story changed each time she told it, the jury found her account difficult to ______.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'hear',
        'repeat',
        'shorten',
        'believe',
      ],
      answer: 'D',
      explanation: "A story that keeps changing isn't trustworthy, so it is hard to believe.",
    },
    {
      skill: SKILL,
      prompt: md`The new law did not end fishing in the bay, but it did **check** the practice by limiting the size of each boat's catch.

As used in the text, what does the word "check" most nearly mean?`,
      choices: [
        'restrain',
        'examine',
        'confirm',
        'mark',
      ],
      answer: 'A',
      explanation: 'Limiting the catch slowed fishing down without ending it. Here, "check" means to hold back.',
    },
    {
      skill: SKILL,
      prompt: md`The committee's decision was ______: all nine members voted in favor of the plan.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'temporary',
        'unanimous',
        'controversial',
        'reluctant',
      ],
      answer: 'B',
      explanation: 'Everyone voted the same way. That is what unanimous means.',
    },
    {
      skill: SKILL,
      prompt: md`At first, the changes in the lake were almost ______, but after ten years, anyone could see that the water had turned green.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'catastrophic',
        'imperceptible',
        'intentional',
        'irreversible',
      ],
      answer: 'B',
      explanation: '"But" contrasts with "anyone could see". At first, the changes were too small to notice.',
    },
    {
      skill: SKILL,
      prompt: md`The author's explanation is ______. She says in ten pages what could have been said in one.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'precise',
        'wordy',
        'mistaken',
        'generous',
      ],
      answer: 'B',
      explanation: 'Using ten pages in place of one means that she uses too many words.',
    },
    {
      skill: SKILL,
      prompt: md`The biologist's finding helps to ______ a long-standing mystery: why the birds return to the same small island every year.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'resolve',
        'create',
        'ignore',
        'celebrate',
      ],
      answer: 'A',
      explanation: 'The finding helps to explain the mystery. To resolve a mystery means to settle it.',
    },
    {
      skill: SKILL,
      prompt: md`Supporters of the museum feared that interest in it would ______ once the famous painting was returned. Instead, the number of visitors grew.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'intensify',
        'return',
        'spread',
        'diminish',
      ],
      answer: 'D',
      explanation: '"Instead" contrasts the fear with what happened, which was growth. So they feared that interest would become smaller.',
    },
    {
      skill: SKILL,
      prompt: md`The general's memoir is hardly an ______ account of the war: he praises every one of his own decisions and blames others for each defeat.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'emotional',
        'entertaining',
        'impartial',
        'incomplete',
      ],
      answer: 'C',
      explanation: 'Praising himself and blaming others shows bias. "Hardly" means "not really", so the blank must mean fair.',
    },
    {
      skill: SKILL,
      prompt: md`The poet's letters **reflect** a growing unhappiness with city life, mentioning the noise and the crowds more often each year.

As used in the text, what does the word "reflect" most nearly mean?`,
      choices: [
        'think about',
        'bounce back',
        'show',
        'imitate',
      ],
      answer: 'C',
      explanation: 'The letters make her unhappiness visible. They show it.',
    },
    {
      skill: SKILL,
      prompt: md`The chemist did not claim that her results were final. She called them ______ and invited other laboratories to repeat the experiment.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'tentative',
        'conclusive',
        'worthless',
        'confidential',
      ],
      answer: 'A',
      explanation: 'They are not final, and she wants others to test them. Tentative means not yet certain. Worthless is too strong.',
    },
    {
      skill: SKILL,
      prompt: md`Critics who call the two composers rivals overlook how much they ______ each other: each wrote warm reviews of the other's work and arranged concerts of it.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'resembled',
        'envied',
        'championed',
        'surpassed',
      ],
      answer: 'C',
      explanation: 'Warm reviews and concerts are acts of support. To champion someone means to support them actively.',
    },
    {
      skill: SKILL,
      prompt: md`The desert beetle has an ______ way of collecting water: it stands on its head at dawn so that fog gathers on its back and runs down to its mouth.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'accidental',
        'inefficient',
        'ingenious',
        'ordinary',
      ],
      answer: 'C',
      explanation: 'The text describes a clever method that works. Nothing suggests that it is accidental, wasteful or common.',
    },
  ],
};
