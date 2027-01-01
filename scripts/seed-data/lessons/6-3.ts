import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Cross-Text Connections';

export const lesson6_3: SeedModule = {
  title: '6.3 Cross-text connections',
  body: md`## What you will learn

Here you get **two** short texts on the same subject and one question about how they relate. Most often, you must say how the author of one text would **respond** to the other. If you can sum up each author's view in a few words, these questions become much easier.

By the end of this lesson you will be able to:

- sum up two views and name the relationship between them
- predict how one author would respond to the other
- avoid answers that go further than either text

### The idea

Two people can talk about the same thing and agree, disagree or simply talk about different sides of it. Think of the two texts as two people at a table. Your job is to listen to both and report what one would say to the other, using **only** what each has said.

### Common relationships

- **Disagree:** Text 2 rejects the claim in Text 1.
- **Agree and add:** Text 2 supports Text 1 with new evidence.
- **Agree in part:** Text 2 accepts some of it but adds a limit.
- **Explain:** Text 2 gives a reason for something Text 1 describes.
- **Apply:** Text 1 gives a general idea, and Text 2 gives one case of it.

"Agree in part" is the most common on harder questions and the easiest to miss.

### Step by step

1. Read **Text 1**. Write its claim in five to ten words.
2. Read **Text 2**. Write its claim in the same way.
3. Find the **point where they meet**. What exactly do both talk about?
4. Name the relationship.
5. Read the question again. **Who** is responding to **what**?
6. Predict the answer, then match.

### Worked example 1: disagreement

**Text 1:** *Open offices, without walls, help people work together. When workers can see each other, they talk more and share ideas.*

**Text 2:** *Researchers followed two companies that removed their walls. Face-to-face conversation fell by more than half. Workers put on headphones and sent messages instead.*

*How would the authors of Text 2 most likely respond to the claim in Text 1?*

1. Text 1: open offices make people talk more.
2. Text 2: after the walls came down, people talked less.
3. Relationship: disagreement about **conversation**.
4. Answer: "They would say that removing walls may actually reduce conversation."

Too far: "They would say that open offices should be banned." Text 2 recommends nothing.

### Worked example 2: agreement with a limit

**Text 1:** *Planting trees is the best way for a city to cool its streets.*

**Text 2:** *Trees cool a street well, but only when they are large. Young trees do little for ten or fifteen years. In the meantime, light-colored roofs and pavements can help.*

1. Text 1: trees are the best way.
2. Text 2: trees work, **but** slowly, and other methods help sooner.
3. Answer: "They would agree that trees can cool streets but point out that the effect takes time."

A choice that says "they would reject the idea that trees cool streets" misses "Trees cool a street well".

### Worked example 3: explaining

**Text 1:** *Scientists were puzzled when they found that a small desert fox had larger ears than its bigger relatives in cold places.*

**Text 2:** *Animals lose heat through thin parts of the body with many blood vessels. In hot places, large ears help an animal stay cool.*

Text 2 doesn't mention foxes, but it **explains** the puzzle. The answer: "Text 2 offers a reason for the observation in Text 1."

### Worked example 4: a harder question

**Text 1:** *The poems must have been written by several people, because their styles differ so widely.*

**Text 2:** *Writers often change their style over a lifetime. The early and late letters of a single author can look like the work of strangers.*

1. Text 1: different styles, **so** several authors.
2. Text 2: one author can have different styles.
3. Text 2 doesn't say that the poems had one author. It attacks the **reasoning**: a difference in style isn't enough evidence.
4. Answer: "They would question whether differences in style show that there were several authors."

Watch for this pattern. Text 2 often weakens the **reason** without saying that the conclusion is false.

### Common traps

- **Mixing up the texts.** Label your notes 1 and 2.
- **Answering from only one text.** The right answer must fit both.
- **Too strong:** "completely rejects", "proves".
- **Agreement where there is only the same topic.**

### Try it yourself

**Text 1:** *Children should learn to read music before they touch an instrument. Without it, they only copy.*

**Text 2:** *Children learn to speak for years before they learn to read. Music teacher Kofi Mensah starts his students in the same way: by ear first and with notes later.*

1. Sum up each text in a few words.
2. What is the relationship?
3. How would Mensah respond to Text 1?

**Answers**

1. Text 1: read first, then play. Text 2: play by ear first, then read.
2. Disagreement about the **order**.
3. He would say that children can begin with playing by ear, as they begin with speech before reading. He doesn't say that reading music is useless.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`**Text 1**

Zoos help protect animals. Visitors who see a rare animal up close begin to care about it and give money to save it.

**Text 2**

A survey asked 1,200 people about wildlife before and after a zoo visit. Their knowledge rose slightly, but their plans to give money or time did not change.

Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?`,
      choices: [
        'By noting that a zoo visit may not lead people to give money',
        'By arguing that zoos should not keep any rare animals',
        'By agreeing that visitors give more money after a zoo visit',
        'By claiming that visitors learn nothing during a zoo visit',
      ],
      answer: 'A',
      explanation: 'Text 1 says that visits lead to giving. The survey found no change in plans to give. Knowledge did rise slightly, so choice D is false.',
      formerExplanation: 'Text 1 says that visits lead to giving. The survey found no change in plans to give. Knowledge did rise slightly, so the last choice is false.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Whales that live far apart sing different songs. Scientists once thought that each group's song never changed.

**Text 2**

Recordings made over ten years show a new song spreading from one group of whales to the next, moving steadily east across the ocean.

Based on the texts, what would the author of Text 2 most likely say about the earlier belief described in Text 1?`,
      choices: [
        'It is correct, because each group keeps its own song.',
        'It is not correct, because whales do not really sing.',
        'It is correct, because whale groups live far apart.',
        'It is not correct, because songs can pass between groups.',
      ],
      answer: 'D',
      explanation: 'The earlier belief was that songs never change. Text 2 shows that they can spread to new groups.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Reading on a screen is no different from reading on paper. The words are the same, so the understanding is the same.

**Text 2**

In one study, readers understood short articles equally well on paper and on a screen. With long articles, those who read on paper understood more.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
      choices: [
        'By suggesting that the claim holds for long texts but not for short ones',
        'By agreeing that readers understand every kind of text equally well',
        'By suggesting that the claim holds for short texts but not for long ones',
        'By arguing that no one should read articles of any length on a screen',
      ],
      answer: 'C',
      explanation: 'Text 2 agrees in part. Short articles were equal, but long ones were better understood on paper.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

The ancient city was abandoned suddenly. Cooking pots were left on fires, and doors were left open.

**Text 2**

Excavations show that the city's population fell slowly for eighty years before the last families left.

Based on the texts, both authors would most likely agree with which statement?`,
      choices: [
        'The city was abandoned within a few days.',
        'The people of the city were driven out by enemies.',
        'The population of the city fell slowly over time.',
        'The city was eventually abandoned by its people.',
      ],
      answer: 'D',
      explanation: 'The texts disagree about the speed, but both say that people left. Neither mentions enemies.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Daydreaming wastes time. A mind that wanders is a mind that is not working.

**Text 2**

When people let their minds wander during a break, they later solved creative problems better than people who had spent the break on a demanding task.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
      choices: [
        'By agreeing that daydreaming has no benefit at all',
        'By arguing that people should take longer breaks',
        'By claiming that demanding tasks improve creativity',
        'By arguing that a wandering mind can do useful work',
      ],
      answer: 'D',
      explanation: 'Text 2 shows that mind wandering was followed by better results, so the mind was doing something useful.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Some plants grow better when certain other plants are nearby. Farmers have known this for centuries, though they could not say why.

**Text 2**

The roots of beans hold bacteria that turn nitrogen from the air into a form that plants can use. Corn planted beside beans can take up some of this nitrogen.

Which choice best describes the relationship between the two texts?`,
      choices: [
        'Text 2 presents evidence against the observation in Text 1.',
        'Text 2 repeats the observation in Text 1 without adding to it.',
        'Text 2 offers a possible explanation for what Text 1 describes.',
        'Text 2 describes a problem that is caused by the method in Text 1.',
      ],
      answer: 'C',
      explanation: "Text 1 says that farmers couldn't explain why it works. The nitrogen in Text 2 is a reason.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

The novelist's early books are her best. They are short, direct, and full of energy.

**Text 2**

The novelist's late books ask for patience. Their long sentences circle an idea slowly, and readers who stay with them find a depth that the early books only hint at.

Based on the texts, the authors would most likely disagree about which of the following?`,
      choices: [
        'Whether the early books are better than the late ones',
        'Whether the early books are shorter than the late ones',
        'Whether the novelist wrote several books in her life',
        "Whether the novelist's late books have long sentences",
      ],
      answer: 'A',
      explanation: "Text 1 prefers the early books, and Text 2 finds more depth in the late ones. The other points aren't in dispute.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Dinosaurs were probably cold-blooded, like modern reptiles, because many of their bones resemble those of reptiles.

**Text 2**

Rings in dinosaur bones suggest that the animals grew quickly. Among living animals, such fast growth is found mainly in warm-blooded species.

Based on the texts, how would the author of Text 2 most likely view the conclusion in Text 1?`,
      choices: [
        'As doubtful, because dinosaur bones do not resemble reptile bones',
        'As doubtful, because the growth of dinosaurs suggests warm blood',
        'As convincing, because fast growth is found mainly in reptiles',
        'As convincing, because rings are found in the bones of reptiles',
      ],
      answer: 'B',
      explanation: "Fast growth is mainly a warm-blooded trait, so it points away from the conclusion in Text 1. Text 2 doesn't deny that the bones look alike.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

A good teacher corrects every mistake at once. A mistake that is not corrected becomes a habit.

**Text 2**

Language teacher Aiko Hara lets her students finish speaking before she mentions any mistakes. Students who are interrupted, she has found, soon stop trying to speak.

Based on the texts, how would Hara most likely respond to the advice in Text 1?`,
      choices: [
        'By arguing that mistakes should never be corrected in class',
        'By agreeing that mistakes must be corrected immediately',
        'By claiming that students prefer to be interrupted often',
        'By warning that immediate correction may discourage students',
      ],
      answer: 'D',
      explanation: 'Hara does mention mistakes, but later. Her objection is to interrupting, because it makes students stop trying.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Large animals need more sleep than small ones, since their bodies have more to repair.

**Text 2**

Elephants in the wild sleep about two hours a day. Some bats, which weigh less than a coin, sleep for nearly twenty.

Which choice best describes the relationship between the two texts?`,
      choices: [
        'Text 2 gives examples that support the claim in Text 1.',
        'Text 2 explains the reason for the claim in Text 1.',
        'Text 2 gives examples that contradict the claim in Text 1.',
        'Text 2 discusses a topic that is unrelated to Text 1.',
      ],
      answer: 'C',
      explanation: 'The large elephant sleeps little and the small bat sleeps a lot. That is the opposite of the claim.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Painter Carla Ruiz worked alone. No one helped her, and no one influenced her.

**Text 2**

Letters found last year show that Ruiz wrote each week to a group of painters in another city. They sent one another sketches and argued about color.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
      choices: [
        'By pointing out that Ruiz never completed a painting by herself',
        'By pointing out that Ruiz exchanged ideas with other painters',
        'By agreeing that Ruiz had no contact with any other painters',
        "By suggesting that other painters copied all of Ruiz's sketches",
      ],
      answer: 'B',
      explanation: "The letters show an exchange of sketches and opinions, so she was not without influence. Nothing says that she couldn't finish her own paintings.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

If people were paid to recycle, far more of them would do it. Money is the simplest way to change behavior.

**Text 2**

One town paid residents for each bag of recycling. The amount collected rose by half. When the payments ended two years later, it fell below its starting level.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
      choices: [
        'By agreeing that money can change behavior and that the change is always permanent',
        'By arguing that the payments in the town had no effect on how much people recycled',
        'By agreeing that money can change behavior but adding that the change may not last',
        'By arguing that most people would recycle more if they were never offered any money',
      ],
      answer: 'C',
      explanation: 'Payments worked at first, which fits Text 1. But the effect disappeared when they stopped.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

The map must be a modern fake. Its ink contains a substance that was not manufactured until the 1920s.

**Text 2**

The substance in the map's ink also occurs in nature. It has been found in small amounts in documents that are certainly centuries old.

Based on the texts, how would the author of Text 2 most likely respond to the argument in Text 1?`,
      choices: [
        'By saying that the substance does not prove that the map is modern',
        'By saying that the substance proves that the map is centuries old',
        'By saying that the ink does not contain the substance described',
        'By saying that all maps with this substance are modern fakes',
      ],
      answer: 'A',
      explanation: "Text 2 weakens the reasoning. It shows that the substance can appear in old documents, but it doesn't claim that this map is old.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Bilingual children sometimes mix two languages in one sentence. This shows that they are confused.

**Text 2**

Linguist Ana Duarte recorded bilingual children at home. They mixed languages with family members who knew both. With people who knew only one, they almost never did.

Based on the texts, how would Duarte most likely respond to the claim in Text 1?`,
      choices: [
        'By arguing that the children do not know that they speak two languages',
        'By arguing that the children know when mixing languages is suitable',
        'By agreeing that the children are confused when they speak to family',
        'By suggesting that the children should speak one language at home',
      ],
      answer: 'B',
      explanation: 'The children change their behavior depending on the listener, so they are in control and not confused.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Small farms are better for the environment than large ones.

**Text 2**

Comparing farms by size alone tells us little. A small farm that plows steep hills can lose more soil than a large one that plants grass between its rows.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
      choices: [
        'By arguing that farming methods matter more than farm size',
        'By arguing that large farms are always better than small ones',
        'By agreeing that small farms lose less soil than large ones',
        'By claiming that farms of every size harm the environment',
      ],
      answer: 'A',
      explanation: "Text 2 says that size alone tells us little, and its example depends on methods. It doesn't say that large farms are always better.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Our ancestors probably began to cook food because cooked food tastes better.

**Text 2**

Cooking softens food and makes its energy easier to use. Early humans who cooked would have needed less time to chew and less food to survive.

Which choice best describes a difference between the two texts?`,
      choices: [
        'Text 1 focuses on energy, while Text 2 focuses on the taste of food.',
        'Text 1 focuses on taste, while Text 2 focuses on practical benefits.',
        'Text 1 says that cooking began early, while Text 2 says it began late.',
        'Text 1 says that cooking is useful, while Text 2 says it is not.',
      ],
      answer: 'B',
      explanation: 'Text 1 gives taste as the reason. Text 2 describes softer food, energy and time saved.',
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

The composer's last symphony is unfinished. Modern musicians who complete it are guessing, and a guess should not carry his name.

**Text 2**

Musicologist Erik Dahl completed the symphony using the composer's own sketches. He printed every note he added in gray, so that players can always see what is his and what is the composer's.

Based on the texts, which aspect of Dahl's work would the author of Text 1 most likely consider helpful?`,
      choices: [
        "The way it separates Dahl's notes from the composer's",
        'The way it allows the symphony to be called complete',
        "The way it presents Dahl's notes as the composer's",
        "The way it avoids the use of the composer's sketches",
      ],
      answer: 'A',
      explanation: "The author of Text 1 objects to guesses that carry the composer's name. Gray notes make clear which parts are not his.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Team sports teach children to cooperate.

**Text 2**

Psychologist Maren Olsen studied 400 children. Those in team sports did cooperate more than others. But they had also cooperated more **before** they joined a team.

Based on the texts, how would Olsen most likely respond to the claim in Text 1?`,
      choices: [
        'By suggesting that children who join teams become less cooperative',
        'By suggesting that cooperative children may be more likely to join teams',
        'By agreeing that her study shows that teams teach children to cooperate',
        'By arguing that children in team sports do not cooperate with others',
      ],
      answer: 'B',
      explanation: "The difference existed before the sport, so the sport may not have caused it. The children's nature may explain why they joined.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Streetlights make cities safer. More light means less crime.

**Text 2**

A city turned off half of its streetlights for a year to save money. Crime did not rise. Officials noted, however, that residents reported feeling less safe.

Based on the texts, which statement would the author of Text 2 most likely accept?`,
      choices: [
        'Streetlights reduce crime in every city in which they have been installed.',
        'Streetlights should be turned off completely in order to save cities money.',
        'Streetlights may affect how safe people feel more than how safe they are.',
        'Streetlights have no effect of any kind on the people who live near them.',
      ],
      answer: 'C',
      explanation: "Crime didn't change, but people's feeling of safety did. Choice D ignores that feeling.",
      formerExplanation: "Crime didn't change, but people's feeling of safety did. The last choice ignores that feeling.",
    },
    {
      skill: SKILL,
      prompt: md`**Text 1**

Critics say that the director's films have no story. They are right, and it is a serious flaw. A film without a story is only a set of pictures.

**Text 2**

The director's films have no story in the usual sense. They move the way memory does, from one image to another, and that is exactly what makes them powerful.

Based on the texts, the authors would most likely agree that the director's films`,
      choices: [
        'are weaker because they lack a story.',
        'are powerful because they lack a story.',
        'should be seen as sets of pictures only.',
        'do not tell a story in the usual way.',
      ],
      answer: 'D',
      explanation: 'Both accept that the films lack a usual story. They disagree about whether this is a weakness or a strength.',
    },
  ],
};
