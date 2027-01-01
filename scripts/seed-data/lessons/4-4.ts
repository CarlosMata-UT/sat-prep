import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Circles';

export const lesson4_4: SeedModule = {
  title: '4.4 Circles',
  body: md`## What you will learn

Circle questions come in two types. Some are about **parts of a circle**: arcs, sectors and angles. Others are about the **equation** of a circle in the $xy$-plane. Both come down to the radius and the center.

By the end of this lesson you will be able to:

- find arc lengths and sector areas
- switch between degrees and radians
- use central angles, inscribed angles and tangent lines
- read and rewrite the equation of a circle

### Parts of a circle

A full circle has $360^\circ$. A slice with a **central angle** of $x^\circ$ is $\dfrac{x}{360}$ of the circle. That one fraction gives you everything:

- **Arc length** (part of the edge): $\dfrac{x}{360} \cdot 2\pi r$
- **Sector area** (the slice): $\dfrac{x}{360} \cdot \pi r^2$

### Worked example 1

*A circle has a radius of 9. What are the arc length and sector area for a central angle of $80^\circ$?*

1. The fraction is $\dfrac{80}{360} = \dfrac{2}{9}$.
2. Arc length: $\dfrac{2}{9} \cdot 18\pi = 4\pi$.
3. Sector area: $\dfrac{2}{9} \cdot 81\pi = 18\pi$.

### Radians

Radians are another unit for angles. Half a circle is $\pi$ radians.

$$
180^\circ = \pi \text{ radians}
$$

- **Degrees to radians:** multiply by $\dfrac{\pi}{180}$.
- **Radians to degrees:** multiply by $\dfrac{180}{\pi}$.

So $60^\circ = \dfrac{60\pi}{180} = \dfrac{\pi}{3}$. In radians, arc length is simply $s = r\theta$.

### Angles and tangents

- An **inscribed angle** has its corner **on** the circle. It is **half** of the central angle that cuts off the same arc.
- A **tangent** line touches the circle at one point. It makes a **right angle** with the radius at that point.
- An angle inscribed in a **half circle** is $90^\circ$.

### Worked example 2

*A line is tangent to a circle with center $O$ at point $T$. Point $P$ is on the line, $OT = 6$ and $PT = 8$. What is $OP$?*

The radius $OT$ meets the tangent at a right angle, so $OP$ is the hypotenuse: $\sqrt{36 + 64} = 10$.

### The equation of a circle

$$
(x - h)^2 + (y - k)^2 = r^2
$$

The center is $(h, k)$, and the radius is $r$. Two things to watch:

- The signs inside the parentheses are the **opposite** of the center's signs.
- The number on the right is $r^2$, **not** $r$.

So $(x + 2)^2 + (y - 7)^2 = 36$ has center $(-2, 7)$ and radius 6.

### Step by step: completing the square

Sometimes the equation is expanded, such as $x^2 + y^2 + 6x - 10y = 15$.

1. Group the $x$-terms and the $y$-terms.
2. Take half of the $x$ number and square it: half of 6 is 3, and $3^2 = 9$.
3. Do the same for $y$: half of $-10$ is $-5$, and $(-5)^2 = 25$.
4. Add **both** numbers to **both** sides.
5. Write each group as a square.

### Worked example 3

$$
(x^2 + 6x + 9) + (y^2 - 10y + 25) = 15 + 9 + 25
$$

$$
(x + 3)^2 + (y - 5)^2 = 49
$$

The center is $(-3, 5)$ and the radius is 7.

### Worked example 4: inside, on or outside

*Is the point $(4, 1)$ inside the circle $(x - 1)^2 + (y + 3)^2 = 30$?*

Put the point in: $(4 - 1)^2 + (1 + 3)^2 = 9 + 16 = 25$. Since 25 is **less** than 30, the point is inside. Equal to 30 would be on the circle, and greater would be outside.

### Worked example 5: a harder question

*The ends of a diameter of a circle are $(-2, 3)$ and $(6, 9)$. What is the equation of the circle?*

1. The center is the midpoint: $\left(\dfrac{-2 + 6}{2}, \dfrac{3 + 9}{2}\right) = (2, 6)$.
2. $r^2$ is the squared distance from the center to one end: $(6 - 2)^2 + (9 - 6)^2 = 25$.
3. The equation is $(x - 2)^2 + (y - 6)^2 = 25$.

### Common traps

- **Giving $r^2$ as the radius.**
- **Keeping the signs** instead of switching them for the center.
- **Adding to one side only** when completing the square.
- **Using the circumference for a sector area**, or the other way around.

### Try it yourself

1. Change $150^\circ$ to radians.
2. What are the center and radius of $x^2 + (y + 4)^2 = 81$?
3. An inscribed angle and a central angle cut off the same arc. The central angle is $110^\circ$. What is the inscribed angle?

**Answers**

1. $\frac{150\pi}{180} = \frac{5\pi}{6}$.
2. Center $(0, -4)$ and radius 9.
3. Half of it: $55^\circ$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Geometry and trigonometry', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What are the center and radius of the circle $(x - 3)^2 + (y + 5)^2 = 16$?',
      choices: [
        'Center $(3, -5)$, radius $4$',
        'Center $(-3, 5)$, radius $4$',
        'Center $(3, -5)$, radius $16$',
        'Center $(-3, 5)$, radius $16$',
      ],
      answer: 'A',
      explanation: md`The signs switch, so the center is $(3, -5)$. The radius is $\sqrt{16} = 4$.`,
    },
    {
      skill: SKILL,
      prompt: md`A circle has a radius of 12. What is the length of an arc with a central angle of $60^\circ$?`,
      choices: [
        md`$4\pi$`,
        md`$24\pi$`,
        md`$2\pi$`,
        md`$12\pi$`,
      ],
      answer: 'A',
      explanation: md`The arc is $\frac{60}{360} = \frac{1}{6}$ of the circumference: $\frac{1}{6} \cdot 24\pi = 4\pi$.`,
    },
    {
      skill: SKILL,
      prompt: md`A circle has a radius of 6. What is the area of a sector with a central angle of $90^\circ$?`,
      choices: [
        md`$3\pi$`,
        md`$9\pi$`,
        md`$36\pi$`,
        md`$18\pi$`,
      ],
      answer: 'B',
      explanation: md`The sector is $\frac{1}{4}$ of the circle: $\frac{1}{4} \cdot 36\pi = 9\pi$.`,
    },
    {
      skill: SKILL,
      prompt: md`What is $120^\circ$ in radians?`,
      choices: [
        md`$\frac{3\pi}{2}$`,
        md`$\frac{2\pi}{3}$`,
        md`$\frac{\pi}{3}$`,
        md`$\frac{5\pi}{6}$`,
      ],
      answer: 'B',
      explanation: md`$\frac{120\pi}{180} = \frac{2\pi}{3}$.`,
    },
    {
      skill: SKILL,
      prompt: md`What is $\frac{\pi}{4}$ radians in degrees?`,
      choices: [
        '$90$',
        '$60$',
        '$45$',
        '$30$',
      ],
      answer: 'C',
      explanation: md`$\frac{\pi}{4} \cdot \frac{180}{\pi} = 45$.`,
    },
    {
      skill: SKILL,
      prompt: 'Which equation defines a circle with center $(-4, 2)$ and radius 5?',
      choices: [
        '$(x - 4)^2 + (y + 2)^2 = 25$',
        '$(x + 4)^2 + (y - 2)^2 = 5$',
        '$(x + 4)^2 + (y - 2)^2 = 25$',
        '$(x - 4)^2 + (y + 2)^2 = 5$',
      ],
      answer: 'C',
      explanation: 'The signs switch inside the parentheses, and the right side is $5^2 = 25$.',
    },
    {
      skill: SKILL,
      prompt: md`In a circle, a central angle and an inscribed angle cut off the same arc. The inscribed angle measures $38^\circ$. What is the measure, in degrees, of the central angle?`,
      choices: [
        '$19$',
        '$76$',
        '$38$',
        '$142$',
      ],
      answer: 'B',
      explanation: md`The central angle is twice the inscribed angle: $2 \cdot 38 = 76$.`,
    },
    {
      skill: SKILL,
      prompt: 'A line is tangent to a circle with center $O$ at point $T$. Point $P$ is on the line. If $OT = 5$ and $OP = 13$, what is $PT$?',
      choices: [
        '$12$',
        '$8$',
        '$18$',
        '$13.9$',
      ],
      answer: 'A',
      explanation: md`Angle $OTP$ is a right angle, so $PT = \sqrt{169 - 25} = 12$.`,
    },
    {
      skill: SKILL,
      prompt: md`An arc has a length of $10\pi$ in a circle with a radius of 15. What is the measure, in degrees, of its central angle?`,
      choices: [
        '$60$',
        '$120$',
        '$240$',
        '$90$',
      ],
      answer: 'B',
      explanation: md`The circumference is $30\pi$, so the arc is $\frac{10\pi}{30\pi} = \frac{1}{3}$ of the circle: $120^\circ$.`,
    },
    {
      skill: SKILL,
      prompt: 'The equation $x^2 + y^2 - 8x + 2y = 8$ defines a circle in the $xy$-plane. What is its radius?',
      choices: [
        '$25$',
        '$8$',
        md`$\sqrt{8}$`,
        '$5$',
      ],
      answer: 'D',
      explanation: 'Complete the squares: $(x - 4)^2 + (y + 1)^2 = 8 + 16 + 1 = 25$. The radius is 5.',
    },
    {
      skill: SKILL,
      prompt: 'What is the center of the circle defined by $x^2 + y^2 + 12x - 6y + 9 = 0$?',
      choices: [
        '$(6, -3)$',
        '$(12, -6)$',
        '$(-6, 3)$',
        '$(-12, 6)$',
      ],
      answer: 'C',
      explanation: 'Half of 12 is 6 and half of $-6$ is $-3$, so the equation is $(x + 6)^2 + (y - 3)^2 = 36$. The center is $(-6, 3)$.',
    },
    {
      skill: SKILL,
      prompt: 'The ends of a diameter of a circle are $(1, 2)$ and $(9, 8)$. What is the radius of the circle?',
      choices: [
        '$10$',
        '$25$',
        '$7$',
        '$5$',
      ],
      answer: 'D',
      explanation: md`The diameter is $\sqrt{8^2 + 6^2} = 10$, so the radius is 5.`,
    },
    {
      skill: SKILL,
      prompt: 'Which point lies on the circle $(x - 2)^2 + (y - 1)^2 = 25$?',
      choices: [
        '$(2, 5)$',
        '$(5, 5)$',
        '$(7, 2)$',
        '$(0, 0)$',
      ],
      answer: 'B',
      explanation: '$(5 - 2)^2 + (5 - 1)^2 = 9 + 16 = 25$. The other points give 16, 26 and 5.',
    },
    {
      skill: SKILL,
      prompt: md`A circle has an area of $64\pi$. What is the length of an arc with a central angle of $\frac{\pi}{2}$ radians?`,
      choices: [
        md`$4\pi$`,
        md`$16\pi$`,
        md`$8\pi$`,
        md`$2\pi$`,
      ],
      answer: 'A',
      explanation: md`The radius is 8. Arc length is $r\theta = 8 \cdot \frac{\pi}{2} = 4\pi$.`,
    },
    {
      skill: SKILL,
      prompt: md`A sector has an area of $24\pi$ and a central angle of $60^\circ$. What is the radius of the circle?`,
      choices: [
        '$144$',
        '$6$',
        '$24$',
        '$12$',
      ],
      answer: 'D',
      explanation: md`The full circle is 6 times as large: $144\pi$. So $r^2 = 144$ and $r = 12$.`,
    },
    {
      skill: SKILL,
      prompt: 'The circle $(x + 1)^2 + (y - 6)^2 = 49$ is shifted 4 units right and 3 units down. What is the center of the new circle?',
      choices: [
        '$(5, 3)$',
        '$(-5, 9)$',
        '$(3, 9)$',
        '$(3, 3)$',
      ],
      answer: 'D',
      explanation: 'The first center is $(-1, 6)$. Moving right 4 and down 3 gives $(3, 3)$.',
    },
    {
      skill: SKILL,
      prompt: 'Points $A$, $B$ and $C$ lie on a circle, and $AB$ is a diameter. If $AC = 9$ and $BC = 12$, what is the radius of the circle?',
      choices: [
        '$7.5$',
        '$15$',
        '$10.5$',
        '$21$',
      ],
      answer: 'A',
      explanation: md`An angle inscribed in a half circle is a right angle, so $AB = \sqrt{81 + 144} = 15$. The radius is half of that, 7.5.`,
    },
    {
      skill: SKILL,
      prompt: 'A circle in the $xy$-plane has its center at $(3, 4)$ and passes through the origin. Which equation defines the circle?',
      choices: [
        '$(x - 3)^2 + (y - 4)^2 = 5$',
        '$(x + 3)^2 + (y + 4)^2 = 25$',
        '$(x - 3)^2 + (y - 4)^2 = 49$',
        '$(x - 3)^2 + (y - 4)^2 = 25$',
      ],
      answer: 'D',
      explanation: 'The radius is the distance from $(3, 4)$ to $(0, 0)$, which is 5. So $r^2 = 25$.',
    },
    {
      skill: SKILL,
      prompt: 'A circle has its center at $(2, 5)$ and is tangent to the $x$-axis. What is its radius?',
      choices: [
        '$2$',
        md`$\sqrt{29}$`,
        '$5$',
        '$10$',
      ],
      answer: 'C',
      explanation: 'The distance from the center straight down to the $x$-axis is its $y$-coordinate, 5.',
    },
    {
      skill: SKILL,
      prompt: 'The equation $2x^2 + 2y^2 - 12x + 20y = 4$ defines a circle in the $xy$-plane. What is its radius?',
      choices: [
        '$36$',
        md`$\sqrt{38}$`,
        '$6$',
        '$2$',
      ],
      answer: 'C',
      explanation: 'Divide by 2 first: $x^2 + y^2 - 6x + 10y = 2$. Then $(x - 3)^2 + (y + 5)^2 = 2 + 9 + 25 = 36$, so the radius is 6.',
    },
  ],
};
