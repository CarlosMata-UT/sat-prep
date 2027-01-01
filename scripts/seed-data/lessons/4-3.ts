import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Right triangles and trigonometry';

export const lesson4_3: SeedModule = {
  title: '4.3 Right triangles and trigonometry',
  body: md`## What you will learn

Right triangles are the most useful shape on the SAT. If you know two sides, you can find the third. If you know one side and one angle, trigonometry finds the rest.

By the end of this lesson you will be able to:

- use the Pythagorean theorem and two special triangles
- find sine, cosine and tangent
- use the link between the sine and cosine of two angles that add to $90^\circ$

### The Pythagorean theorem

The **hypotenuse** is the longest side, across from the right angle. The other two sides are the **legs**.

$$
a^2 + b^2 = c^2
$$

Here $c$ is always the hypotenuse.

### Worked example 1

*A right triangle has a leg of 5 and a hypotenuse of 13. What is the other leg?*

$5^2 + b^2 = 13^2$, so $b^2 = 169 - 25 = 144$ and $b = 12$.

Some whole-number sets come up often: **3-4-5**, **5-12-13** and **8-15-17**. Multiples work too, such as 6-8-10. Spotting them saves time.

### Two special triangles

Both are on the SAT reference sheet.

- **45-45-90:** the legs are equal, and the hypotenuse is a leg times $\sqrt{2}$.
- **30-60-90:** the side across from $30^\circ$ is $s$, the side across from $60^\circ$ is $s\sqrt{3}$, and the hypotenuse is $2s$.

### Worked example 2

*A 30-60-90 triangle has a hypotenuse of 18. How long is the leg across from the $60^\circ$ angle?*

1. The hypotenuse is $2s = 18$, so $s = 9$.
2. The side across from $60^\circ$ is $s\sqrt{3} = 9\sqrt{3}$.

Always find the **short side** first.

### Sine, cosine and tangent

Choose one of the two smaller angles. From there, one leg is **opposite** it, and one leg is **adjacent** to (next to) it.

- $\sin = \dfrac{\text{opposite}}{\text{hypotenuse}}$
- $\cos = \dfrac{\text{adjacent}}{\text{hypotenuse}}$
- $\tan = \dfrac{\text{opposite}}{\text{adjacent}}$

Many people remember this as **SOH-CAH-TOA**.

### Step by step

1. Sketch the triangle and mark the right angle.
2. Mark the angle in the question.
3. Label the sides opposite, adjacent and hypotenuse **from that angle**.
4. If a side is missing, find it with the Pythagorean theorem.
5. Write the ratio.

### Worked example 3

*In triangle $ABC$, angle $C$ is a right angle, $AC = 8$ and $BC = 15$. What is $\cos A$?*

1. From $A$, the adjacent leg is $AC = 8$ and the opposite leg is $BC = 15$.
2. The hypotenuse is $\sqrt{64 + 225} = 17$.
3. $\cos A = \dfrac{8}{17}$.

From $B$, the labels swap: $\cos B = \dfrac{15}{17}$.

### The $90^\circ$ link

Look at example 3 again. $\sin A = \frac{15}{17}$ and $\cos B = \frac{15}{17}$. They are equal because the side opposite $A$ is the side adjacent to $B$. The two smaller angles of a right triangle always add to $90^\circ$, so:

$$
\sin x^\circ = \cos (90 - x)^\circ
$$

### Worked example 4

*If $\sin 28^\circ = \cos k^\circ$ and $k$ is between 0 and 90, what is $k$?*

The angles must add to 90, so $k = 62$.

### Similar right triangles have equal ratios

Sine, cosine and tangent depend only on the angle and not on the size of the triangle. If triangle $DEF$ is similar to triangle $ABC$ and $D$ matches $A$, then $\sin D = \sin A$, even if $DEF$ is 10 times as large.

### Worked example 5: a harder question

*A ladder leans against a wall and makes an angle of $x^\circ$ with the ground, where $\tan x^\circ = \frac{12}{5}$. The foot of the ladder is 10 feet from the wall. How long is the ladder?*

1. The wall is opposite the angle, and the ground is adjacent: $\dfrac{\text{wall}}{10} = \dfrac{12}{5}$, so the height is 24 feet.
2. The ladder is the hypotenuse: $\sqrt{10^2 + 24^2} = \sqrt{676} = 26$ feet.

### Common traps

- **Adding the squares when you have the hypotenuse.** If you know $c$, subtract.
- **Labeling sides from the wrong angle.**
- **Mixing up $\sqrt{2}$ and $\sqrt{3}$.**
- **Forgetting the square root** at the end.

### Try it yourself

1. The legs of a right triangle are 9 and 12. What is the hypotenuse?
2. A square has sides of 7. How long is its diagonal?
3. In a right triangle, $\sin A = \frac{3}{5}$. What is $\tan A$?

**Answers**

1. $\sqrt{81 + 144} = \sqrt{225} = 15$.
2. The diagonal makes 45-45-90 triangles, so it is $7\sqrt{2}$.
3. Opposite 3 and hypotenuse 5 give adjacent 4. So $\tan A = \frac{3}{4}$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Geometry and trigonometry', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'The legs of a right triangle are 6 and 8. What is the length of the hypotenuse?',
      choices: [
        '$14$',
        '$100$',
        '$10$',
        '$5.3$',
      ],
      answer: 'C',
      explanation: md`$\sqrt{36 + 64} = \sqrt{100} = 10$.`,
    },
    {
      skill: SKILL,
      prompt: 'A right triangle has a hypotenuse of 25 and a leg of 7. What is the length of the other leg?',
      choices: [
        '$24$',
        '$18$',
        '$26$',
        '$32$',
      ],
      answer: 'A',
      explanation: md`$25^2 - 7^2 = 625 - 49 = 576$, and $\sqrt{576} = 24$.`,
    },
    {
      skill: SKILL,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle, $BC = 3$ and $AB = 5$. What is $\sin A$?`,
      choices: [
        md`$\frac{4}{5}$`,
        md`$\frac{3}{5}$`,
        md`$\frac{3}{4}$`,
        md`$\frac{5}{3}$`,
      ],
      answer: 'B',
      explanation: 'From $A$, the opposite side is $BC = 3$, and the hypotenuse is $AB = 5$.',
    },
    {
      skill: SKILL,
      prompt: md`In right triangle $DEF$, angle $F$ is the right angle, $DF = 5$ and $EF = 12$. What is $\tan D$?`,
      choices: [
        md`$\frac{5}{12}$`,
        md`$\frac{12}{13}$`,
        md`$\frac{12}{5}$`,
        md`$\frac{5}{13}$`,
      ],
      answer: 'C',
      explanation: 'From $D$, the opposite side is $EF = 12$, and the adjacent side is $DF = 5$.',
    },
    {
      skill: SKILL,
      prompt: 'Each leg of a right triangle has a length of 9. What is the length of the hypotenuse?',
      choices: [
        '$18$',
        md`$9\sqrt{2}$`,
        md`$9\sqrt{3}$`,
        '$81$',
      ],
      answer: 'B',
      explanation: md`This is a 45-45-90 triangle, so the hypotenuse is a leg times $\sqrt{2}$.`,
    },
    {
      skill: SKILL,
      prompt: md`In a 30-60-90 triangle, the side opposite the $30^\circ$ angle is 4. What is the length of the hypotenuse?`,
      choices: [
        md`$4\sqrt{3}$`,
        md`$4\sqrt{2}$`,
        '$2$',
        '$8$',
      ],
      answer: 'D',
      explanation: md`The hypotenuse is twice the short side: $2 \cdot 4 = 8$.`,
    },
    {
      skill: SKILL,
      prompt: md`If $\sin 35^\circ = \cos x^\circ$ and $0 < x < 90$, what is the value of $x$?`,
      choices: [
        '$35$',
        '$145$',
        '$55$',
        '$65$',
      ],
      answer: 'C',
      explanation: md`Sine and cosine are equal when the two angles add to $90^\circ$: $90 - 35 = 55$.`,
    },
    {
      skill: SKILL,
      prompt: md`In right triangle $PQR$, angle $Q$ is the right angle and $\cos P = \frac{8}{17}$. What is $\sin R$?`,
      choices: [
        md`$\frac{8}{17}$`,
        md`$\frac{15}{17}$`,
        md`$\frac{8}{15}$`,
        md`$\frac{17}{8}$`,
      ],
      answer: 'A',
      explanation: md`Angles $P$ and $R$ add to $90^\circ$, so $\sin R = \cos P = \frac{8}{17}$.`,
    },
    {
      skill: SKILL,
      prompt: 'A rectangle is 20 inches long and 15 inches wide. What is the length of its diagonal, in inches?',
      choices: [
        '$35$',
        '$17.5$',
        '$25$',
        '$30$',
      ],
      answer: 'C',
      explanation: md`The diagonal is the hypotenuse: $\sqrt{400 + 225} = \sqrt{625} = 25$.`,
    },
    {
      skill: SKILL,
      prompt: md`In a right triangle, one acute angle has a tangent of $\frac{3}{4}$. What is the sine of that angle?`,
      choices: [
        md`$\frac{4}{5}$`,
        md`$\frac{4}{3}$`,
        md`$\frac{3}{7}$`,
        md`$\frac{3}{5}$`,
      ],
      answer: 'D',
      explanation: md`The opposite side is 3 and the adjacent side is 4, so the hypotenuse is 5. Sine is $\frac{3}{5}$.`,
    },
    {
      skill: SKILL,
      prompt: 'An equilateral triangle has sides of length 12. What is its height?',
      choices: [
        md`$12\sqrt{3}$`,
        md`$6\sqrt{3}$`,
        md`$6\sqrt{2}$`,
        '$6$',
      ],
      answer: 'B',
      explanation: md`The height splits it into two 30-60-90 triangles with a short side of 6. The height is $6\sqrt{3}$.`,
    },
    {
      skill: SKILL,
      prompt: 'A 17-foot ladder leans against a wall. Its foot is 8 feet from the wall. How high up the wall does the ladder reach, in feet?',
      choices: [
        '$15$',
        '$9$',
        '$18.8$',
        '$25$',
      ],
      answer: 'A',
      explanation: md`The ladder is the hypotenuse: $\sqrt{289 - 64} = \sqrt{225} = 15$.`,
    },
    {
      skill: SKILL,
      prompt: md`Triangle $ABC$ is similar to triangle $DEF$, with $A$ corresponding to $D$ and right angles at $C$ and $F$. Each side of $DEF$ is 4 times the matching side of $ABC$. If $\sin A = 0.28$, what is $\sin D$?`,
      choices: [
        '$0.28$',
        '$1.12$',
        '$0.07$',
        '$0.72$',
      ],
      answer: 'A',
      explanation: "Matching angles are equal, so their sines are equal. The size of the triangle doesn't matter.",
    },
    {
      skill: SKILL,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle, $AB = 20$ and $\sin A = \frac{4}{5}$. What is $BC$?`,
      choices: [
        '$12$',
        '$16$',
        '$25$',
        '$15$',
      ],
      answer: 'B',
      explanation: md`$\sin A = \frac{BC}{AB}$, so $BC = 20 \cdot \frac{4}{5} = 16$. The choice 12 is $AC$.`,
    },
    {
      skill: SKILL,
      prompt: md`A square has a diagonal of length $10\sqrt{2}$. What is its area?`,
      choices: [
        '$200$',
        '$40$',
        '$50$',
        '$100$',
      ],
      answer: 'D',
      explanation: md`The diagonal is a side times $\sqrt{2}$, so the side is 10 and the area is 100.`,
    },
    {
      skill: SKILL,
      prompt: md`In a 30-60-90 triangle, the side opposite the $60^\circ$ angle is $5\sqrt{3}$. What is the area of the triangle?`,
      choices: [
        md`$25\sqrt{3}$`,
        md`$\frac{75}{2}$`,
        md`$50\sqrt{3}$`,
        md`$\frac{25\sqrt{3}}{2}$`,
      ],
      answer: 'D',
      explanation: md`The short side is 5. The area is $\frac{1}{2}(5)(5\sqrt{3}) = \frac{25\sqrt{3}}{2}$.`,
    },
    {
      skill: SKILL,
      prompt: md`If $\sin (2x)^\circ = \cos (x + 15)^\circ$ and both angles are acute, what is the value of $x$?`,
      choices: [
        '$15$',
        '$55$',
        '$25$',
        '$37.5$',
      ],
      answer: 'C',
      explanation: 'The angles add to 90: $2x + x + 15 = 90$, so $3x = 75$ and $x = 25$. Setting them equal to each other gives 15, which is wrong.',
    },
    {
      skill: SKILL,
      prompt: md`From a point on the ground 30 meters from the base of a tower, the angle up to the top is $60^\circ$. What is the height of the tower, in meters?`,
      choices: [
        md`$30\sqrt{3}$`,
        '$15$',
        '$60$',
        md`$10\sqrt{3}$`,
      ],
      answer: 'A',
      explanation: md`The 30 meters is across from the $30^\circ$ angle at the top, so it is the short side. The height is across from $60^\circ$: $30\sqrt{3}$.`,
    },
    {
      skill: SKILL,
      prompt: 'The hypotenuse of a right triangle is 2 more than the longer leg, and the shorter leg is 8. What is the length of the longer leg?',
      choices: [
        '$17$',
        '$10$',
        '$6$',
        '$15$',
      ],
      answer: 'D',
      explanation: '$8^2 + b^2 = (b + 2)^2$, so $64 = 4b + 4$ and $b = 15$. The hypotenuse is 17.',
    },
    {
      skill: SKILL,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle and $\tan A = 1$. If $AB = 14$, what is $AC$?`,
      choices: [
        '$7$',
        md`$7\sqrt{2}$`,
        md`$14\sqrt{2}$`,
        md`$7\sqrt{3}$`,
      ],
      answer: 'B',
      explanation: md`A tangent of 1 means the legs are equal, so this is a 45-45-90 triangle. The leg is $\frac{14}{\sqrt{2}} = 7\sqrt{2}$.`,
    },
  ],
};
