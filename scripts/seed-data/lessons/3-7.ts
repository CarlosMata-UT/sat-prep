import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Evaluating statistical claims: observational studies and experiments';

export const lesson3_7: SeedModule = {
  title: '3.7 Studies and claims',
  body: md`## What you will learn

"People who eat breakfast get better grades." Does breakfast **cause** better grades? Can we say this about **everyone**? These questions have almost no arithmetic. Two simple checks answer nearly all of them.

By the end of this lesson you will be able to:

- tell an experiment from an observational study
- decide whether a study can show cause and effect
- decide which group the results apply to
- spot a biased sample

### Two kinds of study

- **Observational study:** researchers watch, measure or ask. They don't change anything. A survey is an example.
- **Experiment:** researchers **give** something to people, or make them do something, and compare the results.

Ask: did the researchers decide who got what? If yes, it is an experiment.

### Check 1: who was selected, and how?

**Random selection** means that everyone in the population had the same chance of being in the study.

- With random selection, you can apply the results to **that whole population**.
- Without it, you can talk only about people like those in the study.

### Check 2: how were the groups made?

**Random assignment** means that chance decided who went in which group, for example with a coin flip.

- With random assignment, the groups start out similar. So a clear difference at the end was probably **caused** by the treatment.
- Without it, something else could explain the difference. You can say only that the two things are **associated**.

### Keep the two apart

- Random **selection** tells you **who** the results apply to.
- Random **assignment** tells you whether you can claim a **cause**.

A study can have both, one or neither.

### Step by step

1. Find the **population** that the sample came from. Look for "a random sample of…".
2. Were people **randomly selected** from it? If yes, apply the results to that population and **no further**.
3. Were people **randomly assigned** to groups? If yes, a cause is reasonable. If no, choose an answer that says "associated" or "tends to".
4. Cross out choices that say too much.

### Worked example 1: observational

*Researchers surveyed a random sample of 500 adults in Texas. Adults who owned dogs reported walking more than adults who did not. What can they conclude?*

1. Population: adults in Texas.
2. Randomly selected: yes, so the result applies to adults in Texas.
3. Randomly assigned: no. Nobody was given a dog by chance.

**Conclusion:** among adults in Texas, owning a dog is **associated** with walking more. They can't say that dogs cause it. Perhaps people who like walking are more likely to get a dog.

### Worked example 2: an experiment

*From 90 volunteers with headaches, half were randomly assigned to take a new medicine and half to take a pill with no medicine in it. The first group's headaches ended much sooner. What can they conclude?*

1. Randomly selected: no. These were volunteers.
2. Randomly assigned: yes.

**Conclusion:** the medicine probably **caused** headaches to end sooner **for people like these volunteers**. They can't claim that it works for all people with headaches.

### Worked example 3: both

*A school district randomly selected 200 of its 10th graders and randomly assigned half of them to a reading program. Their scores rose more than the other half's scores.*

Both checks pass. The program probably caused the improvement, and the result applies to **10th graders in that district**. It still doesn't cover 9th graders or other districts.

### Biased samples

A sample is **biased** if the way it was chosen favors some kinds of people.

### Worked example 4

*To find out how many city residents like the library, a worker surveys people as they leave the library. What is wrong?*

People leaving the library are more likely to like it. The sample leaves out everyone who never goes. A better plan is to choose residents at random from a list of everyone in the city.

Other warning signs are online polls that anyone can answer, asking only friends, and surveys where only people with strong feelings reply. **A biased sample doesn't get better by being larger.** The selection is the problem.

### Worked example 5: a harder question

*A study of a random sample of hospital patients found that patients who had more visitors recovered faster. A newspaper wrote, "Visitors speed up recovery." Why is the headline not justified?*

The study was observational. Patients weren't randomly assigned to have visitors. Patients who were less ill might have been allowed more visitors, and they would recover faster anyway. Random selection doesn't fix this, because it doesn't support a claim of **cause**.

### Common traps

- **Claiming a cause from a survey**, even a very large one.
- **Applying results to a wider group** than the one sampled.
- **Mixing up random selection and random assignment.**
- **Thinking that a small study is always useless.** A well-designed experiment with 60 people can still show cause for people like them.

### Try it yourself

1. A random sample of nurses in Ohio was surveyed about sleep. To whom do the results apply?
2. Volunteers were randomly assigned to drink tea or water before a memory test. Can the study show cause?
3. A website asks its visitors to vote on a new law. Can the result be used for all adults?

**Answers**

1. All nurses in Ohio. Not all nurses, and not all workers in Ohio.
2. Yes, because of random assignment, but only for people like the volunteers.
3. No. The voters chose themselves, so the sample is biased.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Problem solving and data analysis', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'Researchers asked a random sample of 300 teachers in a state how many hours they sleep. Which type of study is this?',
      choices: [
        'An experiment, because the sample was chosen at random',
        'An experiment, because the sample included as many as 300 different teachers',
        'An observational study, because the teachers were assigned to groups',
        'An observational study, because the researchers only asked questions',
      ],
      answer: 'D',
      explanation: "The researchers didn't change anything or assign any treatment. They only collected answers. Random selection doesn't make a study an experiment.",
    },
    {
      skill: SKILL,
      prompt: 'Which feature of a study makes it possible to conclude that a treatment caused a result?',
      choices: [
        'People were randomly selected from a large population.',
        'The study included more than 1,000 people from several different parts of the country.',
        'People were randomly assigned to the treatment or to a comparison group.',
        'People chose which group to join.',
      ],
      answer: 'C',
      explanation: 'Random assignment makes the groups similar at the start, so a clear difference at the end is probably due to the treatment.',
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 400 high school students in Denver was surveyed about homework. To which population can the results be applied?',
      choices: [
        'All high school students in the country',
        'All students of any age in Denver',
        'Only the 400 students surveyed',
        'All high school students in Denver',
      ],
      answer: 'D',
      explanation: 'The results apply to the population the random sample came from, and no further.',
    },
    {
      skill: SKILL,
      prompt: 'In a survey of a random sample of adults in a town, people who owned more books reported less stress. Which conclusion is justified?',
      choices: [
        'Owning more books causes adults in the town to have less stress.',
        'Among adults in the town, owning more books is associated with less stress.',
        'Owning more books causes all adults, in this town and elsewhere, to have less stress.',
        'Having less stress causes adults in the town to buy books.',
      ],
      answer: 'B',
      explanation: 'This is an observational study, so it can show only an association. The sample was random, so it applies to adults in the town.',
    },
    {
      skill: SKILL,
      prompt: "To estimate the percentage of a city's residents who exercise, a researcher surveys people at a gym. What is the main problem with this method?",
      choices: [
        'The researcher should have asked only people who do not exercise.',
        'Surveys can never be used to estimate percentages for a group as large as a city.',
        'The researcher did not assign people to exercise.',
        'People at a gym are more likely to exercise than other residents.',
      ],
      answer: 'D',
      explanation: 'The sample is biased, because the place where people were chosen favors those who exercise.',
    },
    {
      skill: SKILL,
      prompt: 'Sixty volunteers were randomly assigned to use either a new study app or paper notes. The app group scored higher on a test. Which conclusion is best supported?',
      choices: [
        'The app would cause higher scores for all students.',
        'The app is associated with higher scores, but this kind of study can never show a cause.',
        'The app probably caused higher scores for people similar to the volunteers.',
        'Nothing can be concluded, because there were only 60 people.',
      ],
      answer: 'C',
      explanation: 'Random assignment supports a cause. The people were volunteers and not a random sample, so the result applies only to people like them.',
    },
    {
      skill: SKILL,
      prompt: 'Which plan is most likely to give a sample that represents all 2,000 students at a school?',
      choices: [
        'Asking the first 100 students who arrive in the morning',
        'Asking all 100 members of the sports teams',
        'Choosing 100 names at random from a list of all students',
        'Putting a survey online and using the first 100 answers',
      ],
      answer: 'C',
      explanation: 'Only the random choice from a full list gives every student the same chance.',
    },
    {
      skill: SKILL,
      prompt: 'A magazine asked its readers to mail in answers to a survey about politics. It received 50,000 replies. Why might the results not represent all adults in the country?',
      choices: [
        'The people who replied chose to do so and all read the magazine.',
        'A sample of 50,000 is too small.',
        'The readers were not randomly assigned to groups before they answered.',
        'Surveys by mail are never answered honestly.',
      ],
      answer: 'A',
      explanation: 'The sample is biased, because only readers with enough interest replied. A very large biased sample is still biased.',
    },
    {
      skill: SKILL,
      prompt: 'A district randomly selected 300 of its 8th graders and randomly assigned half of them to a new math program. The program group improved significantly more. Which conclusion is best supported?',
      choices: [
        'The program probably caused the improvement, for all students in the country.',
        'The program is associated with improvement, but a study of this kind cannot show a cause.',
        'The program works only for the 150 students who used it.',
        'The program probably caused the improvement, for 8th graders in the district.',
      ],
      answer: 'D',
      explanation: 'Random assignment supports a cause, and random selection lets the result apply to all 8th graders in the district.',
    },
    {
      skill: SKILL,
      prompt: 'A study found that towns with more coffee shops have higher average incomes. A reader claims that opening coffee shops raises incomes. Which is the best response?',
      choices: [
        'The study shows an association, and higher incomes might attract coffee shops.',
        'The claim is correct, because the two are associated.',
        'The claim is correct, but only if the study included every town in the whole country.',
        'The claim is wrong, because coffee shops lower incomes.',
      ],
      answer: 'A',
      explanation: 'The study was observational. The cause could run the other way, or a third factor could explain both.',
    },
    {
      skill: SKILL,
      prompt: 'Researchers want to know whether listening to music causes people to run faster. Which design is best?',
      choices: [
        'Ask runners whether they like to listen to music and compare their times.',
        'Randomly assign runners to run with or without music and compare their times.',
        'Measure the times of runners who already run with music.',
        'Survey a random sample of runners about their favorite music.',
      ],
      answer: 'B',
      explanation: 'Only random assignment to music or no music can support a claim about cause.',
    },
    {
      skill: SKILL,
      prompt: 'A random sample of 250 members of a hiking club was asked about boots, and 60% preferred Brand K. Which statement is best supported?',
      choices: [
        'About 60% of all hikers prefer Brand K.',
        'Exactly 60% of the members of the hiking club prefer Brand K.',
        'About 60% of the members of the hiking club prefer Brand K.',
        'Brand K makes the best hiking boots.',
      ],
      answer: 'C',
      explanation: 'The sample came from the club, so the result applies to the club. It is an estimate, so "about" is right and "exactly" is not.',
    },
    {
      skill: SKILL,
      prompt: 'In an experiment, patients were allowed to choose whether to take a new vitamin. Those who took it had fewer colds. Why does this **not** show that the vitamin prevents colds?',
      choices: [
        'The patients should have been chosen from several countries.',
        'Patients who chose the vitamin may have had healthier habits already.',
        'A vitamin can never prevent colds.',
        'The patients who chose not to take the vitamin should have been left out of the results.',
      ],
      answer: 'B',
      explanation: 'Without random assignment, the two groups may have been different from the start. That difference could explain the result.',
    },
    {
      skill: SKILL,
      prompt: 'A teacher gives extra lessons to the 20 students with the lowest scores, and their scores rise. The teacher concludes that the lessons caused the rise. What would most improve the study?',
      choices: [
        'Giving the lessons to every student in the school',
        'Giving the lessons only to the highest-scoring students and then testing those students again',
        'Randomly assigning some low-scoring students to get no extra lessons and comparing the groups',
        'Measuring the scores of the 20 students a third time',
      ],
      answer: 'C',
      explanation: 'Without a comparison group, the scores might have risen anyway. Random assignment makes a fair comparison.',
    },
    {
      skill: SKILL,
      prompt: 'A survey used a random sample of drivers in one state. Which statement goes beyond what the survey can support?',
      choices: [
        'Drivers in neighboring states behave in the same way.',
        'The results can be used to estimate the behavior of drivers in the state.',
        'A different random sample might give slightly different results.',
        'The survey can show associations between two behaviors.',
      ],
      answer: 'A',
      explanation: "The sample came from one state, so the results don't tell us about other states.",
    },
    {
      skill: SKILL,
      prompt: 'Researchers randomly selected 100 oak trees in a forest and randomly chose half to receive a fertilizer. The fertilized trees grew significantly more. To what can the cause-and-effect conclusion be applied?',
      choices: [
        'All trees in the forest',
        'All oak trees in the world',
        'Only the 50 fertilized trees',
        'All oak trees in the forest',
      ],
      answer: 'D',
      explanation: 'The trees were selected at random from the oak trees in that forest, so the conclusion applies to those oak trees.',
    },
    {
      skill: SKILL,
      prompt: 'A company wants to know whether its customers like a new website. It surveys only customers who have called to complain. How is the result most likely to be wrong?',
      choices: [
        'It will show more satisfaction than there really is among all customers.',
        'It will show less satisfaction than there really is among all customers.',
        'It will be exact, because the people surveyed are customers.',
        'It will apply to people who are not customers.',
      ],
      answer: 'B',
      explanation: 'People who called to complain are less satisfied than most customers, so the sample is biased toward unhappy answers.',
    },
    {
      skill: SKILL,
      prompt: 'Which statement describes the purpose of random assignment?',
      choices: [
        'It makes sure that the sample represents the whole population.',
        'It makes the groups similar, so other factors are less likely to explain the result.',
        'It makes the sample larger.',
        'It makes sure that every person in the study gets the treatment.',
      ],
      answer: 'B',
      explanation: 'Representing the population is the job of random **selection**. Random **assignment** makes the groups comparable.',
    },
    {
      skill: SKILL,
      prompt: 'In a random sample of 1,000 adults in a country, those who slept at least 8 hours were healthier. Which change would let researchers conclude that more sleep **causes** better health?',
      choices: [
        'Randomly assigning adults to different amounts of sleep',
        'Increasing the sample to 10,000 adults',
        'Repeating the survey in another country',
        'Asking more questions about health',
      ],
      answer: 'A',
      explanation: 'A larger or repeated survey is still observational. Only random assignment supports a claim about cause.',
    },
    {
      skill: SKILL,
      prompt: 'An ad says, "In a study of 80 athletes who volunteered, those randomly assigned to drink PowerMix recovered faster than those who drank water. PowerMix helps everyone recover faster!" What is the main problem with the ad?',
      choices: [
        'It applies the result to everyone, but the study included only athletes who volunteered.',
        'It claims a cause, but the athletes were not randomly assigned.',
        'It compares PowerMix with water, which is not allowed in an experiment.',
        'It uses a study of only 80 people, which can never show a cause.',
      ],
      answer: 'A',
      explanation: 'Random assignment does support a cause for people like these athletes. The mistake is the word "everyone".',
    },
  ],
};
