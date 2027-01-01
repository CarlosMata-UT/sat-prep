import type { SeedModule } from '../types.ts';

// Keeps the backslashes that math needs.
const md = String.raw;
const SKILL = 'Nonlinear functions';

export const lesson2_5: SeedModule = {
  title: '2.5 Quadratic functions and parabolas',
  body: md`## What you will learn

Throw a ball and its path is a curve called a **parabola**. A quadratic function describes that curve. In the last two lessons you solved quadratic equations. Here you read the whole graph: where it starts, where it peaks and where it lands.

By the end of this lesson you will be able to:

- pick out key points from each form of a quadratic
- find the vertex from any form
- explain what the vertex and intercepts mean in a story

### The shape

Every quadratic function can be written as $y = ax^2 + bx + c$.

- If $a$ is **positive**, the parabola opens **up** and has a lowest point.
- If $a$ is **negative**, it opens **down** and has a highest point.

That lowest or highest point is the **vertex**. The graph is a mirror image on either side of it. The mirror line is called the **axis of symmetry**.

### Three forms, three gifts

Each form hands you something for free.

- **Standard form**, $y = ax^2 + bx + c$, gives the **$y$-intercept**: $(0, c)$.
- **Factored form**, $y = a(x - r)(x - s)$, gives the **$x$-intercepts**: $(r, 0)$ and $(s, 0)$.
- **Vertex form**, $y = a(x - h)^2 + k$, gives the **vertex**: $(h, k)$.

Watch the signs. In $y = (x + 3)^2 - 5$, $x + 3$ is $x - (-3)$, so the vertex is $(-3, -5)$.

The SAT often asks which form "displays the minimum value as a constant". That always means vertex form.

### Step by step: finding the vertex

- **From vertex form:** read it.
- **From standard form:** find $x = -\dfrac{b}{2a}$, then put that $x$ back in to find $y$.
- **From factored form:** the vertex is halfway between the $x$-intercepts. Average them, then put that $x$ back in.

### Worked example 1: standard form

*Find the vertex of $f(x) = 2x^2 - 12x + 7$.*

1. $x = -\dfrac{-12}{2(2)} = 3$.
2. $f(3) = 2(9) - 36 + 7 = -11$.
3. The vertex is $(3, -11)$. Since $a = 2$ is positive, $-11$ is the minimum value.

### Worked example 2: factored form

*Find the vertex of $g(x) = -(x - 1)(x - 9)$.*

1. The $x$-intercepts are 1 and 9.
2. Halfway: $\dfrac{1 + 9}{2} = 5$.
3. $g(5) = -(4)(-4) = 16$.
4. The vertex is $(5, 16)$, and it is a maximum because $a = -1$.

### Worked example 3: completing the square

*Write $y = x^2 + 8x + 3$ in vertex form.*

1. Take half of 8, which is 4, and square it: 16.
2. Add and subtract 16: $y = (x^2 + 8x + 16) - 16 + 3$.
3. The parentheses are a perfect square: $y = (x + 4)^2 - 13$.

The vertex is $(-4, -13)$.

### Worked example 4: a story

*The height of a ball, in feet, is $h(t) = -16t^2 + 32t + 48$, where $t$ is the time in seconds after it is thrown.*

- **Starting height:** $h(0) = 48$ feet.
- **Time of the highest point:** $t = -\dfrac{32}{2(-16)} = 1$ second.
- **Greatest height:** $h(1) = -16 + 32 + 48 = 64$ feet.
- **When it lands:** set $h(t) = 0$. Divide by $-16$: $t^2 - 2t - 3 = 0$, so $(t - 3)(t + 1) = 0$. Time can't be negative, so it lands after 3 seconds.

"When" asks for $t$. "How high" asks for $h$.

### Worked example 5: a harder question

*A parabola has vertex $(2, -9)$ and passes through $(5, 0)$. What is its equation in factored form?*

1. Use vertex form: $y = a(x - 2)^2 - 9$.
2. Put in $(5, 0)$: $0 = 9a - 9$, so $a = 1$.
3. Use symmetry: 5 is 3 to the right of the vertex, so the other $x$-intercept is 3 to the left, at $-1$.
4. The equation is $y = (x - 5)(x + 1)$.

### Common traps

- **Sign of $h$.** $(x - 4)^2$ puts the vertex at $x = +4$.
- **Giving the $x$-value** when asked for the maximum or minimum **value**, which is a $y$-value.
- **Forgetting the 2** in $-\frac{b}{2a}$.
- **Saying the vertex is the $y$-intercept.** That is only true when $b = 0$.

### Try it yourself

1. What is the vertex of $y = -3(x - 2)^2 + 10$? Is it a maximum or a minimum?
2. What is the minimum value of $y = x^2 - 6x + 1$?
3. A parabola crosses the $x$-axis at $-4$ and $10$. What is the $x$-coordinate of its vertex?

**Answers**

1. $(2, 10)$. It opens down, so this is a maximum.
2. The vertex is at $x = 3$, and $9 - 18 + 1 = -8$.
3. Halfway: $\frac{-4 + 10}{2} = 3$.
`,
  resources: [
    { type: 'khan', title: 'Khan Academy: Advanced math', url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier' },
    { type: 'link', title: 'College Board: official SAT practice', url: 'https://satsuite.collegeboard.org/practice' },
    { type: 'link', title: 'Desmos graphing calculator', url: 'https://www.desmos.com/calculator' },
  ],
  questions: [
    {
      skill: SKILL,
      prompt: 'The function $f$ is defined by $f(x) = x^2 - 5x + 2$. What is the value of $f(4)$?',
      choices: [
        '$6$',
        '$-18$',
        '$38$',
        '$-2$',
      ],
      answer: 'D',
      explanation: '$f(4) = 16 - 20 + 2 = -2$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the vertex of the graph of $y = (x - 4)^2 + 7$ in the $xy$-plane?',
      choices: [
        '$(4, 7)$',
        '$(-4, 7)$',
        '$(4, -7)$',
        '$(7, 4)$',
      ],
      answer: 'A',
      explanation: 'In $y = a(x - h)^2 + k$, the vertex is $(h, k)$. Here $h = 4$ and $k = 7$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the $y$-intercept of the graph of $y = 3x^2 - 7x + 5$ in the $xy$-plane?',
      choices: [
        '$(0, 3)$',
        '$(0, 5)$',
        '$(0, -7)$',
        '$(5, 0)$',
      ],
      answer: 'B',
      explanation: 'When $x = 0$, $y = 5$.',
    },
    {
      skill: SKILL,
      prompt: 'What are the $x$-intercepts of the graph of $y = (x + 2)(x - 8)$ in the $xy$-plane?',
      choices: [
        '$(-2, 0)$ and $(8, 0)$',
        '$(2, 0)$ and $(-8, 0)$',
        '$(0, -2)$ and $(0, 8)$',
        '$(-16, 0)$ and $(0, 0)$',
      ],
      answer: 'A',
      explanation: '$y = 0$ when $x + 2 = 0$ or $x - 8 = 0$, which gives $x = -2$ and $x = 8$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the minimum value of the function $f(x) = (x + 6)^2 - 11$?',
      choices: [
        '$-6$',
        '$6$',
        '$25$',
        '$-11$',
      ],
      answer: 'D',
      explanation: 'The squared part is never below 0, so the smallest output is $-11$. It happens at $x = -6$.',
    },
    {
      skill: SKILL,
      prompt: 'What is the $x$-coordinate of the vertex of the graph of $y = x^2 - 14x + 20$?',
      choices: [
        '$-7$',
        '$7$',
        '$14$',
        '$-29$',
      ],
      answer: 'B',
      explanation: md`$x = -\frac{b}{2a} = \frac{14}{2} = 7$. The choice $-29$ is the $y$-coordinate.`,
    },
    {
      skill: SKILL,
      prompt: 'What is the maximum value of the function $g(x) = -2x^2 + 8x + 1$?',
      choices: [
        '$2$',
        '$1$',
        '$25$',
        '$9$',
      ],
      answer: 'D',
      explanation: md`The vertex is at $x = -\frac{8}{2(-2)} = 2$. Then $g(2) = -8 + 16 + 1 = 9$.`,
    },
    {
      skill: SKILL,
      prompt: 'The graph of a quadratic function crosses the $x$-axis at $(-3, 0)$ and $(11, 0)$. What is the $x$-coordinate of the vertex?',
      choices: [
        '$7$',
        '$8$',
        '$4$',
        '$14$',
      ],
      answer: 'C',
      explanation: md`The vertex is halfway between the $x$-intercepts: $\frac{-3 + 11}{2} = 4$.`,
    },
    {
      skill: SKILL,
      prompt: 'The function $f(x) = x^2 - 10x + 16$ can be written in different forms. Which form shows the minimum value of $f$ as a constant?',
      choices: [
        '$f(x) = (x - 2)(x - 8)$',
        '$f(x) = (x - 5)^2 - 9$',
        '$f(x) = x(x - 10) + 16$',
        '$f(x) = (x - 4)^2 - 2x$',
      ],
      answer: 'B',
      explanation: "Vertex form shows the minimum as the number added at the end. Here the minimum is $-9$. The other forms are equal to $f$ but don't show it.",
    },
    {
      skill: SKILL,
      prompt: 'Which equation is equivalent to $y = x^2 + 6x + 2$?',
      choices: [
        '$y = (x + 3)^2 + 2$',
        '$y = (x + 6)^2 - 34$',
        '$y = (x + 3)^2 - 7$',
        '$y = (x + 3)^2 + 11$',
      ],
      answer: 'C',
      explanation: 'Half of 6 is 3, and $(x + 3)^2 = x^2 + 6x + 9$. Since $2 - 9 = -7$, the equation is $y = (x + 3)^2 - 7$.',
    },
    {
      skill: SKILL,
      prompt: 'The function $h(t) = -5t^2 + 30t + 2$ models the height, in meters, of a ball $t$ seconds after it is thrown. What is the best interpretation of 2 in this context?',
      choices: [
        'The ball reaches its greatest height after 2 seconds.',
        'The ball is in the air for 2 seconds.',
        'The ball is thrown from a height of 2 meters.',
        'The greatest height of the ball is 2 meters.',
      ],
      answer: 'C',
      explanation: md`The constant 2 is $h(0)$, the height at the moment of the throw. The greatest height happens later, at $t = -\frac{30}{2(-5)} = 3$ seconds.`,
    },
    {
      skill: SKILL,
      prompt: 'The function $h(t) = -16t^2 + 96t$ gives the height, in feet, of a rocket $t$ seconds after launch. What is the greatest height, in feet, that the rocket reaches?',
      choices: [
        '$3$',
        '$96$',
        '$144$',
        '$288$',
      ],
      answer: 'C',
      explanation: md`The vertex is at $t = \frac{96}{32} = 3$. Then $h(3) = -144 + 288 = 144$. The choice 3 is the time.`,
    },
    {
      skill: SKILL,
      prompt: 'A parabola has its vertex at $(3, -4)$ and passes through $(5, 8)$. Which equation defines the parabola?',
      choices: [
        '$y = 6(x - 3)^2 - 4$',
        '$y = 3(x + 3)^2 - 4$',
        '$y = (x - 3)^2 - 4$',
        '$y = 3(x - 3)^2 - 4$',
      ],
      answer: 'D',
      explanation: 'Use $y = a(x - 3)^2 - 4$. With $(5, 8)$: $8 = 4a - 4$, so $a = 3$.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = x^2$ is shifted 2 units right and 5 units down. Which equation defines the new graph?',
      choices: [
        '$y = (x + 2)^2 - 5$',
        '$y = (x - 5)^2 - 2$',
        '$y = (x - 2)^2 - 5$',
        '$y = (x - 2)^2 + 5$',
      ],
      answer: 'C',
      explanation: 'The vertex moves from $(0, 0)$ to $(2, -5)$, so $h = 2$ and $k = -5$.',
    },
    {
      skill: SKILL,
      prompt: 'For the quadratic function $f$, $f(1) = 12$ and $f(7) = 12$. What is the $x$-coordinate of the vertex of the graph of $y = f(x)$?',
      choices: [
        '$3$',
        '$6$',
        '$12$',
        '$4$',
      ],
      answer: 'D',
      explanation: 'Points with the same height are the same distance from the axis of symmetry. Halfway between 1 and 7 is 4.',
    },
    {
      skill: SKILL,
      prompt: 'A farmer uses 40 meters of fence to enclose a rectangular pen. If the width is $w$ meters, the area is $A(w) = w(20 - w)$ square meters. What is the greatest possible area, in square meters?',
      choices: [
        '$10$',
        '$100$',
        '$200$',
        '$400$',
      ],
      answer: 'B',
      explanation: 'The zeros are 0 and 20, so the vertex is at $w = 10$. Then $A(10) = 10(10) = 100$. The choice 10 is the width.',
    },
    {
      skill: SKILL,
      prompt: 'The graph of $y = ax^2 + bx + c$ opens downward and its vertex is $(2, 6)$. Which statement must be true?',
      choices: [
        'The equation $ax^2 + bx + c = 8$ has no real solutions.',
        'The value of $a$ is positive.',
        'The value of $c$ is 6.',
        'The graph never crosses the $x$-axis.',
      ],
      answer: 'A',
      explanation: 'The greatest output is 6, so the function never reaches 8. Since the graph opens down from a point above the $x$-axis, it does cross that axis twice.',
    },
    {
      skill: SKILL,
      prompt: 'In the $xy$-plane, the graph of $y = x^2 + bx + 9$ has its vertex on the $x$-axis, and $b$ is a positive constant. What is the value of $b$?',
      choices: [
        '$6$',
        '$3$',
        '$9$',
        '$36$',
      ],
      answer: 'A',
      explanation: 'A vertex on the $x$-axis means exactly one zero, so $b^2 - 36 = 0$. Since $b$ is positive, $b = 6$.',
    },
    {
      skill: SKILL,
      prompt: 'The function $f$ is defined by $f(x) = (x - 3)(x - 9)$. For what value of $x$ does $f(x)$ reach its minimum?',
      choices: [
        '$6$',
        '$-9$',
        '$3$',
        '$12$',
      ],
      answer: 'A',
      explanation: 'The minimum is at the vertex, halfway between the zeros 3 and 9, so $x = 6$. The choice $-9$ is the minimum value, $f(6)$.',
    },
    {
      skill: SKILL,
      prompt: 'A store finds that its daily profit, in dollars, is $P(x) = -2(x - 25)^2 + 800$ when it sells a lamp for $x$ dollars. For which prices is the profit equal to 0?',
      choices: [
        md`\$25 only`,
        md`\$5 and \$45`,
        md`\$20 and \$30`,
        md`\$0 and \$50`,
      ],
      answer: 'B',
      explanation: md`Solve $2(x - 25)^2 = 800$: $(x - 25)^2 = 400$, so $x - 25 = 20$ or $-20$. The prices are \$45 and \$5.`,
    },
  ],
};
