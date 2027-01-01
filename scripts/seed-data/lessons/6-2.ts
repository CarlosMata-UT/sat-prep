import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Text Structure and Purpose';

export const lesson6_2: SeedModule = {
  title: '6.2 Text structure and purpose',
  body: md`## What you will learn

Until now you have asked **what** a text says. These questions ask **why** the author wrote it, **how** it is built, and **what job** one sentence does. The key is to think about verbs: does the author describe, argue, compare, question or correct?

By the end of this lesson you will be able to:

- name the purpose of a short text with one verb
- describe how a text moves from one part to the next
- explain the job of an underlined or numbered sentence

### The idea

Imagine that you are watching an author work. Don't listen only to the words. Watch the moves: "First she describes a problem. Then she offers a solution. Then she admits that it has a weakness."

That list of moves **is** the structure. The reason for all of them together is the **purpose**.

### Useful verbs

- **Neutral:** describe, explain, present, introduce, summarize, illustrate
- **Taking a side:** argue, criticize, defend, challenge, question, recommend
- **Connecting:** compare, contrast, trace (follow over time), qualify (limit a claim)

The verb is the fastest way to remove wrong answers. If the author is only describing, a choice that begins with "To argue" is wrong, whatever comes after it.

### Step by step

1. Read the text and write two or three words next to each part: "old belief", "new study", "why it matters".
2. Turn your notes into one sentence with a verb: "She **challenges** an old belief **by describing** a new study."
3. Check each choice in two halves: is the **verb** right, and is the **topic** right?
4. For structure questions, check the **order** too.

### Common structures

- General statement, then examples
- Problem, then solution
- Old view, then new evidence against it
- A question, then an answer
- A scene, then a larger idea
- Two things compared

### Worked example 1: purpose

*Every spring, the town of Harlow closes its main road for two nights. Volunteers carry buckets and flashlights. They are there for the salamanders, which must cross the road to reach the pond where they breed. Since the closings began, the number of salamanders has doubled.*

1. Notes: road closes / for salamanders / it works.
2. Sentence: "The author describes a town's effort to protect salamanders."
3. Judge some choices:
   - "To argue that all towns should close their roads in spring." The author recommends nothing.
   - "To explain how salamanders breed." This is only a detail.
   - "To describe how a town helps an animal survive." Verb right, topic right.

### Worked example 2: structure

*Most people think of silence as the absence of sound. Musician Leila Farouk thinks of it as an instrument. In her newest piece, she asks the players to stop for eleven seconds. Listeners, she says, hear the music before the pause differently once it is over.*

1. Notes: common view / one musician's different view / an example / her reason.
2. The structure: "It presents a common idea, then introduces a person who sees it differently, and gives an example."

Wrong answers often have the right parts in the **wrong order**, or add a part that isn't there, such as "and then explains why critics disagree".

### Worked example 3: the job of one sentence

Look at the sentence "In her newest piece, she asks the players to stop for eleven seconds." What does it do?

Don't just say **what it says**. Ask what would be **missing** without it. Without it, Farouk's idea would have no example. So its function is "It gives an example of the idea introduced in the previous sentence."

Common jobs for a sentence:

- introduces the topic, or gives background
- states a claim
- gives an example or evidence
- raises or answers an objection
- limits a claim
- shows why something matters

### Worked example 4: a harder question

*Painter Otto Lindqvist has been called careless. His lines wander, and his colors run over their edges. Yet his sketchbooks show the same wandering line drawn twenty times until it was right. What looks like an accident was the thing he worked hardest to achieve.*

What is the function of the third sentence? It begins with *Yet*, so it turns against what came before. It gives **evidence** (the sketchbooks) that **challenges** the view that he was careless. A choice that says "It gives an example of his carelessness" has the direction backward.

### Common traps

- **Right topic, wrong verb.**
- **Describing content rather than function.** "It mentions sketchbooks" isn't a function.
- **Too large a purpose.** A text about one town isn't "to explain how all animals are protected".
- **Half right.** Check the second half of every choice. That is where the mistake is often hidden.

### Try it yourself

*Why do cats knock things off tables? Some owners believe that their cats are angry. Researchers offer a simpler answer. Cats explore with their paws, and an object that falls makes an interesting noise. Often, it also makes an owner come running.*

1. What structure does the text use?
2. What is its purpose, in one sentence with a verb?
3. What is the function of the second sentence?

**Answers**

1. A question, a common belief, and then a better-supported answer.
2. To explain why cats knock objects off tables.
3. It presents a common belief that the rest of the text replaces.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`Coral reefs cover less than one percent of the ocean floor, yet about a quarter of all ocean species depend on them. They offer food, places to hide, and safe places to raise young. When a reef dies, the loss reaches far beyond the coral itself.

Which choice best states the main purpose of the text?`,
      choices: [
        'To argue that people should no longer visit coral reefs',
        'To explain why coral reefs are important to ocean life',
        'To describe how coral reefs grow on the ocean floor',
        'To compare coral reefs with other ocean environments',
      ],
      answer: 'B',
      explanation: "The text gives facts about how many species need reefs and why. It makes no recommendation and doesn't describe how reefs grow.",
    },
    {
      skill: SKILL,
      prompt: md`For a century, textbooks said that the stone circle was built as a calendar. Archaeologist Hana Novotna was not convinced. She measured the position of every stone and compared it with the sun's path. Only two of the thirty stones matched.

Which choice best states the main purpose of the text?`,
      choices: [
        'To explain how ancient people used stones to measure time',
        'To argue that textbooks should be written by archaeologists',
        'To compare two stone circles that were built as calendars',
        'To describe research that challenges an accepted explanation',
      ],
      answer: 'D',
      explanation: "The accepted explanation is the calendar. Novotna's measurements don't fit it, so the research challenges it.",
    },
    {
      skill: SKILL,
      prompt: md`Many cities are replacing grass in parks with wild plants. Grass must be watered, cut, and fed. Wild plants need little care once they have taken root, and they attract insects and birds.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It presents a problem and then shows that it has no solution.',
        'It gives an opinion and then explains why others disagree.',
        'It describes a change and then gives reasons for it.',
        'It asks a question and then offers several possible answers.',
      ],
      answer: 'C',
      explanation: 'The first sentence describes the change. The next two explain why wild plants are easier to care for and more useful.',
    },
    {
      skill: SKILL,
      prompt: md`Rosa pressed her ear to the radio. The announcer read the names slowly, as if each one weighed something. Her mother had stopped washing the dishes. The water ran on and on.

Which choice best states the main purpose of the text?`,
      choices: [
        'To explain why Rosa enjoys listening to the radio',
        "To describe the announcer's unusual way of working",
        'To show a tense moment as a family waits for news',
        "To suggest that Rosa's mother dislikes housework",
      ],
      answer: 'C',
      explanation: 'The slow names, the mother who stops what she is doing and the running water all build tension. No one is relaxed or bored.',
    },
    {
      skill: SKILL,
      prompt: md`Engineers often test a bridge by loading it with heavy trucks. This shows what the bridge can carry today. It does not show how the bridge will behave after thirty winters of ice and salt. For that, engineers turn to computer models.

Which choice best describes the function of the third sentence in the text as a whole?`,
      choices: [
        'It gives an example of a bridge that failed the test.',
        'It points out a limit of the test described earlier.',
        'It explains why the test needs to use heavy trucks.',
        'It repeats the main claim in a more detailed form.',
      ],
      answer: 'B',
      explanation: "The third sentence says what the truck test can't show. That leads to the need for computer models.",
    },
    {
      skill: SKILL,
      prompt: md`Is it possible to be bored by a masterpiece? Museum director Sunil Rao thinks so, and he does not mind. A visitor who is honestly bored by a famous painting, he argues, is at least looking at it, while a visitor who admires it because of its fame may not be looking at all.

Which choice best describes the overall structure of the text?`,
      choices: [
        "It raises a question and then presents one person's answer and reasoning.",
        'It raises a question and then explains why it cannot be answered.',
        'It describes a famous painting and then lists the reactions of visitors.',
        "It presents a museum director's claim and then shows that it is false.",
      ],
      answer: 'A',
      explanation: "The text starts with a question, gives Rao's answer (\"thinks so\") and then his reasons.",
    },
    {
      skill: SKILL,
      prompt: md`Volcanic soil is some of the richest in the world. For this reason, people have always farmed the slopes of volcanoes, even those that are still active. The farmers of one island put it simply: the mountain takes, but the mountain gives.

Which choice best describes the function of the first sentence in the text as a whole?`,
      choices: [
        'It introduces a belief that the rest of the text rejects.',
        'It gives an example of the danger of living near a volcano.',
        'It states a fact that explains the behavior described next.',
        'It summarizes what the farmers of one island have said.',
      ],
      answer: 'C',
      explanation: '"For this reason" shows that the first sentence is the cause of what follows: people farm there because of the rich soil.',
    },
    {
      skill: SKILL,
      prompt: md`Chess players are often described as having remarkable memories. In one study, experts glanced at a board from a real game and rebuilt it almost perfectly. But when the pieces were placed at random, the experts did no better than beginners. What they remember, it seems, is not pieces but patterns.

Which choice best describes the function of the third sentence in the text as a whole?`,
      choices: [
        'It gives a second example of the remarkable memory of chess experts.',
        'It presents a result that changes how the earlier result is understood.',
        'It explains why beginners find it difficult to play against experts.',
        'It suggests that the study should be repeated with a different game.',
      ],
      answer: 'B',
      explanation: "The random boards show that experts don't simply have better memories. This result changes the meaning of the first one.",
    },
    {
      skill: SKILL,
      prompt: md`Nurse Elena Popescu kept a notebook during the forty years that she worked in the village. In it are births, broken arms, and the prices of eggs. Historians now use the notebook to study a place that left almost no other written records.

Which choice best states the main purpose of the text?`,
      choices: [
        'To argue that nurses should keep more careful notes about patients',
        'To describe how health care in the village changed over forty years',
        'To explain why the village left so few records of its own history',
        'To present a personal record that has become valuable to historians',
      ],
      answer: 'D',
      explanation: "The text describes the notebook and then says how historians use it. It mentions the lack of records but doesn't explain it.",
    },
    {
      skill: SKILL,
      prompt: md`Some argue that handwriting is no longer worth teaching, since nearly everyone types. But typing and writing by hand are not the same for a child's brain. In several studies, children who formed letters by hand learned to recognize them faster than children who pressed keys.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It presents a view and then offers further support for it.',
        'It presents a view and then offers evidence against it.',
        'It describes two studies and then explains why their results differ.',
        'It describes a skill and then gives instructions for learning it.',
      ],
      answer: 'B',
      explanation: '"Some argue" introduces the view. "But" turns against it, and the studies are the evidence.',
    },
    {
      skill: SKILL,
      prompt: md`The sea otter has no thick layer of fat, unlike most mammals that live in cold water. It stays warm because of its fur, the densest of any animal, which traps a layer of air against the skin. An otter spends hours each day cleaning that fur, because dirty fur cannot hold air.

Which choice best states the main purpose of the text?`,
      choices: [
        'To explain how sea otters are able to stay warm in cold water',
        'To show that sea otters are cleaner than other sea mammals',
        "To argue that the sea otter's fur should be protected by law",
        'To describe the different kinds of mammals that live in the sea',
      ],
      answer: 'A',
      explanation: 'Each sentence adds to the explanation of how the otter keeps warm, including the cleaning.',
    },
    {
      skill: SKILL,
      prompt: md`Grandfather said that the clock had never been wrong. It was he who had been wrong, on a few occasions, about what the clock was telling him.

Which choice best states the main purpose of the text?`,
      choices: [
        'To show, with gentle humor, how much the grandfather trusts the clock',
        "To explain how a broken clock was repaired by the narrator's grandfather",
        'To suggest that the grandfather is angry about being given an old clock',
        'To describe how clocks were made when the grandfather was still young',
      ],
      answer: 'A',
      explanation: "Blaming himself and not the clock is amusing, and it shows his loyalty to it. The clock isn't described as broken.",
    },
    {
      skill: SKILL,
      prompt: md`The first electric cars appeared more than a century ago and were popular in cities. They were quiet and easy to start. Then large supplies of cheap oil were found, and roads between cities improved. Drivers wanted to travel farther than a battery could take them. Within twenty years, electric cars had almost disappeared.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It compares two inventions and explains why one of them is better today.',
        'It describes an invention and predicts how it will be used in the future.',
        'It presents a popular belief about an invention and proves that it is wrong.',
        'It traces the rise and fall of an invention and gives reasons for the change.',
      ],
      answer: 'D',
      explanation: 'The text moves through time: early success, then the changes, then the decline.',
    },
    {
      skill: SKILL,
      prompt: md`Translators sometimes say that humor is the hardest thing to carry from one language to another. A joke that depends on two words sounding alike simply vanishes. Translator Ines Coelho does not try to save such jokes. She writes a new one in the same place.

Which choice best describes the function of the last sentence in the text as a whole?`,
      choices: [
        'It describes a solution to the difficulty presented earlier in the text.',
        'It gives a reason why jokes depend on words that sound alike.',
        'It admits that the difficulty presented earlier cannot be solved.',
        "It compares Coelho's jokes with those of several other translators.",
      ],
      answer: 'A',
      explanation: "The problem is that some jokes vanish in translation. Writing a new joke is Coelho's way of dealing with it.",
    },
    {
      skill: SKILL,
      prompt: md`The results of the diet study were widely reported. They should be treated with care. The study lasted only six weeks, and a third of the participants left before the end.

Which choice best states the main purpose of the text?`,
      choices: [
        'To encourage readers to try the diet used in the study',
        'To explain why many people find it hard to follow a diet',
        'To describe how a diet study should be planned and run',
        'To urge caution about the results of a particular study',
      ],
      answer: 'D',
      explanation: '"Should be treated with care" is the main claim, and the last sentence gives two reasons for it.',
    },
    {
      skill: SKILL,
      prompt: md`Bees see colors that people cannot. Many flowers that look plain yellow to us carry bright ultraviolet lines that point toward the center. To a bee, the flower is a landing strip with the lights turned on.

Which choice best describes the function of the last sentence in the text as a whole?`,
      choices: [
        'It uses a comparison to make an idea easier to picture.',
        'It introduces a new idea that contradicts the earlier ones.',
        'It gives evidence that bees cannot see the color yellow.',
        'It explains how the ultraviolet lines on flowers are made.',
      ],
      answer: 'A',
      explanation: "A flower isn't really a landing strip. The comparison helps the reader imagine how the lines guide the bee.",
    },
    {
      skill: SKILL,
      prompt: md`Economists usually assume that people choose whatever benefits them most. In one experiment, a person was offered a share of ten dollars. If that person refused, no one received anything. Many people turned down shares of one or two dollars. They preferred nothing to what they saw as an insult.

Which choice best states the main purpose of the text?`,
      choices: [
        'To show that most people do not understand the value of small amounts',
        'To explain how economists decide what amounts to offer in experiments',
        'To present an experiment whose results do not fit a common assumption',
        'To argue that people should always accept money that is offered to them',
      ],
      answer: 'C',
      explanation: 'Economists assume that people take what benefits them most. Refusing even one dollar goes against that.',
    },
    {
      skill: SKILL,
      prompt: md`Winter on the farm had its own grammar. Sentences got shorter. Verbs disappeared. "Wood," my father would say, and I would go and get it.

Which choice best describes the function of the last sentence in the text as a whole?`,
      choices: [
        "It shows that the father was unhappy with the narrator's work.",
        'It explains why the family needed to collect wood in the winter.',
        'It contrasts winter on the farm with other seasons of the year.',
        'It gives an example of the way of speaking described before it.',
      ],
      answer: 'D',
      explanation: "The father's one-word sentence has no verb. It is an example of short sentences and missing verbs.",
    },
    {
      skill: SKILL,
      prompt: md`Cities once buried their streams in pipes to make room for roads. Today, some are digging them up again. The open streams carry away storm water, cool the air, and give people a place to walk. The work is expensive, however, and not every stream can be reached without tearing down buildings.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It describes a practice, explains its history, and then rejects it.',
        'It describes a practice, lists its benefits, and then notes its limits.',
        'It lists the costs of a practice and then shows that they are too high.',
        'It compares two cities and then recommends the practice of one of them.',
      ],
      answer: 'B',
      explanation: 'The practice is opening up streams. Then come three benefits, and after "however" come the limits.',
    },
    {
      skill: SKILL,
      prompt: md`Composer Mateus Lima is often said to have invented the style. Lima himself never made that claim. In interviews, he named a dozen street musicians from whom he had learned it.

Which choice best describes the function of the last sentence in the text as a whole?`,
      choices: [
        'It shows that Lima was a better musician than those he named.',
        'It explains why Lima is often said to have invented the style.',
        'It supports the idea that Lima did not invent the style himself.',
        'It suggests that Lima had forgotten where he learned the style.',
      ],
      answer: 'C',
      explanation: 'Naming the musicians who taught him is evidence that the style existed before him.',
    },
  ],
};
