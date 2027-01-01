import type { SeedModule } from './types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;

const SKILL_1 = 'Area and volume';
const SKILL_2 = 'Lines, angles, and triangles';
const SKILL_3 = 'Right triangles and trigonometry';
const SKILL_4 = 'Circles';

export const geometryModule: SeedModule = {
  title: '4.5 Review: Geometry and trigonometry',
  formerTitle: 'Geometry and trigonometry',
  body: md`## What you will learn

Geometry is about 15% of the Math section. The test gives you a reference sheet with the main formulas, so your job is to recognize which one applies and set it up correctly.

> **First step, every time:** if there is no picture, draw one. Label everything the question tells you, then mark what you need to find.

### 1. Area and volume

- Rectangle: $A = lw$
- Triangle: $A = \frac{1}{2}bh$
- Circle: $A = \pi r^2$
- Box: $V = lwh$
- Cylinder: $V = \pi r^2 h$
- Cone: $V = \frac{1}{3}\pi r^2 h$
- Sphere: $V = \frac{4}{3}\pi r^3$

**Combined shapes.** Split the figure into shapes you know, then add. If a piece is cut out, subtract it.

**Scaling.** If every length is multiplied by $k$:

- lengths and perimeters are multiplied by $k$
- areas are multiplied by $k^2$
- volumes are multiplied by $k^3$

**Worked example.** Two similar boxes have heights of 4 and 12. The smaller has a volume of 10. The scale is $12 \div 4 = 3$, so the larger has a volume of $10 \times 3^3 = 270$.

### 2. Lines and angles

- Angles on a straight line add to $180^\circ$.
- Angles in a triangle add to $180^\circ$.
- Opposite angles where two lines cross are equal.

When a line crosses **two parallel lines**, it makes only two sizes of angle. All the small ones are equal, all the large ones are equal, and one small plus one large is $180^\circ$.

**Exterior angle.** If you extend one side of a triangle, the outside angle equals the sum of the two inside angles that are **not** next to it. If those are $50^\circ$ and $60^\circ$, the outside angle is $110^\circ$.

### 3. Isosceles and similar triangles

In an **isosceles** triangle, two sides are equal, and the angles **opposite** those sides are equal too.

**Similar** triangles have the same angles, so their sides are in the same ratio. Look for them when:

- a line inside a triangle is parallel to one side
- two objects cast shadows at the same time of day

**Worked example.** In triangle $ABC$, point $D$ is on $AB$ and point $E$ is on $AC$, and $DE$ is parallel to $BC$. If $AD = 4$, $DB = 2$ and $DE = 10$, find $BC$.

1. The small triangle is $ADE$ and the large one is $ABC$.
2. The large side is $AB = 4 + 2 = 6$, **not** 2.
3. $\frac{BC}{10} = \frac{6}{4}$, so $BC = 15$.

### 4. Right triangles

**Pythagorean theorem:** $a^2 + b^2 = c^2$, where $c$ is the longest side.

Learn these whole-number sets, and their multiples:

- 3, 4, 5
- 5, 12, 13
- 8, 15, 17

**Special right triangles**

- $45^\circ$-$45^\circ$-$90^\circ$: sides $x$, $x$, $x\sqrt{2}$
- $30^\circ$-$60^\circ$-$90^\circ$: sides $x$, $x\sqrt{3}$, $2x$. The shortest side is opposite $30^\circ$, and the longest is $2x$.

### 5. Trigonometry

For an acute angle in a right triangle:

$$
\sin = \frac{\text{opposite}}{\text{hypotenuse}} \qquad \cos = \frac{\text{adjacent}}{\text{hypotenuse}} \qquad \tan = \frac{\text{opposite}}{\text{adjacent}}
$$

"Opposite" and "adjacent" depend on **which angle** you are using, so mark the angle first.

**Worked example.** In a right triangle, $\cos A = \frac{8}{17}$. Find $\sin A$. The adjacent side is 8 and the hypotenuse is 17, so the opposite side is $\sqrt{17^2 - 8^2} = 15$. Then $\sin A = \frac{15}{17}$.

**The complementary rule.** If two angles add to $90^\circ$, the sine of one equals the cosine of the other: $\sin 20^\circ = \cos 70^\circ$. So whenever a question says $\sin(\ldots) = \cos(\ldots)$ with acute angles, set the two angles to add to 90.

### 6. Circles

- Circumference: $C = 2\pi r$
- Area: $A = \pi r^2$

**Arcs and sectors** are fractions of the whole circle. The fraction is $\frac{\text{angle}}{360}$.

- Arc length: $\frac{\text{angle}}{360} \times 2\pi r$
- Sector area: $\frac{\text{angle}}{360} \times \pi r^2$

**Radians.** $180^\circ = \pi$ radians. To change degrees to radians, multiply by $\frac{\pi}{180}$. To change back, multiply by $\frac{180}{\pi}$. For an angle in radians, arc length is simply $r\theta$.

**Tangent lines.** A line that touches a circle at one point is perpendicular to the radius at that point. That gives you a right angle to work with.

### 7. The equation of a circle

$$
(x - h)^2 + (y - k)^2 = r^2
$$

The center is $(h, k)$ and the radius is $r$. Watch two things: the signs inside the parentheses are reversed, and the right side is the radius **squared**.

**Worked example.** Find the center and radius of $x^2 + y^2 + 4x - 6y = 12$.

1. Group the terms: $(x^2 + 4x) + (y^2 - 6y) = 12$.
2. Halve each middle number and square it: $2^2 = 4$ and $(-3)^2 = 9$. Add both to **both sides**.
3. Rewrite it: $(x + 2)^2 + (y - 3)^2 = 25$.

The center is $(-2, 3)$ and the radius is 5.

### Common traps

- Using the diameter when the formula needs the radius
- Multiplying a volume by $k$ instead of $k^3$
- Comparing a full side with only part of a side in similar triangles
- Giving $r^2$ when the question asks for $r$

### Before the quiz

1. Lengths double. What happens to the area? *(It is multiplied by 4)*
2. Change $60^\circ$ to radians. *(Answer: $\frac{\pi}{3}$)*
3. Find the center of $(x - 1)^2 + (y + 8)^2 = 9$. *(Answer: $(1, -8)$)*
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Digital SAT Math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL_1,
      prompt: 'A right circular cylinder has a radius of 3 centimeters and a height of 10 centimeters. What is its volume, in cubic centimeters?',
      choices: [
        md`$30\pi$`,
        md`$60\pi$`,
        md`$900\pi$`,
        md`$90\pi$`,
      ],
      answer: 'D',
      explanation: md`$V = \pi r^2 h = \pi(9)(10) = 90\pi$. The choice $30\pi$ forgets to square the radius, and $60\pi$ is the area of the curved side.`,
    },
    {
      skill: SKILL_1,
      prompt: 'Two similar solids have heights of 2 inches and 5 inches. The volume of the smaller solid is 24 cubic inches. What is the volume of the larger solid, in cubic inches?',
      choices: [
        md`$375$`,
        md`$60$`,
        md`$150$`,
        md`$3{,}000$`,
      ],
      answer: 'A',
      explanation: md`The lengths are multiplied by $\frac{5}{2}$, so the volume is multiplied by $\left(\frac{5}{2}\right)^3 = \frac{125}{8}$. Then $24 \times \frac{125}{8} = 375$. The choice 60 multiplies by $\frac{5}{2}$ only once.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A window is made of a rectangle that is 12 inches tall and 8 inches wide, with a semicircle on top. The diameter of the semicircle is the 8-inch top side of the rectangle. What is the area of the window, in square inches?',
      choices: [
        md`$96 + 4\pi$`,
        md`$96 + 16\pi$`,
        md`$96 + 8\pi$`,
        md`$96 + 32\pi$`,
      ],
      answer: 'C',
      explanation: md`The rectangle has an area of $12 \times 8 = 96$. The semicircle has a radius of 4, so its area is $\frac{1}{2}\pi(4)^2 = 8\pi$. The choice $96 + 16\pi$ uses a whole circle.`,
    },
    {
      skill: SKILL_1,
      prompt: md`A right circular cone has a volume of $48\pi$ cubic meters and a radius of 4 meters. What is the height of the cone, in meters?`,
      choices: [
        md`$3$`,
        md`$12$`,
        md`$9$`,
        md`$36$`,
      ],
      answer: 'C',
      explanation: md`Solve $\frac{1}{3}\pi(16)h = 48\pi$. Multiply by 3 and divide by $16\pi$: $h = \frac{144}{16} = 9$. The choice 3 leaves out the $\frac{1}{3}$.`,
    },
    {
      skill: SKILL_1,
      prompt: 'A closed rectangular box measures 5 inches by 4 inches by 3 inches. What is its total surface area, in square inches?',
      choices: [
        md`$47$`,
        md`$94$`,
        md`$60$`,
        md`$120$`,
      ],
      answer: 'B',
      explanation: md`The box has three pairs of matching faces: $2(5 \cdot 4 + 5 \cdot 3 + 4 \cdot 3) = 2(47) = 94$. The choice 60 is the volume, and 47 counts only one face from each pair.`,
    },
    {
      skill: SKILL_2,
      prompt: md`Parallel lines $r$ and $s$ are crossed by a third line. Two corresponding angles measure $(5x - 14)^\circ$ and $(3x + 26)^\circ$. What is the measure of each of these angles, in degrees?`,
      choices: [
        md`$20$`,
        md`$86$`,
        md`$40$`,
        md`$94$`,
      ],
      answer: 'B',
      explanation: md`Corresponding angles are equal: $5x - 14 = 3x + 26$, so $x = 20$. The angle is $5(20) - 14 = 86$. The choice 20 is $x$, not the angle.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In triangle $PQR$, side $QR$ is extended past $R$ to point $S$. Angle $PRS$ measures $128^\circ$ and angle $P$ measures $57^\circ$. What is the measure of angle $Q$, in degrees?`,
      choices: [
        md`$52$`,
        md`$57$`,
        md`$123$`,
        md`$71$`,
      ],
      answer: 'D',
      explanation: md`The exterior angle equals the sum of the two inside angles that are not next to it: $128 = 57 + Q$, so $Q = 71$. The choice 52 is angle $PRQ$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In triangle $ABC$, point $D$ is on side $AB$ and point $E$ is on side $AC$, and $DE$ is parallel to $BC$. If $AD = 6$, $DB = 4$ and $DE = 9$, what is the length of $BC$?`,
      choices: [
        md`$6$`,
        md`$13$`,
        md`$15$`,
        md`$13.5$`,
      ],
      answer: 'C',
      explanation: md`Triangles $ADE$ and $ABC$ are similar, and $AB = 6 + 4 = 10$. So $\frac{BC}{9} = \frac{10}{6}$ and $BC = 15$. The choice 6 compares $DB$ with $AD$ instead of the whole side $AB$.`,
    },
    {
      skill: SKILL_2,
      prompt: md`In an isosceles triangle, each of the two equal angles measures $52^\circ$. What is the measure of the third angle, in degrees?`,
      choices: [
        md`$52$`,
        md`$64$`,
        md`$76$`,
        md`$128$`,
      ],
      answer: 'C',
      explanation: md`The angles add to $180^\circ$: $180 - 52 - 52 = 76$. The choice 128 subtracts only one of the equal angles.`,
    },
    {
      skill: SKILL_2,
      prompt: 'At the same time of day, a post that is 1.5 meters tall casts a shadow 2 meters long, and a nearby tree casts a shadow 14 meters long. The ground is level. How tall is the tree, in meters?',
      choices: [
        md`$7$`,
        md`$10.5$`,
        md`$13.5$`,
        md`$18.7$`,
      ],
      answer: 'B',
      explanation: md`The triangles are similar, so $\frac{h}{14} = \frac{1.5}{2}$ and $h = 10.5$. The choice 13.5 subtracts 0.5, but similar triangles are related by multiplying.`,
    },
    {
      skill: SKILL_3,
      prompt: 'The legs of a right triangle have lengths of 9 and 12. What is the perimeter of the triangle?',
      choices: [
        md`$15$`,
        md`$36$`,
        md`$21$`,
        md`$54$`,
      ],
      answer: 'B',
      explanation: md`The longest side is $\sqrt{81 + 144} = 15$, so the perimeter is $9 + 12 + 15 = 36$. The choice 54 is the area.`,
    },
    {
      skill: SKILL_3,
      prompt: md`For acute angles measuring $(2x + 10)^\circ$ and $(3x + 5)^\circ$, $\sin(2x + 10)^\circ = \cos(3x + 5)^\circ$. What is the value of $x$?`,
      choices: [
        md`$5$`,
        md`$33$`,
        md`$40$`,
        md`$15$`,
      ],
      answer: 'D',
      explanation: md`When the sine of one acute angle equals the cosine of another, the angles add to $90^\circ$. So $5x + 15 = 90$ and $x = 15$. The choice 5 comes from setting the angles equal, and 33 comes from adding to 180.`,
    },
    {
      skill: SKILL_3,
      prompt: md`In a right triangle with angles of $30^\circ$, $60^\circ$ and $90^\circ$, the shortest side has a length of 7. What is the length of the side opposite the $60^\circ$ angle?`,
      choices: [
        md`$7\sqrt{2}$`,
        md`$14$`,
        md`$7\sqrt{3}$`,
        md`$14\sqrt{3}$`,
      ],
      answer: 'C',
      explanation: md`The sides are in the ratio $x : x\sqrt{3} : 2x$. The side opposite $60^\circ$ is $x\sqrt{3} = 7\sqrt{3}$. The choice 14 is the longest side.`,
    },
    {
      skill: SKILL_3,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle and $\tan A = \frac{5}{12}$. What is the value of $\sin A$?`,
      choices: [
        md`$\dfrac{5}{13}$`,
        md`$\dfrac{5}{12}$`,
        md`$\dfrac{12}{13}$`,
        md`$\dfrac{13}{5}$`,
      ],
      answer: 'A',
      explanation: md`Let the opposite side be 5 and the adjacent side be 12. The hypotenuse is $\sqrt{25 + 144} = 13$, so $\sin A = \frac{5}{13}$. The choice $\frac{12}{13}$ is $\cos A$.`,
    },
    {
      skill: SKILL_3,
      prompt: md`The diagonal of a square has a length of $10\sqrt{2}$. What is the area of the square?`,
      choices: [
        md`$100$`,
        md`$40$`,
        md`$50$`,
        md`$200$`,
      ],
      answer: 'A',
      explanation: md`The diagonal of a square is its side times $\sqrt{2}$, so the side is 10 and the area is 100. The choice 200 squares the diagonal, and 40 is the perimeter.`,
    },
    {
      skill: SKILL_4,
      prompt: md`A circle has a radius of 12. What is the length of an arc of the circle with a central angle of $75^\circ$?`,
      choices: [
        md`$2.5\pi$`,
        md`$5\pi$`,
        md`$24\pi$`,
        md`$30\pi$`,
      ],
      answer: 'B',
      explanation: md`The arc is $\frac{75}{360}$ of the circumference: $\frac{75}{360} \times 24\pi = 5\pi$. The choice $30\pi$ is the area of the sector.`,
    },
    {
      skill: SKILL_4,
      prompt: md`In the $xy$-plane, the graph of $x^2 + y^2 - 6x + 10y = 2$ is a circle. What is the radius of the circle?`,
      choices: [
        md`$\sqrt{2}$`,
        md`$\sqrt{34}$`,
        md`$36$`,
        md`$6$`,
      ],
      answer: 'D',
      explanation: md`Complete each square by adding 9 and 25 to both sides: $(x - 3)^2 + (y + 5)^2 = 36$. The radius is $\sqrt{36} = 6$. The choice 36 is the radius squared.`,
    },
    {
      skill: SKILL_4,
      prompt: md`What is the measure, in radians, of an angle that measures $150^\circ$?`,
      choices: [
        md`$\dfrac{5\pi}{6}$`,
        md`$\dfrac{5\pi}{12}$`,
        md`$\dfrac{6\pi}{5}$`,
        md`$\dfrac{5\pi}{3}$`,
      ],
      answer: 'A',
      explanation: md`Multiply by $\frac{\pi}{180}$: $\frac{150\pi}{180} = \frac{5\pi}{6}$.`,
    },
    {
      skill: SKILL_4,
      prompt: md`A sector of a circle has a radius of 6 and a central angle of $\frac{\pi}{3}$ radians. What is the area of the sector?`,
      choices: [
        md`$2\pi$`,
        md`$12\pi$`,
        md`$36\pi$`,
        md`$6\pi$`,
      ],
      answer: 'D',
      explanation: md`An angle of $\frac{\pi}{3}$ is $60^\circ$, which is $\frac{1}{6}$ of the circle. The area is $\frac{1}{6} \times 36\pi = 6\pi$. The choice $2\pi$ is the arc length.`,
    },
    {
      skill: SKILL_4,
      prompt: md`Line $PT$ is tangent to a circle with center $O$ at point $P$. The radius of the circle is 5 and $PT = 12$. What is the length of $OT$?`,
      choices: [
        md`$13$`,
        md`$7$`,
        md`$17$`,
        md`$\sqrt{119}$`,
      ],
      answer: 'A',
      explanation: md`A tangent is perpendicular to the radius at the point where it touches, so triangle $OPT$ has a right angle at $P$. Then $OT = \sqrt{25 + 144} = 13$. The choice $\sqrt{119}$ treats $PT$ as the longest side.`,
    },
  ],
};
