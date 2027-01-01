import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Lines, angles, and triangles';

export const lesson4_2: SeedModule = {
  title: '4.2 Lines, angles and triangles',
  body: md`## What you will learn

Angle questions are like puzzles. You know one or two angles, and a few facts let you work out the rest. Triangles add one more powerful idea: **similar** triangles have the same shape, so their sides are in proportion.

By the end of this lesson you will be able to:

- find missing angles around lines and inside triangles
- use parallel lines
- recognize similar and congruent triangles and use their sides

### Angle facts

- Angles on a **straight line** add to $180^\circ$.
- **Vertical angles** are across from each other where two lines cross. They are **equal**.
- The angles in a **triangle** add to $180^\circ$.
- In a polygon with $n$ sides, they add to $180(n - 2)$ degrees. A four-sided shape has $360^\circ$.

### Parallel lines

When a line crosses two parallel lines, it makes eight angles, but only **two different sizes**. All the small ones are equal, all the large ones are equal, and a small one plus a large one is $180^\circ$.

If you remember that, you don't need to remember the names of all the pairs. The exception is a line that crosses at a right angle, where every angle is $90^\circ$.

### Worked example 1: parallel lines

*Lines $p$ and $q$ are parallel, and line $t$ crosses both. One angle is $(3x + 10)^\circ$ and another is $(5x - 30)^\circ$. They are in matching positions at the two crossings. What is $x$?*

1. Angles in matching positions are equal: $3x + 10 = 5x - 30$.
2. $40 = 2x$, so $x = 20$.
3. Each angle is $70^\circ$.

If the two angles had been one small and one large, you would set their sum to 180 instead.

### Special triangles

- **Isosceles:** two equal sides. The angles **opposite** those sides are equal too.
- **Equilateral:** three equal sides, and every angle is $60^\circ$.

### Worked example 2: isosceles

*In triangle $ABC$, $AB = AC$ and angle $A$ measures $40^\circ$. What is angle $B$?*

1. The equal sides are $AB$ and $AC$. The angles opposite them are $C$ and $B$, so $B = C$.
2. Together they make $180 - 40 = 140$.
3. Each is $70^\circ$.

### The exterior angle shortcut

If you extend one side of a triangle, the angle outside equals the **sum of the two inside angles that don't touch it**. If those two are $50^\circ$ and $65^\circ$, the outside angle is $115^\circ$.

### Similar and congruent triangles

- **Congruent** ($\cong$): same shape **and** same size.
- **Similar** ($\sim$): same shape. Matching angles are equal, and matching sides are in the same ratio.

If two angles of one triangle equal two angles of another, the triangles are similar.

### Step by step: similar triangles

1. Match the corners. In $ABC \sim DEF$, the order tells you: $A$ matches $D$, $B$ matches $E$, $C$ matches $F$.
2. Find a pair of matching sides where you know **both** lengths. This gives the ratio.
3. Write a proportion for the side you want.

### Worked example 3

*Triangle $ABC$ is similar to triangle $DEF$. $AB = 6$, $DE = 15$ and $BC = 8$. What is $EF$?*

1. $AB$ matches $DE$, and $BC$ matches $EF$.
2. The ratio is $\dfrac{15}{6} = 2.5$.
3. $EF = 8 \cdot 2.5 = 20$.

### Worked example 4: a triangle inside a triangle

*In triangle $PQR$, point $S$ is on $PQ$ and point $T$ is on $PR$. Segment $ST$ is parallel to $QR$. $PS = 4$, $SQ = 6$ and $ST = 7$. What is $QR$?*

1. Parallel lines make equal angles, so triangles $PST$ and $PQR$ are similar.
2. The side matching $PS$ is the **whole** side $PQ = 4 + 6 = 10$.
3. $\dfrac{PS}{PQ} = \dfrac{4}{10}$, so $\dfrac{7}{QR} = \dfrac{4}{10}$.
4. $QR = 17.5$.

Using 6 instead of 10 is the most common mistake in this kind of question.

### Worked example 5: a harder question

*The angles of a triangle are in the ratio $2:3:7$. What is the largest angle?*

There are $2 + 3 + 7 = 12$ parts, and $180 \div 12 = 15$ degrees each. The largest is $7 \cdot 15 = 105^\circ$.

### Triangle inequality

Any two sides of a triangle must add to **more than** the third side. Sides of 3, 4 and 8 can't make a triangle, because $3 + 4 < 8$.

### Common traps

- **Setting angles equal** when they should add to 180.
- **Matching the wrong sides** in similar triangles.
- **Giving $x$** when the question asks for the angle.
- **Thinking matching angles are multiplied too.** In similar triangles, angles stay the same. Only the sides change.

### Try it yourself

1. Two angles of a triangle are $48^\circ$ and $77^\circ$. What is the third?
2. Two lines cross and make an angle of $35^\circ$. What are the other three angles?
3. Similar triangles have matching sides of 9 and 12. If a side of the smaller one is 15, what is the matching side?

**Answers**

1. $180 - 48 - 77 = 55^\circ$.
2. $35^\circ$, $145^\circ$ and $145^\circ$.
3. The ratio is $\frac{12}{9} = \frac{4}{3}$, and $15 \cdot \frac{4}{3} = 20$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Geometry and trigonometry', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: md`Two angles of a triangle measure $52^\circ$ and $61^\circ$. What is the measure, in degrees, of the third angle?`,
      choices: [
        '$113$',
        '$67$',
        '$77$',
        '$9$',
      ],
      answer: 'B',
      explanation: '$180 - 52 - 61 = 67$.',
    },
    {
      skill: SKILL,
      prompt: md`Two lines intersect. One of the angles formed measures $128^\circ$. What is the measure, in degrees, of an angle next to it?`,
      choices: [
        '$128$',
        '$62$',
        '$52$',
        '$232$',
      ],
      answer: 'C',
      explanation: 'Angles on a straight line add to 180: $180 - 128 = 52$.',
    },
    {
      skill: SKILL,
      prompt: md`In an isosceles triangle, the two equal angles each measure $74^\circ$. What is the measure, in degrees, of the third angle?`,
      choices: [
        '$32$',
        '$74$',
        '$106$',
        '$16$',
      ],
      answer: 'A',
      explanation: '$180 - 2(74) = 32$.',
    },
    {
      skill: SKILL,
      prompt: md`Line $t$ crosses parallel lines $m$ and $n$. One of the angles formed measures $65^\circ$. Which could be the measure of another angle formed by these lines?`,
      choices: [
        md`$25^\circ$`,
        md`$130^\circ$`,
        md`$90^\circ$`,
        md`$115^\circ$`,
      ],
      answer: 'D',
      explanation: md`Every angle formed is either $65^\circ$ or $180 - 65 = 115^\circ$.`,
    },
    {
      skill: SKILL,
      prompt: md`Two vertical angles measure $(4x + 5)^\circ$ and $(6x - 15)^\circ$. What is the value of $x$?`,
      choices: [
        '$19$',
        '$10$',
        '$45$',
        '$5$',
      ],
      answer: 'B',
      explanation: md`Vertical angles are equal: $4x + 5 = 6x - 15$, so $2x = 20$ and $x = 10$. Each angle is $45^\circ$.`,
    },
    {
      skill: SKILL,
      prompt: 'Triangle $ABC$ is similar to triangle $DEF$, where $A$ corresponds to $D$ and $B$ corresponds to $E$. If $AB = 5$, $DE = 20$ and $AC = 7$, what is $DF$?',
      choices: [
        '$22$',
        '$28$',
        '$1.75$',
        '$35$',
      ],
      answer: 'B',
      explanation: md`The ratio is $\frac{20}{5} = 4$, and $DF$ matches $AC$: $7 \cdot 4 = 28$.`,
    },
    {
      skill: SKILL,
      prompt: md`In triangle $XYZ$, $XY = XZ$ and the measure of angle $X$ is $50^\circ$. What is the measure, in degrees, of angle $Y$?`,
      choices: [
        '$50$',
        '$80$',
        '$130$',
        '$65$',
      ],
      answer: 'D',
      explanation: 'Angles $Y$ and $Z$ are equal and add to $180 - 50 = 130$, so each is 65.',
    },
    {
      skill: SKILL,
      prompt: 'What is the sum, in degrees, of the interior angles of a six-sided polygon?',
      choices: [
        '$720$',
        '$1080$',
        '$360$',
        '$540$',
      ],
      answer: 'A',
      explanation: '$180(6 - 2) = 720$.',
    },
    {
      skill: SKILL,
      prompt: md`The angles of a triangle measure $x^\circ$, $2x^\circ$ and $(x + 20)^\circ$. What is the value of $x$?`,
      choices: [
        '$45$',
        '$80$',
        '$50$',
        '$40$',
      ],
      answer: 'D',
      explanation: '$x + 2x + x + 20 = 180$, so $4x = 160$ and $x = 40$. The choice 80 is the largest angle.',
    },
    {
      skill: SKILL,
      prompt: md`One side of a triangle is extended. The exterior angle formed measures $118^\circ$. One of the two interior angles that do not touch it measures $47^\circ$. What is the measure, in degrees, of the other one?`,
      choices: [
        '$62$',
        '$15$',
        '$133$',
        '$71$',
      ],
      answer: 'D',
      explanation: 'The exterior angle is the sum of the two far interior angles: $118 - 47 = 71$.',
    },
    {
      skill: SKILL,
      prompt: 'Which lengths can be the sides of a triangle?',
      choices: [
        '3, 5, 9',
        '4, 7, 11',
        '6, 8, 13',
        '2, 2, 5',
      ],
      answer: 'C',
      explanation: 'The two shorter sides must add to more than the longest: $6 + 8 = 14 > 13$. In the other choices, they add to the longest side or less.',
    },
    {
      skill: SKILL,
      prompt: 'In triangle $PQR$, point $S$ lies on $PQ$ and point $T$ lies on $PR$, and $ST$ is parallel to $QR$. If $PS = 3$, $SQ = 9$ and $ST = 5$, what is $QR$?',
      choices: [
        '$20$',
        '$15$',
        '$14$',
        '$11$',
      ],
      answer: 'A',
      explanation: md`Triangles $PST$ and $PQR$ are similar. $PQ = 3 + 9 = 12$, so the ratio is 4 and $QR = 5 \cdot 4 = 20$. The choice 15 uses $SQ$ instead of $PQ$.`,
    },
    {
      skill: SKILL,
      prompt: 'A person 6 feet tall casts a shadow 4 feet long. At the same time, a tree casts a shadow 18 feet long. How tall is the tree, in feet?',
      choices: [
        '$12$',
        '$20$',
        '$27$',
        '$24$',
      ],
      answer: 'C',
      explanation: md`The triangles are similar: $\frac{6}{4} = \frac{h}{18}$, so $h = 27$.`,
    },
    {
      skill: SKILL,
      prompt: md`Triangles $ABC$ and $DEF$ are similar, with $A$, $B$ and $C$ corresponding to $D$, $E$ and $F$. Each side of $DEF$ is 3 times as long as the matching side of $ABC$. If angle $A$ measures $40^\circ$, what is the measure, in degrees, of angle $D$?`,
      choices: [
        '$120$',
        '$40$',
        '$13.3$',
        '$80$',
      ],
      answer: 'B',
      explanation: 'Similar triangles have equal matching angles. Only the sides are multiplied.',
    },
    {
      skill: SKILL,
      prompt: md`Lines $m$ and $n$ are parallel and are crossed by line $t$. Two angles on the same side of $t$, between the parallel lines, measure $(2x + 15)^\circ$ and $(3x + 5)^\circ$. What is the value of $x$?`,
      choices: [
        '$10$',
        '$79$',
        '$36$',
        '$32$',
      ],
      answer: 'D',
      explanation: 'These two angles add to 180: $5x + 20 = 180$, so $5x = 160$ and $x = 32$.',
    },
    {
      skill: SKILL,
      prompt: 'The angles of a triangle are in the ratio $1:4:5$. What is the measure, in degrees, of the largest angle?',
      choices: [
        '$90$',
        '$72$',
        '$100$',
        '$18$',
      ],
      answer: 'A',
      explanation: md`There are 10 parts of 18 degrees each. The largest angle is $5 \cdot 18 = 90$.`,
    },
    {
      skill: SKILL,
      prompt: 'Two sides of a triangle have lengths 7 and 12. Which could be the length of the third side?',
      choices: [
        '$18$',
        '$5$',
        '$19$',
        '$20$',
      ],
      answer: 'A',
      explanation: 'The third side must be greater than $12 - 7 = 5$ and less than $12 + 7 = 19$. Only 18 fits.',
    },
    {
      skill: SKILL,
      prompt: md`Three angles of a quadrilateral measure $85^\circ$, $95^\circ$ and $110^\circ$. What is the measure, in degrees, of the fourth angle?`,
      choices: [
        '$80$',
        '$250$',
        '$70$',
        '$100$',
      ],
      answer: 'C',
      explanation: 'The angles add to 360: $360 - 85 - 95 - 110 = 70$.',
    },
    {
      skill: SKILL,
      prompt: 'Two similar triangles have perimeters of 24 and 36. The longest side of the smaller triangle is 10. What is the length of the longest side of the larger triangle?',
      choices: [
        '$22$',
        '$12$',
        '$15$',
        '$22.5$',
      ],
      answer: 'C',
      explanation: md`The ratio of the perimeters, $\frac{36}{24} = 1.5$, is the same as the ratio of the sides. Then $10 \cdot 1.5 = 15$.`,
    },
    {
      skill: SKILL,
      prompt: 'Segments $AE$ and $BD$ intersect at point $C$, and $AB$ is parallel to $DE$. If $AC = 6$, $CE = 9$ and $BC = 8$, what is $CD$?',
      choices: [
        '$11$',
        '$12$',
        '$5.3$',
        '$6.75$',
      ],
      answer: 'B',
      explanation: md`The vertical angles at $C$ are equal, and the parallel lines give equal angles at $A$ and $E$. So triangle $ABC$ is similar to triangle $EDC$. The ratio is $\frac{9}{6} = 1.5$, and $CD = 8 \cdot 1.5 = 12$.`,
    },
  ],
};
