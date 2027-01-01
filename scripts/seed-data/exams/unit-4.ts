import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILLS = {
  a: 'Area and volume',
  l: 'Lines, angles, and triangles',
  t: 'Right triangles and trigonometry',
  c: 'Circles',
};

export const exam4: SeedModule = {
  title: 'Unit 4 exam: Geometry and trigonometry',
  quizSize: 20,
  body: md`## About this exam

This exam covers every lesson in the unit. It has 20 questions, and the topics are mixed together as they are on the SAT. None of the questions come from the lesson quizzes.

It tests:

- area and volume
- lines, angles and triangles
- right triangles and trigonometry
- circles

### Before you start

1. Look back at the "Common traps" part of each lesson in the unit.
2. Redo one worked example from any lesson that felt hard, without looking at the steps.
3. Get paper, a pencil and a calculator.

### While you work

- There is no timer. On the real test you would have about 32 minutes for 20 questions.
- Answer everything. A blank counts as wrong, so a guess can only help.
- Check that you answered what was asked. Solving for $x$ when the question wants $2x$ is the easiest way to lose a point.

### After you finish

Read the explanation for every question you missed. If you missed two or more on the same topic, go back to that lesson before you move on.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Geometry and trigonometry', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
  ],
  questions: [
    {
      skill: SKILLS.a,
      prompt: 'A triangle has a base of 18 and a height of 7. What is its area?',
      choices: [
        '$126$',
        '$25$',
        '$63$',
        '$31.5$',
      ],
      answer: 'C',
      explanation: md`The area is $\frac{1}{2}(18)(7) = 63$.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'A rectangle has a perimeter of 50 inches and a length of 16 inches. What is its area, in square inches?',
      choices: [
        '$544$',
        '$9$',
        '$800$',
        '$144$',
      ],
      answer: 'D',
      explanation: md`The width is $25 - 16 = 9$, so the area is $16 \cdot 9 = 144$.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'A cylinder has a radius of 5 and a height of 8. What is its volume?',
      choices: [
        md`$80\pi$`,
        md`$200\pi$`,
        md`$40\pi$`,
        md`$320\pi$`,
      ],
      answer: 'B',
      explanation: md`$V = \pi r^2 h = \pi(25)(8) = 200\pi$.`,
    },
    {
      skill: SKILLS.a,
      prompt: md`A sphere has a radius of 6. What is its volume? (The volume of a sphere is $\frac{4}{3}\pi r^3$.)`,
      choices: [
        md`$48\pi$`,
        md`$288\pi$`,
        md`$216\pi$`,
        md`$864\pi$`,
      ],
      answer: 'B',
      explanation: md`$\frac{4}{3}\pi(216) = 288\pi$.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'A cube has a surface area of 150 square centimeters. What is its volume, in cubic centimeters?',
      choices: [
        '$25$',
        '$125$',
        '$225$',
        '$750$',
      ],
      answer: 'B',
      explanation: 'Each of the 6 faces has an area of 25, so each edge is 5. The volume is $5^3 = 125$.',
    },
    {
      skill: SKILLS.a,
      prompt: md`A circular table top has an area of $64\pi$ square inches. What is its circumference, in inches?`,
      choices: [
        md`$16\pi$`,
        md`$8\pi$`,
        md`$32\pi$`,
        md`$128\pi$`,
      ],
      answer: 'A',
      explanation: md`From $\pi r^2 = 64\pi$, $r = 8$. The circumference is $2\pi(8) = 16\pi$.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'A square with side length 10 has a circle inside it that touches all four sides. What is the area of the part of the square outside the circle?',
      choices: [
        md`$100 - 100\pi$`,
        md`$100 - 10\pi$`,
        md`$100 - 25\pi$`,
        md`$40 - 10\pi$`,
      ],
      answer: 'C',
      explanation: md`The circle has a radius of 5, so its area is $25\pi$. Subtract it from $10^2 = 100$.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'A box without a lid has a base of 6 inches by 4 inches and a height of 3 inches. What is the total area of its outside surface, in square inches?',
      choices: [
        '$108$',
        '$84$',
        '$72$',
        '$60$',
      ],
      answer: 'B',
      explanation: md`The base is 24. The sides are $2(6 \cdot 3) + 2(4 \cdot 3) = 60$. The total is 84. Counting a lid gives 108.`,
    },
    {
      skill: SKILLS.a,
      prompt: 'The edges of a cube are multiplied by 3. By what number is its volume multiplied?',
      choices: [
        '$9$',
        '$3$',
        '$27$',
        '$81$',
      ],
      answer: 'C',
      explanation: 'Volume scales with the cube of the length factor: $3^3 = 27$.',
    },
    {
      skill: SKILLS.a,
      prompt: md`A pyramid has a square base with sides of 9 meters and a height of 10 meters. What is its volume, in cubic meters? (The volume of a pyramid is $\frac{1}{3}$ of the area of the base times the height.)`,
      choices: [
        '$810$',
        '$30$',
        '$270$',
        '$405$',
      ],
      answer: 'C',
      explanation: md`The base area is 81, so $V = \frac{1}{3}(81)(10) = 270$.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`Two angles form a straight line. One measures $(3x + 12)^\circ$ and the other measures $(2x + 18)^\circ$. What is the value of $x$?`,
      choices: [
        '$30$',
        '$12$',
        '$6$',
        '$66$',
      ],
      answer: 'A',
      explanation: md`The angles add to $180^\circ$: $5x + 30 = 180$, so $x = 30$.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`In triangle $ABC$, angle $A$ measures $38^\circ$ and angle $B$ is a right angle. What is the measure, in degrees, of angle $C$?`,
      choices: [
        '$52$',
        '$142$',
        '$62$',
        '$48$',
      ],
      answer: 'A',
      explanation: '$180 - 90 - 38 = 52$.',
    },
    {
      skill: SKILLS.l,
      prompt: md`In an isosceles triangle, one angle measures $110^\circ$. What is the measure, in degrees, of each of the other two angles?`,
      choices: [
        '$70$',
        '$55$',
        '$110$',
        '$35$',
      ],
      answer: 'D',
      explanation: md`Two angles of $110^\circ$ would be too much, so the other two are equal: $(180 - 110) \div 2 = 35$.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`Parallel lines $a$ and $b$ are crossed by line $t$. One of the angles at line $a$ measures $65^\circ$. Which could be the measure of an angle at line $b$?`,
      choices: [
        md`$115^\circ$`,
        md`$25^\circ$`,
        md`$130^\circ$`,
        md`$155^\circ$`,
      ],
      answer: 'A',
      explanation: md`Every angle at either line is $65^\circ$ or its supplement, $180^\circ - 65^\circ = 115^\circ$.`,
    },
    {
      skill: SKILLS.l,
      prompt: 'Triangles $ABC$ and $DEF$ are similar, where $A$, $B$ and $C$ correspond to $D$, $E$ and $F$. If $AB = 6$, $BC = 10$ and $DE = 15$, what is the length of $EF$?',
      choices: [
        '$19$',
        '$9$',
        '$4$',
        '$25$',
      ],
      answer: 'D',
      explanation: md`The scale factor is $15 \div 6 = 2.5$, so $EF = 2.5 \cdot 10 = 25$.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`Triangle $PQR$ is congruent to triangle $XYZ$, where $P$, $Q$ and $R$ correspond to $X$, $Y$ and $Z$. Angle $P$ measures $41^\circ$ and angle $Y$ measures $79^\circ$. What is the measure, in degrees, of angle $R$?`,
      choices: [
        '$60$',
        '$79$',
        '$41$',
        '$120$',
      ],
      answer: 'A',
      explanation: md`Angle $Q$ equals angle $Y$, which is $79^\circ$. So angle $R$ is $180 - 41 - 79 = 60$.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`An exterior angle of a triangle measures $128^\circ$. One of the two interior angles not next to it measures $71^\circ$. What is the measure, in degrees, of the other?`,
      choices: [
        '$52$',
        '$109$',
        '$71$',
        '$57$',
      ],
      answer: 'D',
      explanation: 'An exterior angle equals the sum of the two interior angles not next to it: $128 - 71 = 57$. The choice 52 is the interior angle next to it.',
    },
    {
      skill: SKILLS.l,
      prompt: 'In triangle $ABC$, point $D$ lies on $AB$ and point $E$ lies on $AC$, and $DE$ is parallel to $BC$. If $AD = 4$, $DB = 8$ and $DE = 5$, what is the length of $BC$?',
      choices: [
        '$10$',
        '$13$',
        '$15$',
        '$9$',
      ],
      answer: 'C',
      explanation: md`Triangles $ADE$ and $ABC$ are similar. $AB = 12$, so the scale factor is $12 \div 4 = 3$ and $BC = 15$. Using $8 \div 4$ gives 10, which is wrong.`,
    },
    {
      skill: SKILLS.l,
      prompt: md`The sum of the interior angles of a polygon with $n$ sides is $(n - 2) \cdot 180^\circ$. What is the measure, in degrees, of each angle of a regular hexagon?`,
      choices: [
        '$720$',
        '$108$',
        '$60$',
        '$120$',
      ],
      answer: 'D',
      explanation: md`A hexagon has 6 sides: $(6 - 2) \cdot 180 = 720$. Each of the 6 equal angles is $720 \div 6 = 120$.`,
    },
    {
      skill: SKILLS.l,
      prompt: 'Which pair of facts is enough to prove that two triangles are similar?',
      choices: [
        'Two angles of one triangle equal two angles of the other.',
        'One side of one triangle equals one side of the other.',
        'One angle of one triangle equals one angle of the other.',
        'The two triangles have perimeters that are equal.',
      ],
      answer: 'A',
      explanation: 'If two pairs of angles are equal, the third pair must be too. Triangles with the same three angles are similar.',
    },
    {
      skill: SKILLS.t,
      prompt: 'A right triangle has legs of length 9 and 12. What is the length of its hypotenuse?',
      choices: [
        '$21$',
        '$15$',
        md`$\sqrt{63}$`,
        '$225$',
      ],
      answer: 'B',
      explanation: md`$9^2 + 12^2 = 81 + 144 = 225$, and $\sqrt{225} = 15$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle, $AC = 8$, $BC = 15$ and $AB = 17$. What is $\sin A$?`,
      choices: [
        md`$\frac{8}{17}$`,
        md`$\frac{15}{17}$`,
        md`$\frac{15}{8}$`,
        md`$\frac{8}{15}$`,
      ],
      answer: 'B',
      explanation: md`Sine is opposite over hypotenuse. The side opposite $A$ is $BC = 15$, so $\sin A = \frac{15}{17}$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`If $\sin 28^\circ = k$, which of these is also equal to $k$?`,
      choices: [
        md`$\cos 28^\circ$`,
        md`$\cos 62^\circ$`,
        md`$\sin 62^\circ$`,
        md`$\tan 62^\circ$`,
      ],
      answer: 'B',
      explanation: md`The sine of an angle equals the cosine of its complement: $90^\circ - 28^\circ = 62^\circ$.`,
    },
    {
      skill: SKILLS.t,
      prompt: 'A square has a side length of 6. What is the length of its diagonal?',
      choices: [
        md`$6\sqrt{2}$`,
        md`$6\sqrt{3}$`,
        '$12$',
        md`$3\sqrt{2}$`,
      ],
      answer: 'A',
      explanation: md`The diagonal makes two 45-45-90 triangles with legs of 6, so it is $6\sqrt{2}$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`In a 30-60-90 triangle, the hypotenuse is 18. What is the length of the side opposite the $60^\circ$ angle?`,
      choices: [
        md`$9\sqrt{3}$`,
        '$9$',
        md`$18\sqrt{3}$`,
        md`$9\sqrt{2}$`,
      ],
      answer: 'A',
      explanation: md`The side opposite $30^\circ$ is half the hypotenuse, 9. The side opposite $60^\circ$ is $9\sqrt{3}$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`In right triangle $JKL$, angle $L$ is the right angle and $\tan J = \frac{7}{24}$. What is $\cos J$?`,
      choices: [
        md`$\frac{7}{25}$`,
        md`$\frac{24}{7}$`,
        md`$\frac{25}{24}$`,
        md`$\frac{24}{25}$`,
      ],
      answer: 'D',
      explanation: md`Take an opposite side of 7 and an adjacent side of 24. The hypotenuse is $\sqrt{49 + 576} = 25$, so $\cos J = \frac{24}{25}$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`A ramp rises 3 feet and makes an angle of $30^\circ$ with the ground. How long is the ramp, in feet?`,
      choices: [
        md`$3\sqrt{3}$`,
        '$1.5$',
        '$6$',
        '$9$',
      ],
      answer: 'C',
      explanation: md`$\sin 30^\circ = \frac{3}{L}$, and $\sin 30^\circ = \frac{1}{2}$, so $L = 6$.`,
    },
    {
      skill: SKILLS.t,
      prompt: 'A ship sails 20 miles east and then 21 miles north. How far is it from its starting point, in miles?',
      choices: [
        '$41$',
        '$29$',
        '$1$',
        '$30$',
      ],
      answer: 'B',
      explanation: md`The paths form a right angle: $\sqrt{400 + 441} = \sqrt{841} = 29$.`,
    },
    {
      skill: SKILLS.t,
      prompt: md`In right triangle $ABC$, angle $C$ is the right angle and $\cos A = \frac{3}{5}$. If $AC = 12$, what is the length of $BC$?`,
      choices: [
        '$20$',
        '$9$',
        '$16$',
        '$15$',
      ],
      answer: 'C',
      explanation: md`$\frac{AC}{AB} = \frac{3}{5}$, so $AB = 20$. Then $BC = \sqrt{400 - 144} = 16$.`,
    },
    {
      skill: SKILLS.t,
      prompt: 'An equilateral triangle has sides of length 8. What is its area?',
      choices: [
        md`$32\sqrt{3}$`,
        md`$16\sqrt{3}$`,
        '$32$',
        md`$8\sqrt{3}$`,
      ],
      answer: 'B',
      explanation: md`The height splits it into 30-60-90 triangles, so the height is $4\sqrt{3}$. The area is $\frac{1}{2}(8)(4\sqrt{3}) = 16\sqrt{3}$.`,
    },
    {
      skill: SKILLS.c,
      prompt: 'What is the radius of the circle defined by $(x + 4)^2 + (y - 1)^2 = 49$?',
      choices: [
        '$49$',
        '$24.5$',
        '$4$',
        '$7$',
      ],
      answer: 'D',
      explanation: 'The equation has the form $(x - h)^2 + (y - k)^2 = r^2$, so $r^2 = 49$ and $r = 7$.',
    },
    {
      skill: SKILLS.c,
      prompt: 'Which equation defines a circle with center $(-2, 6)$ and radius 3?',
      choices: [
        '$(x + 2)^2 + (y - 6)^2 = 9$',
        '$(x - 2)^2 + (y + 6)^2 = 9$',
        '$(x + 2)^2 + (y - 6)^2 = 3$',
        '$(x - 2)^2 + (y + 6)^2 = 3$',
      ],
      answer: 'A',
      explanation: "The signs inside the brackets are the opposite of the center's coordinates, and the right side is $3^2 = 9$.",
    },
    {
      skill: SKILLS.c,
      prompt: md`A circle has a radius of 10. What is the length of an arc with a central angle of $72^\circ$?`,
      choices: [
        md`$20\pi$`,
        md`$2\pi$`,
        md`$4\pi$`,
        md`$72\pi$`,
      ],
      answer: 'C',
      explanation: md`$\frac{72}{360} = \frac{1}{5}$ of the circumference, $20\pi$, is $4\pi$.`,
    },
    {
      skill: SKILLS.c,
      prompt: md`What is $210^\circ$ in radians?`,
      choices: [
        md`$\frac{6\pi}{7}$`,
        md`$\frac{5\pi}{6}$`,
        md`$\frac{7\pi}{12}$`,
        md`$\frac{7\pi}{6}$`,
      ],
      answer: 'D',
      explanation: md`Multiply by $\frac{\pi}{180}$: $\frac{210\pi}{180} = \frac{7\pi}{6}$.`,
    },
    {
      skill: SKILLS.c,
      prompt: md`A circle has a radius of 9. What is the area of a sector with a central angle of $40^\circ$?`,
      choices: [
        md`$2\pi$`,
        md`$81\pi$`,
        md`$9\pi$`,
        md`$18\pi$`,
      ],
      answer: 'C',
      explanation: md`$\frac{40}{360} = \frac{1}{9}$ of the circle's area, $81\pi$, is $9\pi$.`,
    },
    {
      skill: SKILLS.c,
      prompt: 'What is the radius of the circle defined by $x^2 + y^2 - 8x + 2y = 8$?',
      choices: [
        '$5$',
        '$25$',
        md`$\sqrt{8}$`,
        '$4$',
      ],
      answer: 'A',
      explanation: 'Complete the squares: $(x - 4)^2 + (y + 1)^2 = 8 + 16 + 1 = 25$. So the radius is 5.',
    },
    {
      skill: SKILLS.c,
      prompt: md`An inscribed angle of a circle cuts off an arc of $86^\circ$. What is the measure, in degrees, of the inscribed angle?`,
      choices: [
        '$86$',
        '$43$',
        '$172$',
        '$94$',
      ],
      answer: 'B',
      explanation: md`An inscribed angle is half the arc it cuts off: $86 \div 2 = 43$.`,
    },
    {
      skill: SKILLS.c,
      prompt: 'The endpoints of a diameter of a circle are $(1, 3)$ and $(7, 11)$. What is the center of the circle?',
      choices: [
        '$(3, 4)$',
        '$(8, 14)$',
        '$(6, 8)$',
        '$(4, 7)$',
      ],
      answer: 'D',
      explanation: md`The center is the midpoint: $\left(\frac{1 + 7}{2}, \frac{3 + 11}{2}\right) = (4, 7)$.`,
    },
    {
      skill: SKILLS.c,
      prompt: 'Line $AB$ is tangent to a circle with center $O$ at point $B$. If $OB = 8$ and $OA = 17$, what is the length of $AB$?',
      choices: [
        '$9$',
        '$25$',
        md`$\sqrt{353}$`,
        '$15$',
      ],
      answer: 'D',
      explanation: md`A radius meets a tangent at a right angle, so $OA$ is the hypotenuse. $AB = \sqrt{289 - 64} = 15$.`,
    },
    {
      skill: SKILLS.c,
      prompt: 'A central angle of 2 radians cuts off an arc of length 14. What is the radius of the circle?',
      choices: [
        '$28$',
        md`$7\pi$`,
        '$7$',
        '$12$',
      ],
      answer: 'C',
      explanation: 'With radians, arc length is radius times angle: $14 = 2r$, so $r = 7$.',
    },
  ],
};
