import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Area and volume';

export const lesson4_1: SeedModule = {
  title: '4.1 Area and volume',
  body: md`## What you will learn

Area measures how much flat space a shape covers. Volume measures how much a solid holds. The SAT gives you a reference sheet with the main formulas, so memorizing isn't the hard part. The hard part is choosing the right measurements and combining shapes.

By the end of this lesson you will be able to:

- find areas of triangles, circles and combined shapes
- find the volume and surface area of common solids
- predict what happens when a shape is enlarged

### The formulas you need

**Flat shapes**

- Rectangle: $A = lw$
- Triangle: $A = \frac{1}{2}bh$
- Trapezoid: $A = \frac{1}{2}(b_1 + b_2)h$
- Circle: $A = \pi r^2$, and the distance around is $C = 2\pi r$

**Solids**

- Box: $V = lwh$
- Cylinder: $V = \pi r^2 h$
- Cone: $V = \frac{1}{3}\pi r^2 h$
- Pyramid: $V = \frac{1}{3}lwh$
- Sphere: $V = \frac{4}{3}\pi r^3$

The trapezoid formula is not on the reference sheet. A box and a cylinder follow one idea: **area of the base times height**. Solids that come to a point, such as cones and pyramids, hold one third of that.

### Step by step

1. **Sketch** the shape and label every measurement. The SAT may describe a shape in words only.
2. Write the **formula** before you put numbers in.
3. Check whether you have the **radius or the diameter**.
4. Put in the numbers and solve.
5. Check the **units**: square units for area, cubic units for volume.

### Worked example 1: a triangle's height

*A triangle has a base of 14 cm and an area of 63 square cm. What is its height?*

1. $A = \frac{1}{2}bh$
2. $63 = \frac{1}{2}(14)h = 7h$
3. $h = 9$ cm

The height always meets the base at a right angle. A slanted side is not the height.

### Worked example 2: combining shapes

*A rectangular yard is 20 feet by 12 feet. A circular pond with a diameter of 6 feet is inside it. What area is not covered by the pond?*

1. Yard: $20 \cdot 12 = 240$.
2. Pond: the radius is 3, so the area is $\pi(3)^2 = 9\pi$.
3. Subtract: $240 - 9\pi$ square feet, or about 212.

Leave $\pi$ in your answer if the choices have it.

### Worked example 3: working backward from volume

*A cylinder has a volume of $200\pi$ cubic inches and a height of 8 inches. What is its diameter?*

1. $\pi r^2 (8) = 200\pi$
2. Divide by $8\pi$: $r^2 = 25$, so $r = 5$.
3. The question asks for the **diameter**: 10 inches.

### Surface area

Surface area is the total area of the outside. For a box, add up three pairs of faces:

$$
SA = 2lw + 2lh + 2wh
$$

For a cube with side $s$, there are six equal squares, so $SA = 6s^2$.

### What happens when you enlarge a shape

If every length is multiplied by $k$:

- lengths and perimeters are multiplied by $k$
- **areas** are multiplied by $k^2$
- **volumes** are multiplied by $k^3$

### Worked example 4: enlarging

*The sides of a cube are tripled. How many times as large is the new volume?*

Here $k = 3$, so the volume is $3^3 = 27$ times as large. The surface area is $3^2 = 9$ times as large.

### Worked example 5: a harder question

*A cone and a cylinder have the same volume and the same radius. The cylinder is 7 cm tall. How tall is the cone?*

1. Set the volumes equal: $\frac{1}{3}\pi r^2 h = \pi r^2 (7)$.
2. Divide both sides by $\pi r^2$: $\frac{1}{3}h = 7$.
3. So $h = 21$ cm.

You never needed the radius. When a letter isn't given, it often cancels.

### Common traps

- **Using the diameter as the radius.**
- **Forgetting $\frac{1}{2}$** for triangles or $\frac{1}{3}$ for cones and pyramids.
- **Doubling the area when the sides double.** It becomes 4 times as large.
- **Mixing units**, such as feet and inches.

### Try it yourself

1. What is the area of a circle with a circumference of $12\pi$?
2. What is the volume of a box that is 3 by 5 by 8?
3. A square's sides are multiplied by 5. By what number is its area multiplied?

**Answers**

1. $2\pi r = 12\pi$, so $r = 6$ and the area is $36\pi$.
2. $3 \cdot 5 \cdot 8 = 120$ cubic units.
3. $5^2 = 25$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Geometry and trigonometry', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'What is the area, in square inches, of a triangle with a base of 12 inches and a height of 7 inches?',
      choices: [
        '$42$',
        '$84$',
        '$19$',
        '$21$',
      ],
      answer: 'A',
      explanation: md`$A = \frac{1}{2}(12)(7) = 42$.`,
    },
    {
      skill: SKILL,
      prompt: 'A circle has a radius of 9. What is its area?',
      choices: [
        md`$81\pi$`,
        md`$18\pi$`,
        md`$9\pi$`,
        md`$324\pi$`,
      ],
      answer: 'A',
      explanation: md`$A = \pi r^2 = 81\pi$. The choice $18\pi$ is the circumference.`,
    },
    {
      skill: SKILL,
      prompt: 'A rectangular box is 4 cm wide, 6 cm long and 10 cm high. What is its volume, in cubic centimeters?',
      choices: [
        '$20$',
        '$248$',
        '$240$',
        '$120$',
      ],
      answer: 'C',
      explanation: md`$4 \cdot 6 \cdot 10 = 240$. The choice 248 is the surface area.`,
    },
    {
      skill: SKILL,
      prompt: 'A circle has a diameter of 14. What is its circumference?',
      choices: [
        md`$7\pi$`,
        md`$14\pi$`,
        md`$28\pi$`,
        md`$49\pi$`,
      ],
      answer: 'B',
      explanation: md`The radius is 7, so $C = 2\pi(7) = 14\pi$.`,
    },
    {
      skill: SKILL,
      prompt: 'A cylinder has a radius of 3 meters and a height of 5 meters. What is its volume, in cubic meters?',
      choices: [
        md`$15\pi$`,
        md`$45\pi$`,
        md`$30\pi$`,
        md`$75\pi$`,
      ],
      answer: 'B',
      explanation: md`$V = \pi(3)^2(5) = 45\pi$.`,
    },
    {
      skill: SKILL,
      prompt: 'A trapezoid has parallel sides of length 8 and 14 and a height of 6. What is its area?',
      choices: [
        '$132$',
        '$84$',
        '$48$',
        '$66$',
      ],
      answer: 'D',
      explanation: md`$A = \frac{1}{2}(8 + 14)(6) = 66$.`,
    },
    {
      skill: SKILL,
      prompt: 'A cone has a radius of 6 and a height of 10. What is its volume?',
      choices: [
        md`$360\pi$`,
        md`$60\pi$`,
        md`$20\pi$`,
        md`$120\pi$`,
      ],
      answer: 'D',
      explanation: md`$V = \frac{1}{3}\pi(6)^2(10) = 120\pi$.`,
    },
    {
      skill: SKILL,
      prompt: 'A rectangle has an area of 96 square feet and a width of 8 feet. What is its perimeter, in feet?',
      choices: [
        '$12$',
        '$20$',
        '$40$',
        '$104$',
      ],
      answer: 'C',
      explanation: md`The length is $96 \div 8 = 12$. The perimeter is $2(8 + 12) = 40$.`,
    },
    {
      skill: SKILL,
      prompt: 'A cube has a surface area of 150 square inches. What is its volume, in cubic inches?',
      choices: [
        '$25$',
        '$625$',
        '$250$',
        '$125$',
      ],
      answer: 'D',
      explanation: '$6s^2 = 150$, so $s^2 = 25$ and $s = 5$. The volume is $5^3 = 125$.',
    },
    {
      skill: SKILL,
      prompt: 'The side lengths of a square are multiplied by 4. By what number is the area multiplied?',
      choices: [
        '$16$',
        '$4$',
        '$8$',
        '$64$',
      ],
      answer: 'A',
      explanation: 'Areas are multiplied by $k^2 = 4^2 = 16$.',
    },
    {
      skill: SKILL,
      prompt: 'A sphere has a radius of 3. What is its volume?',
      choices: [
        md`$12\pi$`,
        md`$36\pi$`,
        md`$27\pi$`,
        md`$108\pi$`,
      ],
      answer: 'B',
      explanation: md`$V = \frac{4}{3}\pi(3)^3 = \frac{4}{3}(27)\pi = 36\pi$.`,
    },
    {
      skill: SKILL,
      prompt: 'A rectangular garden is 15 meters by 10 meters. A path 1 meter wide goes all the way around the outside of it. What is the area of the path, in square meters?',
      choices: [
        '$26$',
        '$54$',
        '$204$',
        '$50$',
      ],
      answer: 'B',
      explanation: 'With the path, the rectangle is 17 by 12, or 204 square meters. Subtract the garden: $204 - 150 = 54$.',
    },
    {
      skill: SKILL,
      prompt: md`A cylinder has a volume of $108\pi$ and a radius of 6. What is its height?`,
      choices: [
        '$18$',
        '$9$',
        '$3$',
        '$6$',
      ],
      answer: 'C',
      explanation: md`$\pi(36)h = 108\pi$, so $h = 3$.`,
    },
    {
      skill: SKILL,
      prompt: 'The radius of a sphere is doubled. The new volume is how many times the original volume?',
      choices: [
        '$2$',
        '$4$',
        '$6$',
        '$8$',
      ],
      answer: 'D',
      explanation: 'Volumes are multiplied by $k^3 = 2^3 = 8$.',
    },
    {
      skill: SKILL,
      prompt: 'A pyramid has a square base with sides of 9 feet and a height of 8 feet. What is its volume, in cubic feet?',
      choices: [
        '$648$',
        '$216$',
        '$324$',
        '$72$',
      ],
      answer: 'B',
      explanation: md`$V = \frac{1}{3}(9)(9)(8) = 216$.`,
    },
    {
      skill: SKILL,
      prompt: 'A tank is a box 50 cm long, 40 cm wide and 30 cm high. It is filled with water to a depth of 18 cm. How many more cubic centimeters of water are needed to fill it?',
      choices: [
        '$36000$',
        '$60000$',
        '$24000$',
        '$12000$',
      ],
      answer: 'C',
      explanation: md`The empty part is $30 - 18 = 12$ cm high: $50 \cdot 40 \cdot 12 = 24{,}000$.`,
    },
    {
      skill: SKILL,
      prompt: 'A circle is drawn inside a square so that it touches all four sides. The square has sides of 10. What is the area inside the square but outside the circle?',
      choices: [
        md`$100 - 100\pi$`,
        md`$40 - 10\pi$`,
        md`$100 - 25\pi$`,
        md`$25\pi - 20$`,
      ],
      answer: 'C',
      explanation: md`The circle's diameter is 10, so its radius is 5 and its area is $25\pi$. The square's area is 100.`,
    },
    {
      skill: SKILL,
      prompt: 'Two similar rectangles have areas of 20 and 180. The shorter side of the smaller rectangle is 4. What is the length of the shorter side of the larger rectangle?',
      choices: [
        '$36$',
        '$9$',
        '$8$',
        '$12$',
      ],
      answer: 'D',
      explanation: md`The area is multiplied by 9, so lengths are multiplied by $\sqrt{9} = 3$. Then $4 \cdot 3 = 12$.`,
    },
    {
      skill: SKILL,
      prompt: 'The length of a rectangle is 3 times its width, and its area is 147. What is its length?',
      choices: [
        '$21$',
        '$7$',
        '$49$',
        '$28$',
      ],
      answer: 'A',
      explanation: md`$w \cdot 3w = 147$, so $w^2 = 49$ and $w = 7$. The length is $3 \cdot 7 = 21$.`,
    },
    {
      skill: SKILL,
      prompt: 'A solid metal cylinder with radius 4 and height 9 is melted and made into cones with radius 2 and height 3. How many cones can be made?',
      choices: [
        '$36$',
        '$12$',
        '$48$',
        '$6$',
      ],
      answer: 'A',
      explanation: md`The cylinder has volume $\pi(16)(9) = 144\pi$. Each cone has volume $\frac{1}{3}\pi(4)(3) = 4\pi$. Then $144\pi \div 4\pi = 36$.`,
    },
  ],
};
