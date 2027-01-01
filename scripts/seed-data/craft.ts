import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Words in Context';
const SKILL_2 = 'Text Structure and Purpose';
const SKILL_3 = 'Cross-Text Connections';

export const craftModule: SeedModule = {
  title: '6.4 Review: Vocabulary, structure and paired texts',
  formerTitle: 'Vocabulary, structure and paired texts',
  body: md`## What you will learn

These questions ask **how** a text works, not only what it says. You will choose precise words, describe how a passage is built, and compare two authors.

## Part 1: Words in context

### 1. Predict before you look

Most of these questions leave a blank. Do not start by trying each choice in the blank, because several may sound fine.

1. Read the whole text and find the **clue**: the words that show what the blank must mean.
2. Say your own simple word for the blank.
3. Pick the choice closest to your word.

**Worked example.** *The recipe looked ______, with forty steps and three days of preparation, so most cooks never tried it.*

- **Clue:** "forty steps", "three days", "most cooks never tried it"
- **My word:** difficult
- **Best match:** *daunting* (seeming difficult enough to discourage people)

### 2. Signals that point to the meaning

- **Same direction** (*and*, *because*, a colon, a dash): the blank agrees with the clue.
- **Opposite direction** (*but*, *although*, *despite*, *once ... now*): the blank is the reverse of the clue.
- **Definition nearby:** the text often explains the word right after it.

*Although critics called the plan reckless, its author was in fact quite ______.* "Although" and "in fact" flip the meaning, so the blank is the opposite of reckless: *cautious*.

### 3. When you do not know a word

- **Use word parts.** *Bene-* is good, *mal-* is bad, *in-* or *im-* often means not, *-cred-* is believe, *-voc-* is voice or call.
- **Decide whether the blank is positive or negative**, then cross out choices that do not match.
- **Do not avoid a word only because it is new to you.** If the three words you know are wrong, choose the fourth.

### 4. Common words with a second meaning

Some questions ask what a word means *as it is used in the text*. The answer is often **not** the most common meaning. *Novel* can mean new, *qualify* can mean limit, *check* can mean hold back, and *arrest* can mean stop. Put each choice back into the sentence and see which keeps its meaning.

### 5. Words worth knowing

- **Support:** corroborate, substantiate, bolster, validate
- **Weaken:** undermine, refute, contradict, dispute
- **Lessen:** mitigate, alleviate, diminish, curtail
- **Cause or encourage:** foster, prompt, elicit, spur
- **Unclear:** ambiguous, obscure, cryptic, elusive
- **Lasting a short time:** fleeting, transient, ephemeral
- **Common everywhere:** ubiquitous, prevalent, widespread

## Part 2: Structure and purpose

### 6. Main purpose

Purpose means **why the author wrote it**. Start with the verb: is the author *describing*, *arguing*, *comparing*, *questioning* or *explaining*? If the choice's verb is wrong, the choice is wrong, even when the topic is right.

### 7. Overall structure

Give each sentence a label of two or three words. Then read your labels in order.

**Worked example**

*Sea stars were once thought to move slowly because they had no brain to coordinate their feet. In 2019, a team filmed sea stars walking over glass. The footage showed the feet working together without any central signal.*

- Sentence 1: old belief
- Sentence 2: what the team did
- Sentence 3: what they found

**Structure:** it presents an earlier belief, then describes research that gives a new explanation.

Check **every part** of a choice. Many wrong choices get the first half right and the second half wrong.

### 8. The job of one sentence

Read the sentence **before** and **after** the marked one. Then ask what would be missing without it. Common jobs are:

- giving an example of a claim
- explaining a cause
- raising an objection
- limiting a claim made earlier
- setting a scene or a mood

A choice can be a true statement about the text and still be wrong, because it describes a **different** sentence.

## Part 3: Paired texts

### 9. A four-step method

1. Read Text 1. Say its main claim in one short sentence.
2. Read Text 2. Do the same.
3. Name the relationship: do they **agree**, **disagree**, or **agree in part**?
4. Read the question and predict the answer before you look at the choices.

**Questions about one author's response.** You may be asked how the author of Text 2 would respond to a claim in Text 1. The answer must rest on something that Text 2 **actually says**.

**Watch the strength of the words.** Authors rarely say another view is *completely wrong*. More often one adds a condition, points out missing evidence, or offers another explanation.

### Common traps

- Picking a word that fits the topic but not the clue
- Choosing a structure that is only half right
- Giving Text 2's opinion to the author of Text 1
- Choosing extreme words, such as *proves*, *always* or *entirely*, without support

### Before the quiz

1. What should you do before reading the vocabulary choices? *(Predict your own word)*
2. What does *mitigate* mean? *(Make less severe)*
3. Two authors agree on a fact but explain it differently. Do they agree? *(In part)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Reading and Writing', url: 'https://www.khanacademy.org/test-prep/sat-reading-and-writing' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: md`The cave paintings had survived for thousands of years, but they proved surprisingly ______: within months of the cave's opening, moisture from visitors' breath had begun to fade them.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'ancient',
        'fragile',
        'colorful',
        'popular',
      ],
      answer: 'B',
      explanation: 'The word "but" and the fading that follows show that the paintings were easily damaged. "Fragile" means easily damaged. The paintings are also ancient, but that would not be surprising here.',
    },
    {
      skill: SKILL_1,
      prompt: md`Residents had expected the new highway to ______ traffic in the town center. Instead, more cars than ever now crowd its narrow streets.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'alleviate',
        'document',
        'intensify',
        'resemble',
      ],
      answer: 'A',
      explanation: '"Instead" shows that the opposite of the expectation happened. Traffic got worse, so residents expected it to get better. "Alleviate" means to make less severe.',
    },
    {
      skill: SKILL_1,
      prompt: md`The two witnesses had never met, yet their descriptions of the event matched in every detail. For the investigators, the second account served to ______ the first.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'contradict',
        'corroborate',
        'replace',
        'simplify',
      ],
      answer: 'B',
      explanation: 'The accounts matched, so the second supports the first. "Corroborate" means to support with more evidence.',
    },
    {
      skill: SKILL_1,
      prompt: md`In her early years as a composer, Ilse Brandt was anything but ______: she threw away most of her pieces before anyone could hear them and spoke of the rest with embarrassment.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'industrious',
        'critical',
        'self-assured',
        'reserved',
      ],
      answer: 'C',
      explanation: '"Anything but" reverses the meaning. She was embarrassed by her work, so she was the opposite of confident. "Critical" describes how she did act, so it does not work after "anything but".',
    },
    {
      skill: SKILL_1,
      prompt: md`The blossoms of the night-blooming cactus are ______: they open after sunset and wither before the next morning.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'abundant',
        'fragrant',
        'resilient',
        'ephemeral',
      ],
      answer: 'D',
      explanation: 'The words after the colon explain the blank. The flowers last only one night, and "ephemeral" means lasting a very short time.',
    },
    {
      skill: SKILL_1,
      prompt: md`The mayor's statement was deliberately ______. Supporters of the stadium heard a promise to build it, while opponents heard a promise to look for another site.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'persuasive',
        'brief',
        'ambiguous',
        'sincere',
      ],
      answer: 'C',
      explanation: 'The two groups understood the same statement in opposite ways. "Ambiguous" means having more than one possible meaning.',
    },
    {
      skill: SKILL_1,
      prompt: md`The following text is from an original short story.

*Mr. Adeyemi rarely praised his apprentices. When he examined Tomas's finished chair, he turned it over twice, ran his thumb along each joint, and gave a **measured** nod. Tomas knew better than to expect more.*

As used in the text, what does the word "measured" most nearly mean?`,
      choices: [
        'Calculated in inches',
        'Restrained',
        'Rhythmic',
        'Reluctant to look',
      ],
      answer: 'B',
      explanation: 'Mr. Adeyemi rarely gives praise, and Tomas does not expect more. The nod is controlled and limited, which is "restrained". The meaning about size is common, but it does not describe a nod.',
    },
    {
      skill: SKILL_1,
      prompt: md`Early reviewers dismissed the novel as a simple adventure story. Later scholars, however, have worked to ______ that view by pointing out the book's careful criticism of the shipping trade.

Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        'popularize',
        'summarize',
        'challenge',
        'preserve',
      ],
      answer: 'C',
      explanation: '"However" shows that the later scholars disagree with the early reviewers. They argue against the view, so they "challenge" it.',
    },
    {
      skill: SKILL_2,
      prompt: md`For years, gardeners were told to water their plants only in the early morning, because drops of water on leaves were said to act like tiny lenses and burn them in the midday sun. A group of physicists decided to test this idea. They placed drops on many kinds of leaves and measured how sunlight passed through them. On smooth leaves, the drops did not focus the light strongly enough to cause damage.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It presents a common belief and then explains why gardeners were right to accept it.',
        'It describes an experiment and then lists several problems with the methods that were used.',
        'It compares two methods of watering plants and then recommends one of them.',
        'It presents a common belief and then describes a test whose results cast doubt on it.',
      ],
      answer: 'D',
      explanation: 'The first sentence gives the belief that drops burn leaves. The rest describes a test, and its result goes against the belief for smooth leaves.',
    },
    {
      skill: SKILL_2,
      prompt: md`City planners often measure the success of a park by counting its visitors. But a count cannot show whether people stay for five minutes or five hours, or whether they come alone or meet their neighbors. A small park where the same thirty people talk every evening may do more for a community than a large one that thousands simply walk through. Planners should therefore look at how parks are used, not only at how many people enter them.

What is the main purpose of the text?`,
      choices: [
        'To argue that small parks usually attract more visitors than large parks do',
        'To explain how city planners count the visitors who enter a park each day',
        'To describe the activities that people most enjoy in parks',
        'To argue that counting visitors is not enough to judge the success of a park',
      ],
      answer: 'D',
      explanation: 'The author points out what a count misses and then says what planners should do instead. The small park is an example that supports this argument. The text never says that small parks get more visitors.',
    },
    {
      skill: SKILL_2,
      prompt: md`Octopuses can squeeze through gaps far smaller than their bodies. **Their only hard part is a small beak, so nearly any opening wider than the beak is wide enough.** Aquarium workers have learned to seal every pipe and lid, since a missing octopus may turn up in a neighboring tank.

Which choice best describes the function of the sentence in bold in the text as a whole?`,
      choices: [
        'It gives an example of an octopus escaping from a tank.',
        'It questions whether the claim in the previous sentence is true.',
        'It describes a problem that aquarium workers have solved.',
        'It explains the ability described in the previous sentence.',
      ],
      answer: 'D',
      explanation: 'The first sentence says that octopuses can fit through small gaps. The bold sentence tells why: almost nothing in the body is hard. The aquarium details come in the next sentence.',
    },
    {
      skill: SKILL_2,
      prompt: md`The following text is from an original short story.

*The letter had been on the kitchen table since Monday. Rosalind dusted around it. She set her cup beside it, never on it. On Thursday she moved it to the shelf by the window, and on Friday she moved it back.*

Which choice best describes the main purpose of the text?`,
      choices: [
        'To show that Rosalind is avoiding a letter that matters to her',
        'To show that Rosalind keeps an unusually tidy home',
        'To explain why the letter was sent to Rosalind',
        'To suggest that Rosalind has forgotten about the letter',
      ],
      answer: 'A',
      explanation: 'She handles the letter with care and keeps moving it but never opens it. That shows it is important to her and that she is putting it off. She clearly has not forgotten it.',
    },
    {
      skill: SKILL_2,
      prompt: md`Honey can last for years without spoiling. It contains very little water, and it is acidic enough to stop most bacteria from growing. **These protections depend, however, on a tight lid.** Honey left open slowly takes in moisture from the air, and once it holds enough water, it can begin to ferment.

Which choice best describes the function of the sentence in bold in the text as a whole?`,
      choices: [
        'It gives a second reason that honey does not spoil.',
        'It corrects a false statement about bacteria in honey.',
        'It places a condition on the claim made earlier in the text.',
        'It summarizes the information in the sentences that follow.',
      ],
      answer: 'C',
      explanation: 'The text first says that honey lasts for years. The bold sentence says that this is true only if the jar is closed. That is a condition, or limit, on the earlier claim.',
    },
    {
      skill: SKILL_2,
      prompt: md`Historian Noor Haddad studies shopping lists. Most of the lists she collects were never meant to be saved: they were found in coat pockets, used as bookmarks, or left between floorboards. Official records tell us what goods entered a city, Haddad notes, but a list shows what one household wanted on one particular day. Through hundreds of these scraps, she has traced how ordinary families changed their meals during times of shortage.

What is the main purpose of the text?`,
      choices: [
        'To explain why official records of goods entering a city are usually inaccurate',
        'To show how an ordinary type of document can be valuable to a historian',
        'To describe how families saved their shopping lists for the future',
        'To argue that historians should stop using official records',
      ],
      answer: 'B',
      explanation: 'The text explains what Haddad learns from lists that official records cannot show. It does not say that official records are wrong or should be ignored, and most of the lists were never meant to be saved.',
    },
    {
      skill: SKILL_2,
      prompt: md`Why do some birds sing before sunrise? One explanation is that the air is often still at dawn, so songs carry farther. Another is that it is too dark to look for food, which leaves birds free to sing. A third is that a strong song after a cold night shows other birds that the singer is healthy. Researchers have found some support for each idea, and more than one may be correct.

Which choice best describes the overall structure of the text?`,
      choices: [
        'It asks a question and then rejects each of the most common answers.',
        'It describes a problem and then explains how researchers solved it.',
        'It makes a claim about birds and then provides several examples that support the claim.',
        'It asks a question and then presents several possible answers without choosing one.',
      ],
      answer: 'D',
      explanation: 'The text opens with a question, gives three explanations, and ends by saying that more than one may be correct. It does not reject any of them.',
    },
    {
      skill: SKILL_3,
      prompt: md`**Text 1**

Homework helps students remember what they learn. When students practice a skill again at home, hours after the lesson, they strengthen their memory of it. Schools that cut homework take away this second chance to learn.

**Text 2**

The value of homework depends on what is assigned. Ten problems that a student already knows how to solve add little. A few well-chosen problems that make a student think back to earlier lessons can add a great deal.

Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 that homework helps students remember what they learn?`,
      choices: [
        'By saying that this is true of some homework but not all of it',
        'By saying that homework never helps students remember what they learn',
        'By saying that students should receive much more homework than they do now',
        'By saying that students remember more when they practice only at school',
      ],
      answer: 'A',
      explanation: 'Text 2 says that the value "depends on what is assigned". The author accepts that homework can help, but only if the problems are well chosen. That is partial agreement.',
    },
    {
      skill: SKILL_3,
      prompt: md`**Text 1**

The stone circles on the northern hills were built to follow the movements of the sun. Several of them have a gap that faces the point where the sun rises on the longest day of the year. This cannot be an accident.

**Text 2**

Archaeologist Petra Lindqvist measured all 48 stone circles on the northern hills. Five have a gap that faces the midsummer sunrise. The gaps in the others face in nearly every direction. With so many circles, Lindqvist notes, a few would be expected to face the sunrise by chance.

Based on the texts, how would Lindqvist (Text 2) most likely respond to the last sentence of Text 1?`,
      choices: [
        'She would agree, because most of the circles face the midsummer sunrise.',
        'She would say that none of the circles have a gap that faces the sunrise.',
        'She would say that chance could explain the few circles that face the sunrise.',
        'She would say that the circles were built to follow the moon instead of the sun.',
      ],
      answer: 'C',
      explanation: 'Text 1 says that the pattern "cannot be an accident". Lindqvist found that only 5 of 48 circles fit it and that a few would do so by chance. She does accept that five circles face the sunrise.',
    },
    {
      skill: SKILL_3,
      prompt: md`**Text 1**

Electric scooters are good for cities. Each scooter ride replaces a car trip, so streets become quieter and the air becomes cleaner.

**Text 2**

In a survey of 2,000 scooter riders, most said that without a scooter they would have walked or taken a bus. Only about a quarter said that they would have gone by car.

Based on the texts, the survey in Text 2 most directly challenges which claim in Text 1?`,
      choices: [
        'That each scooter ride replaces a car trip',
        'That car trips make city streets louder',
        'That car trips make city air less clean',
        'That people in cities ride electric scooters',
      ],
      answer: 'A',
      explanation: 'The survey is about what riders would have done without a scooter. Most would not have used a car, so most rides do not replace a car trip. The survey says nothing about noise or clean air.',
    },
    {
      skill: SKILL_3,
      prompt: md`**Text 1**

Translators should stay as close as possible to the words of the original. A reader who opens a translated novel wants to meet its author, not its translator. Every change made for the sake of smoothness puts another voice between them.

**Text 2**

A joke translated word for word is rarely funny. If the original made its readers laugh, a translation that leaves readers puzzled has not been faithful to it. Sometimes the words must change so that the effect can stay the same.

Which choice best describes a difference in how the two authors view a faithful translation?`,
      choices: [
        'The author of Text 1 stresses keeping the original words, while the author of Text 2 stresses keeping the original effect.',
        "The author of Text 1 stresses pleasing readers, while the author of Text 2 stresses following the author's exact words.",
        'The author of Text 1 believes that jokes cannot be translated, while the author of Text 2 believes that they can.',
        'The author of Text 1 thinks that translators should be better known, while the author of Text 2 thinks that they should not.',
      ],
      answer: 'A',
      explanation: 'Text 1 wants translators to stay close to "the words of the original". Text 2 says that the words may change "so that the effect can stay the same". The second choice switches the two authors.',
    },
    {
      skill: SKILL_3,
      prompt: md`**Text 1**

When wolves returned to the valley, the deer herds became smaller and young willow trees began to grow again along the streams. The wolves clearly brought the willows back.

**Text 2**

Willow growth depends on more than deer. In the same years that the wolves returned, the valley also had unusually wet summers, and willows grow quickly when their roots stay moist.

Based on the texts, the author of Text 2 would most likely say that Text 1 makes which mistake?`,
      choices: [
        'It wrongly claims that willows grow along streams.',
        "It ignores another possible cause of the willows' return.",
        'It exaggerates how many wolves returned to the valley.',
        'It fails to say whether deer eat other plants.',
      ],
      answer: 'B',
      explanation: 'Text 2 agrees that the wolves returned and the willows grew, but it points to wet summers as another cause. Text 1 credits the wolves alone.',
    },
  ],
};
