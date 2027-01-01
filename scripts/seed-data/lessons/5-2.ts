import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Command of Evidence';

export const lesson5_2: SeedModule = {
  title: '5.2 Command of evidence: texts',
  body: md`## What you will learn

These questions give you a **claim** and ask which piece of evidence supports it, weakens it or illustrates it. You don't have to decide whether the claim is true. You only have to decide which choice **connects** to it.

By the end of this lesson you will be able to:

- pull a claim apart into the pieces that must be proved
- choose evidence that supports or weakens a claim
- choose the quotation that fits a description

### The idea

Think of a claim as a bridge that needs support in certain places. Good evidence stands right under it. Weak evidence stands near it, on the same topic, but holds nothing up.

*Claim: Coffee grown in shade tastes sweeter than coffee grown in full sun.*

- "Shade-grown coffee is popular" is on the topic, but says nothing about taste.
- "Tasters who did not know which was which rated the shade-grown coffee as sweeter" tests the claim directly.

### Step by step

1. **Find the claim.** Look for "argues that", "hypothesizes that", "claims that" or "concludes that".
2. **Break it into pieces.** Who or what is it about? What is supposed to happen? Compared with what?
3. **Predict.** Finish this sentence: "If the claim is right, we should see…"
4. **Test each choice.** Does it touch **every** piece?
5. For **weaken** questions, flip step 3: "If the claim is wrong, we might see…"

### Worked example 1: support

*Biologist Nadia Karim claims that city blackbirds sing at a higher pitch than forest blackbirds so that they can be heard over traffic.*

1. The pieces: city and forest blackbirds, higher pitch, **because of traffic noise**.
2. Predict: birds should sing higher where or when traffic is louder.
3. Judge the choices:
   - "City blackbirds live longer than forest blackbirds." Wrong subject.
   - "City blackbirds sing at many times of day." Not about pitch.
   - "Blackbirds on busy city streets sing higher than those in quiet city parks." This touches the pitch **and** the noise. It is the best support.

Notice that the best evidence tests the **reason**, not just the difference.

### Worked example 2: weaken

*A café owner claims that customers stay longer because of the new chairs.*

To weaken a claim about a cause, look for **another cause**, or a case where the effect happened **without** the cause. "Customers began to stay longer two weeks before the chairs arrived" weakens it strongly. The chairs can't have caused something that had already started.

"Some customers dislike the color of the chairs" doesn't weaken it. People could dislike the color and still stay longer.

### Worked example 3: quotations

You may be given a description of a character or a poem, and four quotations. The right one **shows** exactly what the description says.

*In a story, Mr. Vale is presented as someone who pretends not to care about the garden but secretly loves it.*

You need **both** halves: pretending not to care, and caring.

- "The garden was the largest on the street." About the garden, not about him.
- "'Weeds, mostly,' he said, and moved his chair so that no one could step on the seedlings." He speaks as if it were nothing and then protects it. Both halves are there.
- "'I never liked gardening,' he said, and went inside." Only the first half.

### Two-part claims

Many hard questions hide two parts in one claim. Underline the word *and*, *but* or *even though*. Wrong answers often prove only one part.

### Worked example 4: a harder question

*A researcher hypothesizes that bees remember the **shape** of a flower and do not rely only on its color.*

1. To test shape, color must be taken out of the picture.
2. Predict: bees should still find the right flower when all the flowers are the **same color**.
3. So the best support is: "Bees trained on a star-shaped yellow flower chose yellow stars over yellow circles."

"Bees preferred yellow flowers to blue ones" is about color, which is the other explanation. It would not help.

### Common traps

- **Same topic, no connection.** Ask: "So what does this tell me about the claim?"
- **Only half of the claim.**
- **The opposite.** In a hurry, it is easy to choose evidence that weakens when you need support. Read the question again.
- **Judging whether the evidence is likely.** The question says "if true". Accept it and move on.

### Try it yourself

*Historian Omar Reyes claims that the town's market moved because the old square flooded too often.*

1. What would you expect to find if the claim is right?
2. Does "The new market was larger than the old one" support it?
3. What would weaken it?

**Answers**

1. Records of repeated floods in the old square before the move, or a note that gives floods as the reason.
2. No. It fits a different reason for moving: more space.
3. For example, a record showing that the old square flooded for the first time **after** the market had moved.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Information and ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-information-and-ideas' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`Marine biologist Lucia Ferro claims that a species of crab uses sound to find its way back to the reef.

Which finding, if true, would most directly support Ferro's claim?`,
      choices: [
        'Young crabs make up a large part of the food of reef fish.',
        'Young crabs swam toward speakers that played recorded reef sounds.',
        'Reefs in warm water are louder than reefs in cold water.',
        'Crabs that live on the reef are most active in the hours after sunset.',
      ],
      answer: 'B',
      explanation: 'If sound guides the crabs, they should move toward reef sounds even when no reef is there. That is what the speakers test.',
    },
    {
      skill: SKILL,
      prompt: md`A teacher claims that students remember new words better when they use them in conversation than when they only read them.

Which finding, if true, would most directly support the teacher's claim?`,
      choices: [
        'Students who read at home for an hour every day know more words in total than students who do not read at home.',
        'Students said that they enjoyed discussion more than reading.',
        'Students who used ten new words in discussion recalled more of them later than students who read the same words.',
        'Students recalled short words better than they recalled long words.',
      ],
      answer: 'C',
      explanation: 'The claim compares using words with only reading them. Only choice C compares those two groups and measures memory.',
      formerExplanation: 'The claim compares using words with only reading them. Only the first choice compares those two groups and measures memory.',
    },
    {
      skill: SKILL,
      prompt: md`An archaeologist argues that a group of small clay figures were children's toys rather than religious objects.

Which finding, if true, would most directly support the archaeologist's argument?`,
      choices: [
        'The figures were made from the same clay as the cooking pots in the village.',
        'Figures of a similar size and shape have been found at sites in many other countries.',
        'Some of the figures were painted in bright colors that have now faded.',
        "Many of the figures were found near children's shoes and show marks from being chewed.",
      ],
      answer: 'D',
      explanation: "Children's shoes and chewing marks connect the figures with children. The other findings fit both explanations.",
    },
    {
      skill: SKILL,
      prompt: md`A city official claims that adding bike lanes caused the number of bicycle accidents to fall.

Which finding, if true, would most directly weaken the official's claim?`,
      choices: [
        'Accidents fell by the same amount in nearby cities that did not add bike lanes.',
        'More people said that they felt safe when riding bicycles after the lanes were added.',
        'The bike lanes cost less to build than the city had planned.',
        'Most of the bike lanes were added in the center of the city.',
      ],
      answer: 'A',
      explanation: 'If accidents fell just as much without bike lanes, something else probably caused the change.',
    },
    {
      skill: SKILL,
      prompt: md`Psychologist Ben Oduya hypothesizes that people find waiting easier when they know how long the wait will be.

Which finding, if true, would most directly support Oduya's hypothesis?`,
      choices: [
        'Callers who waited for ten minutes reported more stress than callers who waited for two minutes.',
        'Most callers said that they would rather send a message than make a call.',
        'Callers who were told their waiting time reported less stress than callers who waited equally long without being told.',
        'Callers who were told how long they would have to wait asked longer and more detailed questions than the other callers did.',
      ],
      answer: 'C',
      explanation: 'The two groups waited equally long, so the only difference was knowing the time. That tests the hypothesis directly.',
    },
    {
      skill: SKILL,
      prompt: md`In a short story, the narrator presents Aunt Calla as generous but unwilling to be thanked.

Which quotation from the story most effectively illustrates the claim?`,
      choices: [
        '"She left the basket on the step, knocked once, and was around the corner before the door opened."',
        '"She had more money than anyone else on the street, and a tall gray house with eleven windows."',
        '"She thanked every one of us by name and shook our hands twice."',
        '"She counted the coins again and put them back in the drawer."',
      ],
      answer: 'A',
      explanation: "Leaving a basket shows generosity. Hurrying away before the door opens shows that she doesn't want to be thanked. Both parts of the claim are there.",
    },
    {
      skill: SKILL,
      prompt: md`Ecologist Mina Sato claims that the return of wolves to a valley helped young trees survive, because deer began to avoid the open riverbanks.

Which finding, if true, would most directly support Sato's claim?`,
      choices: [
        'After the wolves returned, young trees on the riverbanks grew taller, and fewer deer tracks were found there.',
        'After the wolves returned, the number of visitors who came to the valley to see them increased each year.',
        'Before the wolves returned, the valley had several kinds of trees.',
        'Wolves in the valley hunt deer more often in winter than in summer.',
      ],
      answer: 'A',
      explanation: 'The claim has two parts: young trees survived, and deer avoided the riverbanks. Only choice A covers both.',
      formerExplanation: 'The claim has two parts: young trees survived, and deer avoided the riverbanks. Only the first choice covers both.',
    },
    {
      skill: SKILL,
      prompt: md`A company claims that its workers get more done on days when they work from home.

Which finding, if true, would most directly weaken the company's claim?`,
      choices: [
        'Workers say that they prefer to work from home two days a week.',
        'Workers who live far from the office are the ones who work from home most often.',
        'Workers save their easiest tasks for the days when they work from home.',
        'Workers have fewer meetings on Fridays than on other days.',
      ],
      answer: 'C',
      explanation: "If home days contain the easiest tasks, finishing more tasks doesn't show that workers do better at home. The comparison isn't fair.",
    },
    {
      skill: SKILL,
      prompt: md`Linguist Petra Novak argues that the village's word for "bridge" was borrowed from traders and did not develop locally.

Which finding, if true, would most directly support Novak's argument?`,
      choices: [
        'The word first appears in village records just after the traders arrived, and it matches the word in their language.',
        'The village had two bridges, and both of them were made of stone.',
        'The word is easy for children in the village to pronounce.',
        'Village records show that the traders who used the bridge came more often in summer than in the winter months.',
      ],
      answer: 'A',
      explanation: "The timing and the match with the traders' language both point to borrowing.",
    },
    {
      skill: SKILL,
      prompt: md`In a poem, the speaker describes the sea as something that seems calm but cannot be trusted.

Which quotation from the poem most effectively illustrates the claim?`,
      choices: [
        '"The waves came in, the waves went out, / as they had done for a thousand years."',
        '"How loud it was! The cliffs themselves / were shaking in the spray."',
        '"I never saw a blue so deep, / nor wished so much to stay."',
        '"It smiled all morning, smooth as folded cloth, / and kept its hands behind its back."',
      ],
      answer: 'D',
      explanation: '"Smooth as folded cloth" shows calm. Hands hidden behind its back suggest that the sea is hiding something.',
    },
    {
      skill: SKILL,
      prompt: md`Researcher Diego Alvarez claims that crows can recognize individual human faces.

Which finding, if true, would most directly support Alvarez's claim?`,
      choices: [
        'Crows called in alarm whenever a large group of people, in any kind of clothes, came close to their nests.',
        'Crows called in alarm at a person who had once trapped them but not at other people in the same clothes.',
        'Crows in cities were less afraid of people than crows in forests were.',
        'Crows remembered where they had hidden food for several months.',
      ],
      answer: 'B',
      explanation: 'Everyone wore the same clothes, so the crows must have told the people apart by something else, such as their faces.',
    },
    {
      skill: SKILL,
      prompt: md`A student claims that the novel's hero changes from someone who follows orders into someone who makes his own decisions.

Which description of the novel's ending would best support the student's claim?`,
      choices: [
        "The hero reads the captain's order, folds it, and turns the ship toward the island he has chosen.",
        'The hero receives a medal from the captain for many years of service.',
        'The hero asks the captain what the crew should do next.',
        'The hero gathers the crew on the deck and tells them a long story about his childhood by the sea.',
      ],
      answer: 'A',
      explanation: 'He sets the order aside and chooses his own direction. That shows him making his own decision.',
    },
    {
      skill: SKILL,
      prompt: md`Food scientist Anneli Korhonen hypothesizes that bread made with a long, slow rise tastes better because of the time it takes, not because of the flour that is used.

Which finding, if true, would most directly support Korhonen's hypothesis?`,
      choices: [
        'Tasters preferred bread made with more expensive flour to bread made with cheap flour.',
        'Tasters preferred slow-rise bread to fast-rise bread made with the same flour.',
        'Slow-rise bread takes up to eighteen hours to make.',
        'Bakers who use a slow rise also tend to use better flour.',
      ],
      answer: 'B',
      explanation: 'Keeping the flour the same means that only the time differs. Choice D would leave both explanations open.',
      formerExplanation: 'Keeping the flour the same means that only the time differs. The last choice would leave both explanations open.',
    },
    {
      skill: SKILL,
      prompt: md`A historian claims that the painter Ilse Brandt was well known during her lifetime, although she was forgotten soon after her death.

Which finding, if true, would most directly support the historian's claim?`,
      choices: [
        'Newspapers today describe her as one of the best painters of her time.',
        'Her paintings were kept by her family after she died.',
        'Newspapers reviewed her shows every year until she died, but hardly mentioned her in the following decades.',
        'Few of her paintings were sold during the years when she was alive, and most of them have since been lost.',
      ],
      answer: 'C',
      explanation: 'The claim has two parts: known while alive, and forgotten afterward. The newspaper record supports both.',
    },
    {
      skill: SKILL,
      prompt: md`Some scientists claim that a certain frog's bright color warns predators that it is poisonous.

Which finding, if true, would most directly weaken the claim?`,
      choices: [
        'The bright frogs are smaller than most other frogs in the forest.',
        'The frogs are most active during the day.',
        'The frogs get their poison from the insects that they eat on the forest floor.',
        'Predators attack the bright frogs as often as they attack dull brown frogs.',
      ],
      answer: 'D',
      explanation: "If the color worked as a warning, predators would attack the bright frogs less often. Equal numbers of attacks suggest that it doesn't work.",
    },
    {
      skill: SKILL,
      prompt: md`Sociologist Grace Achebe argues that people are more likely to volunteer when someone they know asks them than when they see an advertisement.

Which finding, if true, would most directly support Achebe's argument?`,
      choices: [
        'Of 300 new volunteers, 220 said that they planned to continue for a year.',
        'Most organizations spend more money on advertisements than on training.',
        'In a survey of 300 people, those who volunteered reported having more friends than those who did not.',
        'Of 300 new volunteers, 220 said a friend had asked them, while 25 mentioned an advertisement.',
      ],
      answer: 'D',
      explanation: 'The claim compares being asked by someone they know with seeing an advertisement. Only choice D compares these two.',
      formerExplanation: 'The claim compares being asked by someone they know with seeing an advertisement. Only the first choice compares these two.',
    },
    {
      skill: SKILL,
      prompt: md`An engineer claims that the old bridge failed because of a weak type of steel and not because of heavy traffic.

Which finding, if true, would most directly support the engineer's claim?`,
      choices: [
        'Traffic on the old bridge had doubled in the ten years before it failed.',
        'Other bridges made of the same steel failed, even those with very little traffic.',
        'The bridge was painted every five years to protect it from rust.',
        'Newer bridges are designed to carry more traffic than older ones.',
      ],
      answer: 'B',
      explanation: 'Failure with little traffic points to the steel. Choice A would support the explanation that the engineer rejects.',
      formerExplanation: 'Failure with little traffic points to the steel. The second choice would support the explanation that the engineer rejects.',
    },
    {
      skill: SKILL,
      prompt: md`In an essay, a writer claims that her grandmother taught mainly by example rather than by explanation.

Which quotation from the essay most effectively illustrates the claim?`,
      choices: [
        '"She told me that dough must always rest for an hour, and she gave me three good reasons why."',
        '"Her kitchen was small and warm, and it smelled of oranges."',
        '"She had learned to bake from her own grandmother, long before the war."',
        '"She never told me how to fold the dough. She folded it slowly, twice, and handed me the bowl."',
      ],
      answer: 'D',
      explanation: 'The grandmother says nothing and shows the action instead. Choice A shows her explaining.',
      formerExplanation: 'The grandmother says nothing and shows the action instead. The second choice shows her explaining.',
    },
    {
      skill: SKILL,
      prompt: md`Researchers hypothesize that playing a musical instrument improves children's attention.

Which finding, if true, would most directly weaken the hypothesis?`,
      choices: [
        'Children who played an instrument practiced for about 30 minutes a day.',
        'Children who later chose to learn an instrument already had better attention before they began.',
        'Children who played the piano had better attention than children who did not play an instrument.',
        'Children said that learning an instrument was difficult at first.',
      ],
      answer: 'B',
      explanation: "If these children had better attention before they started, the instrument can't be what caused it. Choice C would support the hypothesis.",
      formerExplanation: "If these children had better attention before they started, the instrument can't be what caused it. The third choice would support the hypothesis.",
    },
    {
      skill: SKILL,
      prompt: md`Geologist Karim Aziz claims that the lake formed when a landslide blocked a river, and not when a glacier melted.

Which finding, if true, would most directly support Aziz's claim?`,
      choices: [
        'The water in the lake is very cold, even in the middle of summer.',
        'There are several other lakes in the same range of mountains.',
        'The dam at the end of the lake is made of broken rock that matches the cliff above it.',
        'The lake is deepest near its center and becomes shallow along its northern and southern shores.',
      ],
      answer: 'C',
      explanation: 'Rock that matches the cliff above suggests that it fell from there and blocked the river. The other facts fit either explanation.',
    },
  ],
};
