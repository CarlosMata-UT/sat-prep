import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  w: 'Words in Context',
  p: 'Text Structure and Purpose',
  x: 'Cross-Text Connections',
};

export const exam6: SeedModule = {
  title: 'Unit 6 exam: Craft and structure',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- words in context
- text structure and purpose
- paired texts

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
    { type: 'khan', title: 'Khan Academy: SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.w,
      prompt: md`The bridge was built to be ______: after the festival, workers took it apart in a single afternoon and stored the pieces.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'temporary',
        'ornate',
        'sturdy',
        'expensive',
      ],
      answer: 'A',
      explanation: 'It was taken apart right after the festival, so it was meant to last only a short time.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The two reports ______ each other. One says that the river rose overnight, while the other says that it fell.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'resemble',
        'complete',
        'contradict',
        'influence',
      ],
      answer: 'C',
      explanation: "One says the river rose and the other says it fell. They can't both be right, so they contradict each other.",
    },
    {
      skill: SKILLS.w,
      prompt: md`Dr. Anaya was ______ about the results. She asked two other laboratories to repeat the test before she would discuss them.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'delighted',
        'forgetful',
        'cautious',
        'indifferent',
      ],
      answer: 'C',
      explanation: 'Asking for repeats before speaking shows care. An indifferent person would not bother.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The instructions were so ______ that even people who had never cooked before could follow them.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'lengthy',
        'unusual',
        'brief',
        'clear',
      ],
      answer: 'D',
      explanation: 'Beginners could follow them, so they were easy to understand. Brief instructions are not always clear.',
    },
    {
      skill: SKILLS.w,
      prompt: md`Rather than settling the argument, the new evidence only ______ it: scholars who had been silent for years now joined in.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'resolved',
        'intensified',
        'predicted',
        'concealed',
      ],
      answer: 'B',
      explanation: '"Rather than settling" signals the opposite, and more people joined in. So the argument grew stronger.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The old theater had been ______ for decades, with broken windows and weeds in the aisles, before volunteers began to restore it.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'admired',
        'neglected',
        'imitated',
        'crowded',
      ],
      answer: 'B',
      explanation: 'Broken windows and weeds show that nobody had taken care of it.',
    },
    {
      skill: SKILLS.w,
      prompt: md`Frogs are especially ______ to pollution because their thin skin absorbs chemicals from the water.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'resistant',
        'vulnerable',
        'similar',
        'attracted',
      ],
      answer: 'B',
      explanation: 'Thin skin that absorbs chemicals means that pollution harms them easily.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The mayor's speech was **measured**. He chose each word with care and made no promises that he could not keep.

As used in the text, what does the word "measured" most nearly mean?`,
      choices: [
        'calculated in size',
        'rhythmic',
        'lengthy',
        'restrained',
      ],
      answer: 'D',
      explanation: 'Choosing words with care and avoiding big promises is restraint. Nothing in the text is about size or length.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The documentary **captures** the noise and energy of the market so well that viewers almost smell the spices.

As used in the text, what does the word "captures" most nearly mean?`,
      choices: [
        'seizes',
        'conveys',
        'imprisons',
        'wins',
      ],
      answer: 'B',
      explanation: 'The film makes viewers feel as if they were there, so it conveys the scene. The other meanings are about taking something by force.',
    },
    {
      skill: SKILLS.w,
      prompt: md`After years of study, the team could finally **account for** the strange lights: they were caused by gas rising from the marsh.

As used in the text, what does the phrase "account for" most nearly mean?`,
      choices: [
        'count',
        'pay for',
        'explain',
        'report on',
      ],
      answer: 'C',
      explanation: 'The colon introduces the cause of the lights. Giving a cause is explaining.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The bird's call is ______: once you have heard it, you will never mistake it for any other.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'distinctive',
        'pleasant',
        'faint',
        'frequent',
      ],
      answer: 'A',
      explanation: "A call that can't be mistaken for another is distinctive. Pleasant or frequent calls could still be confused.",
    },
    {
      skill: SKILLS.w,
      prompt: md`Although the two islands are only a few kilometers apart, their plants are surprisingly ______. Barely a tenth of the species grow on both.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'different',
        'plentiful',
        'ancient',
        'colorful',
      ],
      answer: 'A',
      explanation: 'Few shared species means that the plants differ, and "although" contrasts this with the short distance.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The new rule did not stop the practice at once, but it ______ it, and within ten years few people could remember it.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'celebrated',
        'discouraged',
        'described',
        'required',
      ],
      answer: 'B',
      explanation: 'The practice slowly disappeared, so the rule worked against it without ending it at once.',
    },
    {
      skill: SKILLS.w,
      prompt: md`The author's claim is bold, but the evidence she offers is ______: one undated letter and a story told by a neighbor.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'convincing',
        'abundant',
        'official',
        'scant',
      ],
      answer: 'D',
      explanation: 'Two weak pieces of evidence are very little. "But" contrasts the bold claim with them.',
    },
    {
      skill: SKILLS.p,
      prompt: md`Most people think of glass as fragile. Yet glass fibers thinner than a hair can hold more weight than steel wires of the same size. The weakness of ordinary glass comes from tiny scratches on its surface, and fresh fibers have almost none.

Which choice best states the main purpose of the text?`,
      choices: [
        'To argue that steel wires should be replaced with glass fibers',
        'To explain why glass can be much stronger than people expect',
        'To describe how ordinary glass is turned into very thin fibers',
        'To warn readers that scratches on glass can be dangerous',
      ],
      answer: 'B',
      explanation: 'The text gives a common belief, a surprising fact and the reason for it. It never argues for replacing steel.',
    },
    {
      skill: SKILLS.p,
      prompt: md`For centuries, sailors told of waves as tall as buildings that came from nowhere. Scientists dismissed the stories. Then, in 1995, an instrument on an oil platform recorded a wave 26 meters high in a sea of 12-meter waves. Since then, many more have been measured.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It describes a danger at sea and then lists several ways to protect ships from it.',
        'It presents reports that were doubted and then the evidence that confirmed them.',
        'It compares the opinions of sailors with those of workers on oil platforms.',
        'It explains how large waves form and then predicts where they will appear next.',
      ],
      answer: 'B',
      explanation: 'First come the stories that scientists dismissed, and then the measurement that proved them right.',
    },
    {
      skill: SKILLS.p,
      prompt: md`Tea reached the town in 1660, and for years it was sold only as medicine. **One shop promised that it would cure headaches, poor memory and bad dreams.** Not until sugar became cheap did people begin to drink it for pleasure.

Which choice best describes the function of the bold sentence in the text as a whole?`,
      choices: [
        'It explains why people in the town began to drink tea for pleasure.',
        'It proves that the tea sold in the town was of very poor quality.',
        'It gives an example of how tea was first presented to customers.',
        'It introduces a disagreement about when tea first reached the town.',
      ],
      answer: 'C',
      explanation: 'The sentence before says that tea was sold as medicine, and the bold sentence shows one shop doing that.',
    },
    {
      skill: SKILLS.p,
      prompt: md`When we learn a skill, we imagine that practice makes us better bit by bit. Studies of typists tell a different story. Their speed rose, then stopped for weeks, then suddenly rose again. The flat periods were not wasted: typists who quit during them never made the next jump.

Which choice best states the main purpose of the text?`,
      choices: [
        'To show that progress in a skill can be uneven',
        'To argue that typing is a difficult skill to learn',
        'To explain how typists are chosen for a study',
        'To encourage readers to practice for fewer hours',
      ],
      answer: 'A',
      explanation: 'The text replaces the idea of steady progress with one of jumps and flat periods.',
    },
    {
      skill: SKILLS.p,
      prompt: md`**Is a tomato a fruit or a vegetable?** To a botanist it is a fruit, because it holds seeds. To a cook it is a vegetable, because of how it tastes and is served. In 1893, a court had to decide, since only vegetables were taxed. It sided with the cooks.

Which choice best describes the function of the bold sentence in the text as a whole?`,
      choices: [
        'It states an opinion that the rest of the text shows to be completely mistaken.',
        'It summarizes the decision that the court made about the tomato in 1893.',
        'It suggests that botanists and cooks usually agree about the names of foods.',
        'It raises a question that the rest of the text answers from different points of view.',
      ],
      answer: 'D',
      explanation: 'The text goes on to give the views of a botanist, a cook and a court.',
    },
    {
      skill: SKILLS.p,
      prompt: md`The following text is from an original short story.

*Nadia read the letter twice and folded it along its old lines. Outside, the bus hissed and waited. She put the letter in her pocket, took it out, and put it back again. **The driver tapped the wheel.***

Which choice best describes the function of the bold sentence in the text as a whole?`,
      choices: [
        'It reveals that the driver is the person who wrote the letter.',
        'It adds pressure by showing that time is running out for Nadia.',
        'It shows that Nadia has decided not to get on the bus.',
        'It suggests that the driver is a close friend of Nadia.',
      ],
      answer: 'B',
      explanation: "Nadia can't decide, and the impatient driver shows that she has little time left. Nothing links the driver to the letter.",
    },
    {
      skill: SKILLS.p,
      prompt: md`A cactus and an African spurge can look almost the same: both have thick green stems, spines and no leaves. Yet the two are not related. Each comes from a different family and a different continent. Dry conditions shaped them in the same way.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It describes a likeness, rules out one explanation and offers another.',
        'It describes two plants and then explains how to tell them apart.',
        'It presents a theory about plants and then shows that it is wrong.',
        'It lists the problems that plants in dry places face, in order of size.',
      ],
      answer: 'A',
      explanation: "The plants look alike. They aren't related, which rules out family as the reason. Dry conditions are the explanation.",
    },
    {
      skill: SKILLS.p,
      prompt: md`Letters from the mine show that workers feared the company store more than the tunnels. Prices there were high, and workers were paid in tokens that no other shop accepted. By the end of a month, many owed the company more than they had earned.

Which choice best states the main purpose of the text?`,
      choices: [
        'To compare the prices at two stores near the mine',
        'To explain how the company store kept workers in debt',
        'To describe the dangers that workers faced in the tunnels',
        'To argue that workers should have asked for higher pay',
      ],
      answer: 'B',
      explanation: 'High prices and tokens that worked nowhere else led to debt. The tunnels are mentioned only as a contrast.',
    },
    {
      skill: SKILLS.p,
      prompt: md`Supporters of the dam point to the electricity that it would produce. Opponents point to the valley that it would flood. **Both sides, however, rely on a rainfall estimate from 1962.** New measurements show that the river now carries a third less water.

Which choice best describes the function of the bold sentence in the text as a whole?`,
      choices: [
        'It explains why the opponents have the stronger argument.',
        'It gives the main reason that supporters want the dam.',
        'It describes how the rainfall in the valley was measured.',
        'It identifies a weakness that is shared by the two positions.',
      ],
      answer: 'D',
      explanation: 'The next sentence shows that the old estimate is out of date, which is a problem for both sides.',
    },
    {
      skill: SKILLS.p,
      prompt: md`To make a mold, the sculptor Ravi Menon covers a leaf with a thin layer of wax. He then packs clay around it and heats the clay until the wax runs out. Finally, he pours bronze into the space that is left. Each leaf can be used only once.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It presents the steps of a process in the order in which they happen.',
        'It gives the reasons that an artist prefers one material to another.',
        'It compares a traditional method with one that was invented recently.',
        'It describes a finished work and then tells how people reacted to it.',
      ],
      answer: 'A',
      explanation: '"Then" and "finally" mark the steps of making a bronze leaf.',
    },
    {
      skill: SKILLS.p,
      prompt: md`Critics often call the painter's late works unfinished. Her notebooks suggest otherwise. In them she planned the empty areas as carefully as the painted ones, noting the exact size of each.

Which choice best states the main purpose of the text?`,
      choices: [
        "To challenge a common view of the painter's late works",
        'To explain why the painter stopped working late in life',
        'To describe the techniques that the painter learned early on',
        'To praise the critics who first wrote about the painter',
      ],
      answer: 'A',
      explanation: "\"Suggest otherwise\" shows that the text argues against the critics' view.",
    },
    {
      skill: SKILLS.p,
      prompt: md`Some fish can live for months without water. The African lungfish digs into the mud as its pool dries, wraps itself in a skin of slime and slows its heart. **In this state it has survived for more than three years.** When rain returns, it swims away.

Which choice best describes the function of the bold sentence in the text as a whole?`,
      choices: [
        'It explains how the lungfish makes its protective covering.',
        'It introduces a fish that behaves differently from the lungfish.',
        'It casts doubt on the idea that the lungfish can live without water.',
        'It gives a striking detail about how well the strategy works.',
      ],
      answer: 'D',
      explanation: "The bold sentence shows how long the sleep can last. It strengthens the first sentence and doesn't question it.",
    },
    {
      skill: SKILLS.p,
      prompt: md`My grandmother kept bees, and she spoke to them every evening. I used to laugh at this. Now that the hives are mine, I find myself telling them about the weather. I still do not think that they listen. I think that I do.

Which choice best states the main purpose of the text?`,
      choices: [
        'To explain the best way to look after several hives full of bees',
        'To show that bees can recognize the voice of the person who keeps them',
        'To describe how the narrator came to value a habit once thought silly',
        'To complain that the narrator has too little time to look after the bees',
      ],
      answer: 'C',
      explanation: 'The narrator once laughed at the habit and now shares it, and finds that it helps them to listen.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Zoos protect species that would otherwise disappear. Several animals alive today exist only because zoos bred them.

**Text 2**

Ecologist Hana Sato studied 40 species bred in zoos. Only a few were ever returned to the wild, mostly because their habitats were gone.

Based on the texts, how would Sato most likely respond to Text 1?`,
      choices: [
        'She would say that zoos have never managed to breed any rare animals.',
        'She would say that animals bred in zoos are healthier than wild animals.',
        'She would say that zoos should breed only the animals that visitors enjoy.',
        'She would say that breeding animals is not enough if their habitats are lost.',
      ],
      answer: 'D',
      explanation: "Sato found that most species couldn't return because their habitats were gone. She doesn't deny that zoos bred them.",
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Handwritten notes are better than typed ones. Writers must choose what matters, because they cannot write down every word.

**Text 2**

In one study, people who typed their notes remembered as much as people who wrote by hand, as long as they were told not to copy word for word.

Which choice best describes the relationship between the texts?`,
      choices: [
        'Text 2 suggests that choosing what to write matters more than the tool used.',
        'Text 2 proves that typed notes are always better than handwritten notes.',
        'Text 2 gives a second reason why handwritten notes are better to study.',
        'Text 2 argues that taking notes has no effect at all on what is remembered.',
      ],
      answer: 'A',
      explanation: 'Typing worked as well once people stopped copying. So the benefit in Text 1 comes from choosing, not from the pen.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

The city's old wall was built for defense. Its height and thickness would have stopped any army of the time.

**Text 2**

The wall had eleven gates and no towers. Records show that guards at the gates collected a fee on all goods that entered.

Based on the texts, how would the author of Text 2 most likely view the claim in Text 1?`,
      choices: [
        'As correct, since the guards at the gates were there to fight off an army',
        'As doubtful, since details of the wall suggest that it served to collect fees',
        'As doubtful, since the wall was not high or thick enough to stop an army',
        'As correct, since the records describe several attacks made on the city',
      ],
      answer: 'B',
      explanation: "Many gates, no towers and fees on goods point to trade rather than defense. Text 2 doesn't question the height.",
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Dogs understand what we say. My dog runs to the door whenever I say "walk".

**Text 2**

Researcher Piotr Nowak said the word "walk" to dogs in a flat voice, and few reacted. When he said "table" in a cheerful voice, many ran to the door.

Based on the texts, what would Nowak most likely say about the dog in Text 1?`,
      choices: [
        'It has probably learned more words than most other dogs have.',
        'It would run to the door even if its owner did not speak at all.',
        'It understands the word "table" better than the word "walk".',
        'It may be reacting to the tone of voice and not to the word.',
      ],
      answer: 'D',
      explanation: "In the study, tone mattered and the word didn't. The same could explain the dog in Text 1.",
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

The novel's sudden ending is its greatest flaw. Readers are left with questions that the author should have answered.

**Text 2**

A story that answers every question ends when the book is closed. The best novels send readers away still thinking.

How would the author of Text 2 most likely respond to the criticism in Text 1?`,
      choices: [
        'By suggesting that unanswered questions can be a strength of a novel',
        'By agreeing that authors have a duty to answer all of the questions',
        'By pointing out that most readers never finish the novels they begin',
        'By arguing that the novel in Text 1 does answer all of its questions',
      ],
      answer: 'A',
      explanation: 'Text 2 praises books that keep readers thinking, so what Text 1 calls a flaw could be a strength.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Lake Orrin is shrinking because the climate has become drier. Rainfall in the area has dropped by 5 percent since 1980.

**Text 2**

Since 1980, farms have tripled the amount of water that they take from the rivers that feed Lake Orrin. The lake has lost 40 percent of its volume.

Based on the texts, what would the author of Text 2 most likely say about the explanation in Text 1?`,
      choices: [
        'It is wrong to say that Lake Orrin has become any smaller since 1980.',
        'It gives too much attention to the amount of water that is used by farms.',
        'It overlooks a cause that may matter more than the small drop in rainfall.',
        'It is correct, because rainfall explains nearly all of the change in volume.',
      ],
      answer: 'C',
      explanation: 'Text 2 points to a large increase in water taken by farms. A 5 percent drop in rain seems small beside a 40 percent loss.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Early humans crossed the strait on purpose. A journey of that length requires a boat, a plan and a group of people.

**Text 2**

After a large storm in 2004, several people were carried across the same strait on a mat of floating plants. They survived for eight days.

How does the event in Text 2 relate to the claim in Text 1?`,
      choices: [
        'It confirms that early humans had boats that could survive large storms.',
        'It suggests that the strait was much narrower at the time of early humans.',
        'It suggests that early humans could have crossed the strait by accident.',
        'It confirms that the journey across the strait takes exactly eight days.',
      ],
      answer: 'C',
      explanation: 'People crossed without a boat or a plan, so a crossing by early humans might not have been on purpose.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Children who play chess do better in mathematics. Schools should therefore teach chess to everyone.

**Text 2**

Students who choose to join chess clubs often already enjoy mathematics. When classes were chosen at random to learn chess, their mathematics scores did not change.

Based on the texts, the author of Text 2 would most likely agree with which statement about Text 1?`,
      choices: [
        'It is wrong that chess players do better in mathematics.',
        'It shows that random choice is not needed in a school study.',
        'It mistakes a link between chess and mathematics for a cause.',
        'It proves that schools should teach less mathematics.',
      ],
      answer: 'C',
      explanation: 'Text 2 explains the link by who chooses chess, and the random test showed no effect. It accepts that players do well.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Whales sing to attract mates. Only males sing, and they do so mostly in the breeding season.

**Text 2**

Recordings from feeding areas show male whales singing for hours far from the breeding season, when no females were nearby.

Which statement best describes how the recordings in Text 2 affect the explanation in Text 1?`,
      choices: [
        'They show that female whales sing as often as male whales in feeding areas.',
        'They prove that whales never sing in order to attract mates at any time of year.',
        'They suggest that attracting mates may not be the only reason for the songs.',
        'They confirm that whales sing mainly in the breeding season and not at other times.',
      ],
      answer: 'C',
      explanation: "Singing with no females nearby needs another explanation. It doesn't rule out mating as one reason.",
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Translation software will soon replace human translators. It is faster and cheaper, and it improves every year.

**Text 2**

Software handles weather reports and manuals well. But a joke or a poem depends on sound, history and double meanings, which software still misses.

On which point would the authors of both texts most likely agree?`,
      choices: [
        'Software will soon be able to translate poems well.',
        'Human translators are no longer needed for any text.',
        'Jokes are easier to translate than weather reports.',
        'Software can be useful for some kinds of translation.',
      ],
      answer: 'D',
      explanation: 'Text 1 praises software in general, and Text 2 says that it handles reports and manuals well. Only Text 2 discusses its limits.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

Cities should plant as many trees as possible. Trees cool the streets and clean the air.

**Text 2**

Of the 10,000 trees that one city planted in 2015, half had died by 2020, since no money had been set aside to water them.

What would the author of Text 2 most likely add to the recommendation in Text 1?`,
      choices: [
        'Cities should also plan and pay for the care of the trees.',
        'Cities should plant trees only in places without streets.',
        'Trees do not cool the streets as much as people believe.',
        "Planting trees is always a waste of a city's money.",
      ],
      answer: 'A',
      explanation: 'The trees died from lack of care. The author would add a plan for care, not reject planting.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

We sleep in order to rest the body. After a day of hard physical work, people sleep more deeply.

**Text 2**

People who spend the day in bed still need almost as much sleep as usual. Without it, they struggle to remember what they learned.

Based on the texts, how would the author of Text 2 most likely respond to the explanation in Text 1?`,
      choices: [
        'By arguing that physical work has no effect on how deeply people sleep',
        'By arguing that people who rest all day do not need to sleep at night',
        'By arguing that sleep also does something important for the brain',
        'By arguing that people learn more when they spend the day in bed',
      ],
      answer: 'C',
      explanation: 'People who have rested all day still need sleep, and without it memory suffers. So sleep does more than rest the body.',
    },
    {
      skill: SKILLS.x,
      prompt: md`**Text 1**

The villagers left the valley because the soil had become poor. Their last harvests were small.

**Text 2**

Pollen from the valley shows that crops were growing well until the year the villagers left. In the same year, a new trade road opened on the coast.

Which choice best describes the relationship between the texts?`,
      choices: [
        'Text 2 offers further evidence that the soil of the valley had become poor.',
        'Text 2 accepts the explanation in Text 1 but gives a different date for it.',
        'Text 2 describes what happened to the villagers after they reached the coast.',
        'Text 2 offers evidence against the explanation in Text 1 and hints at another.',
      ],
      answer: 'D',
      explanation: 'The pollen shows healthy crops, against Text 1. The new road suggests that trade drew people away.',
    },
  ],
};
