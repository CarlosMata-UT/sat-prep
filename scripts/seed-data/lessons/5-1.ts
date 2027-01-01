import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Central Ideas and Details';

export const lesson5_1: SeedModule = {
  title: '5.1 Central ideas and details',
  body: md`## What you will learn

Some questions ask what a text is mostly about. Others ask about one fact in it. Both reward careful reading and punish guessing from memory. In this lesson you will learn to put a whole text into one short sentence and use that sentence to judge the choices.

By the end of this lesson you will be able to:

- find the main idea of a short text
- answer detail questions by pointing to the exact words
- recognize the four kinds of wrong answer

### The idea

A **topic** is a word or phrase: "city bees". A **main idea** is a full sentence about the topic: "Bees can do well in cities because many kinds of flowers grow there."

Every other sentence in the text is there to help the main idea. It gives an example, a reason, a problem or some background. If a choice covers only one of these helpers, it isn't the main idea.

### Where to look

SAT texts are short, so the main idea usually sits in one of three places:

- **After a turn.** Words like *but*, *yet*, *however* and *in fact* often come just before the author's real point.
- **In the last sentence**, when the text builds up to a conclusion.
- **In the first sentence**, when the rest gives examples.

### Step by step

1. **Read the question first**, so you know whether you need the main idea or a detail.
2. **Read the whole text**, even if you think you have found the answer.
3. **Say it yourself.** Cover the choices and finish this sentence: "The author mainly wants me to know that…"
4. **Match** your sentence with a choice. The words will differ, but the meaning should be the same.
5. **Check every part** of the choice against the text. One wrong word makes the whole choice wrong.

### Worked example 1: a main idea after a turn

*Many people picture deserts as empty. Walk across one at noon, and you may indeed see nothing move. But after sunset, mice leave their burrows, owls begin to hunt, and flowers that stay closed all day open for moths. The desert is not empty. It simply keeps different hours.*

1. The turn is the word *But*.
2. Say it yourself: "Deserts are full of life, but the life is active at night."
3. Now judge some choices:
   - "Desert flowers open at night so that moths can visit them." True, but it is only **one example**.
   - "Deserts are empty at noon because of the heat." The text never mentions heat as a reason.
   - "Deserts have more animals than other places." No comparison is made.
   - "Deserts seem lifeless by day but are active at night." This matches.

### The four kinds of wrong answer

- **Too narrow:** true, but covers only one detail.
- **Too broad or too strong:** uses words like *all*, *never*, *most important* or *proves*.
- **Not in the text:** sounds sensible, and may even be true, but the text doesn't say it.
- **Twisted:** uses words from the text but changes who did what, or reverses the meaning.

### Worked example 2: a detail question

*When engineer Paulo Reis designed the footbridge, he first drew it in steel. The town council liked the plan but worried about rust from the sea air. Reis changed the main beams to wood from a nearby forest, and he kept steel only for the joints.*

*According to the text, why did Reis change the main beams to wood?*

1. Find the change in the text: "Reis changed the main beams to wood".
2. Read the sentence **before** it. The council "worried about rust from the sea air".
3. The answer must say that sea air could cause rust.

A tempting wrong answer is "because the wood came from nearby". The text says that the wood was from nearby, but it doesn't say that this was the **reason**.

### Worked example 3: a story or poem

Literary texts often show a feeling without naming it.

*Ines had packed the blue coat, unpacked it, and packed it again. The taxi was not due for an hour. She stood at the window and counted the cars.*

Ask: what is happening, and how does the person feel? Ines is about to leave and can't settle. A good main idea is: "Ines is restless as she waits to leave." Don't choose an answer that invents a story, such as "Ines is running away from home."

### Worked example 4: a harder text

*Historians once treated the recipe book as a simple record of what a family ate. Lena Fischer disagrees. Many of the dishes in the books she studies need sugar and spices that the families could never have afforded. In her view, people copied these recipes the way people today save pictures of distant beaches.*

1. The text moves from an **old view** to a **new view**. The main idea belongs to the new view.
2. The last sentence uses a comparison. People who save pictures of beaches are **dreaming** about them.
3. So: "Fischer argues that old recipe books may show what families wished for rather than what they ate."

A choice that says "recipe books record what families ate" gives the view that Fischer **rejects**.

### Common traps

- **Choosing a true sentence that isn't the main point.**
- **Using what you already know** about the subject. Only the text counts.
- **Stopping at the old view** when the author goes on to disagree.
- **Falling for familiar words.** Wrong answers often copy more words from the text than right ones do.

### Try it yourself

*For years, the small museum lost visitors. Its director tried new paintings and lower prices, and nothing helped. Then she opened the workshop at the back, where visitors could watch old frames being repaired. Within a year, more people came to see the repairs than the paintings.*

1. What is the main idea, in your own words?
2. Is "The museum lowered its prices" the main idea? Why or why not?
3. According to the text, what did visitors watch in the workshop?

**Answers**

1. Something like: "A struggling museum drew visitors by letting them watch repair work."
2. No. It is a true detail, but it is too narrow, and it didn't solve the problem.
3. They watched old frames being repaired.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Information and ideas', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b:foundations-information-and-ideas' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`City gardens are often praised for their vegetables, but a garden plot may produce only a few bags of food a year. Ask gardeners why they keep coming, and most talk about something else: the neighbor who shared a tool, the children who learned to plant beans, the bench where people stop to talk.

Which choice best states the main idea of the text?`,
      choices: [
        'City gardens should be made to grow more vegetables so that they can feed whole neighborhoods.',
        'City gardens may matter more for the connections they create than for the food they grow.',
        'Children who visit city gardens learn to plant beans more easily than adults do.',
        'Most gardeners stop coming because their plots produce only a few bags of food each year.',
      ],
      answer: 'B',
      explanation: 'The turn after "but" moves from food to people. The examples of the neighbor, the children and the bench all describe connections.',
    },
    {
      skill: SKILL,
      prompt: md`The first bicycles had no pedals. Riders sat on a wooden frame and pushed along the ground with their feet. Going downhill was quick, but going uphill was hard work, and shoes wore out fast. Pedals, added decades later, finally let riders keep their feet off the road.

According to the text, what was one problem with the first bicycles?`,
      choices: [
        'Their wooden frames broke on steep hills.',
        'Their pedals were difficult to push uphill.',
        "Riding them wore out people's shoes quickly.",
        'They could not be ridden downhill.',
      ],
      answer: 'C',
      explanation: 'The text says that "shoes wore out fast". The first bicycles had no pedals, and going downhill was quick.',
    },
    {
      skill: SKILL,
      prompt: md`Octopuses can squeeze through gaps no wider than a coin. They manage this because they have no bones. The only hard part of an octopus's body is its beak, so any opening that lets the beak through will let the whole animal through.

According to the text, what determines the smallest opening an octopus can pass through?`,
      choices: [
        'The length of its arms',
        'The strength of its muscles',
        'The number of its bones',
        'The size of its beak',
      ],
      answer: 'D',
      explanation: 'The text says that any opening that lets the beak through will let the whole animal through.',
    },
    {
      skill: SKILL,
      prompt: md`Architect Rosa Delgado begins each school project by spending a week in the old building. She notes where students gather, which stairs are crowded, and which corners stay empty. Only then does she start to draw. "The building already tells you what it should have been," she says.

Which choice best states the main idea of the text?`,
      choices: [
        'Delgado believes that old school buildings are better than new ones.',
        'Delgado prefers to design stairs and corners before the rest of a school.',
        'Delgado asks students to draw the schools they would like to have before she begins.',
        'Delgado bases her school designs on how students use the existing building.',
      ],
      answer: 'D',
      explanation: "She watches how the old building is used first and designs afterward. The text doesn't say that old buildings are better or that students draw.",
    },
    {
      skill: SKILL,
      prompt: md`Honey can last for centuries without spoiling. It contains very little water, and bacteria need water to grow. Honey is also slightly acidic, which makes it an even harder place for bacteria to live.

Which choice best states the main idea of the text?`,
      choices: [
        'Honey is healthier than most other foods because it is slightly acidic.',
        'Honey should be stored in dry places so that bacteria cannot grow.',
        'Honey becomes more acidic as it gets older and loses water.',
        'Honey lasts a long time because bacteria cannot easily live in it.',
      ],
      answer: 'D',
      explanation: "Both reasons, the lack of water and the acid, explain why bacteria don't grow and so why honey lasts.",
    },
    {
      skill: SKILL,
      prompt: md`The letter had been on the table since morning. Tomas walked around it, washed a clean cup, and straightened a picture that was already straight. He knew his brother's handwriting. He told himself he would open it after lunch.

Which choice best states the main idea of the text?`,
      choices: [
        'Tomas is putting off reading a letter from his brother.',
        'Tomas is angry that his brother has written to him again.',
        'Tomas is too busy with housework to notice a letter.',
        'Tomas has decided to throw away a letter without reading it.',
      ],
      answer: 'A',
      explanation: "He does unnecessary tasks, such as washing a clean cup, to avoid the letter. The text doesn't show anger, and he plans to open it later.",
    },
    {
      skill: SKILL,
      prompt: md`Scientists long believed that trees in a forest mainly compete for light and water. Research by ecologist Amara Nwosu gives a fuller picture. Through fungi that connect their roots, older trees in her study area passed sugars to young trees growing in deep shade.

Which choice best states the main idea of the text?`,
      choices: [
        "Nwosu's research suggests that trees may support one another as well as compete.",
        "Nwosu's research shows that trees in a forest do not really compete for light and water.",
        "Nwosu's research proves that young trees grow faster in deep shade.",
        "Nwosu's research suggests that fungi harm the roots of older trees.",
      ],
      answer: 'A',
      explanation: '"A fuller picture" means adding to the old belief, not replacing it. The sugars passed to young trees are a form of support.',
    },
    {
      skill: SKILL,
      prompt: md`A typical movie has 24 pictures per second. Early animators drew a new picture for every one of them. To save time, many studios later began to hold each drawing for two pictures. Viewers rarely noticed, and the work was cut in half.

According to the text, why did studios begin to hold each drawing for two pictures?`,
      choices: [
        'To make the movement look smoother',
        'To reduce the amount of drawing needed',
        'To make their movies twice as long',
        'To help viewers notice each drawing',
      ],
      answer: 'B',
      explanation: 'The text says "To save time" and adds that "the work was cut in half".',
    },
    {
      skill: SKILL,
      prompt: md`Most maps place north at the top, and many people assume this is natural. It is not. Some older maps put east at the top, toward the rising sun, and others put south there. The choice of north became common only after printed maps spread widely.

Which choice best states the main idea of the text?`,
      choices: [
        'Placing north at the top of maps is a custom rather than a necessity.',
        'Maps with east at the top are more accurate than maps that have north at the top.',
        'Printed maps were the first maps to show where the sun rises.',
        'People today find it difficult to read maps with south at the top.',
      ],
      answer: 'A',
      explanation: "The main point is that north at the top isn't natural. The older maps are examples that support this point.",
    },
    {
      skill: SKILL,
      prompt: md`When the river froze, the village changed shape. Paths that had ended at the water now ran straight across it. Cousins who met twice a summer met twice a week. Old Brandt, who sold bread on one bank, sold it on both.

Which choice best states the main idea of the text?`,
      choices: [
        'The frozen river made it dangerous to travel between villages.',
        'Winter was the hardest season of the year for the people who sold bread in the village.',
        'The frozen river brought the two sides of the village closer together.',
        'The villagers wished that the river would stay frozen all year.',
      ],
      answer: 'C',
      explanation: 'The paths, the cousins and the bread seller all show the two banks being joined. Nothing in the text mentions danger, hardship or a wish.',
    },
    {
      skill: SKILL,
      prompt: md`Economist Farid Haddad studied 40 small shops that began to open on Sundays. Total weekly sales barely changed. Customers who came on Sunday simply bought less on Saturday and Monday. The shops' costs, however, went up, because staff had to be paid for the extra day.

According to the text, what happened when the shops opened on Sundays?`,
      choices: [
        'Customers spread about the same spending over more days.',
        'Customers spent much more money each week.',
        'The shops paid their staff less on other days.',
        'The shops lost most of their Saturday customers.',
      ],
      answer: 'A',
      explanation: 'Weekly sales barely changed, and Sunday customers bought less on Saturday and Monday. So the same spending was spread over more days.',
    },
    {
      skill: SKILL,
      prompt: md`A violin made of a new material may sound excellent on its first day. Wooden violins are different. Many players say that a wooden violin "opens up" after years of playing. Whether the wood truly changes, or the player simply learns how to use it, is still debated.

Which choice best states the main idea of the text?`,
      choices: [
        'Violins made of new materials are better than wooden violins.',
        'Players disagree about why wooden violins seem to improve.',
        'Scientists have shown that wood changes when a violin is played.',
        'Players should avoid wooden violins until they have been used for years.',
      ],
      answer: 'B',
      explanation: "The text reports what players say and ends with a debate between two explanations. It doesn't settle the question or recommend a violin.",
    },
    {
      skill: SKILL,
      prompt: md`To find out how ants measure distance, researchers glued tiny stilts to the legs of some ants after the ants had walked from their nest to food. On the way home, these ants walked too far and passed the nest. Ants with normal legs stopped at the right place.

What does the text most strongly suggest about ants?`,
      choices: [
        'They find their way home by following a smell.',
        'They judge distance by the number of steps they take.',
        'They walk more slowly when their legs are longer.',
        'They forget where their nest is after finding food.',
      ],
      answer: 'B',
      explanation: 'Ants with longer legs took the usual number of steps, but each step was longer, so they went too far. That fits with counting steps.',
    },
    {
      skill: SKILL,
      prompt: md`Poet Ewa Lis revised one poem for eleven years. The first version had sixty lines. The last had nine. When a student asked where the other lines had gone, Lis answered that they were all still there, holding up the nine.

Which choice best states the main idea of the text?`,
      choices: [
        'Lis regretted cutting most of the lines from her poem.',
        'Lis believed that short poems are easier to write than long ones.',
        'Lis felt that the lines she cut had helped create the final poem.',
        'Lis wanted each of her students to write a poem of exactly nine lines.',
      ],
      answer: 'C',
      explanation: "The lines \"holding up the nine\" are gone from the page but still support the poem. Eleven years of work also shows that the short version wasn't easy.",
    },
    {
      skill: SKILL,
      prompt: md`Many of the world's languages are spoken by fewer than a thousand people. Recordings can save their words, but linguist Siaosi Tau argues that a recording alone is like a pressed flower: the shape remains, but the life is gone. He puts most of his effort into helping grandparents and children talk to one another.

Based on the text, what does Tau consider most important?`,
      choices: [
        'Making clear recordings of every word in a language',
        'Teaching rare languages to students around the world',
        'Having people continue to use a language with each other',
        "Studying why some of the world's languages have so few speakers",
      ],
      answer: 'C',
      explanation: 'He compares a recording to a dead flower and spends most of his effort on conversation between grandparents and children.',
    },
    {
      skill: SKILL,
      prompt: md`The wind turbine was supposed to be the quiet part of the plan. Engineers had worried about its cost, its height, and its effect on birds. No one had asked how it would sound at two in the morning in a valley where nothing else made noise. Within a month of its opening, the town had received ninety complaints.

Which choice best states the main idea of the text?`,
      choices: [
        'The wind turbine cost more money than the engineers had first expected.',
        'Residents of the valley were opposed to the turbine before it was built.',
        'The planners failed to consider a problem that turned out to matter to residents.',
        'The engineers ignored the effect that the turbine might have on birds.',
      ],
      answer: 'C',
      explanation: '"No one had asked how it would sound" is the point, and the complaints show that it mattered. The engineers did think about birds and cost.',
    },
    {
      skill: SKILL,
      prompt: md`Salt was once so valuable that armies were paid partly in it, or so the popular story goes. Historian Jonas Weil has searched for records of such payments and found none. What he did find were records of money given to soldiers so that they could buy salt.

Which choice best states the main idea of the text?`,
      choices: [
        "Weil's research proves that salt had little value in the past.",
        'Soldiers in the past often refused to accept salt as part of their payment.',
        'Armies in the past kept careful records of the salt they used.',
        "Weil's research casts doubt on a popular story about soldiers and salt.",
      ],
      answer: 'D',
      explanation: 'Weil found no records that match the popular story. He found that soldiers were given money to buy salt, which means that salt did have value.',
    },
    {
      skill: SKILL,
      prompt: md`Some birds that live on islands without predators have lost the ability to fly. Flying uses a great deal of energy, and wings need large muscles. Where there is nothing to escape from, a bird that spends less energy on wings has more left for finding food and raising young.

According to the text, why might losing the ability to fly help some island birds?`,
      choices: [
        'It leaves them more energy for other activities.',
        'It makes it harder for predators to find them.',
        'It allows them to develop larger muscles.',
        'It encourages them to move to other islands.',
      ],
      answer: 'A',
      explanation: 'The text says that a bird that spends less energy on wings has more left for food and young. These islands have no predators.',
    },
    {
      skill: SKILL,
      prompt: md`In his diary, the young explorer wrote of storms, hunger, and a broken mast. In letters home, he wrote that the weather was "lively", the food "simple", and the ship "in need of small repairs".

Which choice best states the main idea of the text?`,
      choices: [
        "The explorer's diary was less honest than his letters.",
        'The explorer forgot many of the details of his trip when he wrote in his diary.',
        'The explorer enjoyed storms more than his family expected.',
        'The explorer hid the difficulties of his trip from his family.',
      ],
      answer: 'D',
      explanation: 'The same three problems appear in both places, but the letters describe them in much milder words.',
    },
    {
      skill: SKILL,
      prompt: md`Designers often remove features to make a product simpler. But when Yuki Mori's team removed the progress bar from a slow app, users complained that it had become slower. It had not. Without the bar, people no longer knew how long they would wait, and the same twenty seconds felt longer.

Which choice best states the main idea of the text?`,
      choices: [
        'Removing a feature always makes a product harder to use than it was before the feature was taken out.',
        'Removing a feature can change how people experience a product, even if its speed stays the same.',
        "Mori's team made the app slower by removing the progress bar.",
        'Most users prefer apps that have a large number of features.',
      ],
      answer: 'B',
      explanation: "The app's speed didn't change, but people felt the wait as longer. The word \"always\" makes choice A too strong.",
      formerExplanation: "The app's speed didn't change, but people felt the wait as longer. The word \"always\" makes the second choice too strong.",
    },
  ],
};
