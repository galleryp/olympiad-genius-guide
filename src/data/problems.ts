export interface Problem {
  id: string;
  olympiadId: string;
  year: number;
  number: number;
  difficulty: "Easy" | "Medium" | "Hard" | "Very Hard";
  topic: string;
  problem: string;
  choices: string[];
  answer: string;
  hints: string[];
  solution: string;
  source?: string;
  conceptTags?: string[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Curated problem bank
//
// Every problem here is original, written to match the level of the real
// contest. Difficulty labels are relative to that contest: "Easy" on the AIME
// is still an AIME problem. Each answer has been checked independently of the
// written solution; keep it that way when adding more.
//
// `answer` is the letter of the correct choice (A-E), including on the AIME,
// where the five choices are integers.
// ─────────────────────────────────────────────────────────────────────────────

type Difficulty = Problem["difficulty"];

const SOURCE = "Original, contest style";

const make = (
  olympiadId: string,
  number: number,
  difficulty: Difficulty,
  topic: string,
  problem: string,
  choices: string[],
  answer: string,
  hints: string[],
  solution: string,
  conceptTags: string[],
): Problem => ({
  id: `${olympiadId}-2026-${number}`,
  olympiadId,
  year: 2026,
  number,
  difficulty,
  topic,
  problem,
  choices,
  answer,
  hints,
  solution,
  source: SOURCE,
  conceptTags,
});

// ─────────────────────────────────────────────
// AMC 8 / AMC 10 / AMC 12 / AIME  (Math)
// ─────────────────────────────────────────────
const mathProblems: Problem[] = [
  // ── AMC 8 ──
  make(
    "amc8", 1, "Easy", "Geometry",
    "A rectangle is cut into four smaller rectangles by one horizontal and one vertical line. The top-left piece has area $6$, the top-right piece has area $15$, and the bottom-left piece has area $10$. What is the area of the bottom-right piece?",
    ["$19$", "$21$", "$25$", "$30$", "$31$"],
    "C",
    [
      "The two top pieces share a height, so their areas are in the same ratio as their widths.",
      "The two left pieces share a width, so the bottom row is $\\tfrac{10}{6}$ as tall as the top row.",
      "Scale the top-right area by the same factor: $15 \\cdot \\tfrac{10}{6}$.",
    ],
    "Pieces in the same row share a height and pieces in the same column share a width, so the areas satisfy $\\dfrac{6}{15} = \\dfrac{10}{x}$. Then $x = \\dfrac{15 \\cdot 10}{6} = \\boxed{25}$.",
    ["geometry", "area", "ratios"],
  ),
  make(
    "amc8", 2, "Medium", "Number Theory",
    "How many positive integers less than $1000$ are divisible by $6$ but not by $9$?",
    ["$55$", "$110$", "$111$", "$147$", "$166$"],
    "C",
    [
      "Count the multiples of $6$ first, then remove the ones that are also multiples of $9$.",
      "A number divisible by both $6$ and $9$ is divisible by their least common multiple, $18$.",
      "There are $166$ multiples of $6$ and $55$ multiples of $18$ below $1000$.",
    ],
    "There are $\\lfloor 999/6 \\rfloor = 166$ multiples of $6$. Those also divisible by $9$ are the multiples of $\\operatorname{lcm}(6,9)=18$, and there are $\\lfloor 999/18 \\rfloor = 55$ of them. The count is $166 - 55 = \\boxed{111}$.",
    ["number-theory", "divisibility", "lcm"],
  ),
  make(
    "amc8", 3, "Medium", "Rates",
    "A train moving at a constant speed takes $20$ seconds to pass a signal pole and $50$ seconds to cross a bridge that is $600$ meters long, from the moment the front enters to the moment the back leaves. How long is the train, in meters?",
    ["$240$", "$300$", "$400$", "$450$", "$600$"],
    "C",
    [
      "Passing a pole means traveling one train length. Crossing the bridge means traveling the bridge plus one train length.",
      "The extra $30$ seconds is exactly the time needed to cover the $600$ meter bridge.",
      "The speed is $600/30 = 20$ m/s. Multiply by the $20$ seconds it takes to pass the pole.",
    ],
    "Let the train have length $L$ and speed $v$. Then $L = 20v$ and $L + 600 = 50v$. Subtracting gives $600 = 30v$, so $v = 20$ m/s and $L = 20 \\cdot 20 = \\boxed{400}$ meters.",
    ["rates", "distance-speed-time"],
  ),
  make(
    "amc8", 4, "Hard", "Counting",
    "How many four-digit positive integers have digits whose product is $12$?",
    ["$24$", "$30$", "$36$", "$48$", "$60$"],
    "C",
    [
      "No digit can be $0$. List the sets of four digits from $1$ to $9$ that multiply to $12$.",
      "The possible digit sets are $\\{1,1,2,6\\}$, $\\{1,1,3,4\\}$ and $\\{1,2,2,3\\}$.",
      "Each set has one repeated digit, so each can be arranged in $\\tfrac{4!}{2!} = 12$ ways.",
    ],
    "Since $12 = 2^2 \\cdot 3$, the digit sets are $\\{1,1,2,6\\}$, $\\{1,1,3,4\\}$ and $\\{1,2,2,3\\}$. Each has exactly one repeated digit, giving $\\dfrac{4!}{2!} = 12$ arrangements each, for a total of $3 \\cdot 12 = \\boxed{36}$.",
    ["counting", "permutations", "casework"],
  ),
  make(
    "amc8", 5, "Hard", "Probability",
    "Two fair six-sided dice are rolled. What is the probability that the product of the two numbers shown is a multiple of $6$?",
    ["$\\dfrac{1}{3}$", "$\\dfrac{5}{12}$", "$\\dfrac{4}{9}$", "$\\dfrac{1}{2}$", "$\\dfrac{7}{12}$"],
    "B",
    [
      "The product needs a factor of $2$ and a factor of $3$. Count the outcomes that fail instead.",
      "The product is odd in $9$ outcomes and is not a multiple of $3$ in $16$ outcomes. Some outcomes fail both ways.",
      "By inclusion-exclusion, $9 + 16 - 4 = 21$ outcomes fail, so $15$ succeed.",
    ],
    "Count the failures among the $36$ outcomes. No factor of $2$: both dice odd, $3 \\cdot 3 = 9$ outcomes. No factor of $3$: neither die shows $3$ or $6$, $4 \\cdot 4 = 16$ outcomes. Both failures at once: both dice in $\\{1,5\\}$, $4$ outcomes. So $9 + 16 - 4 = 21$ outcomes fail and $36 - 21 = 15$ succeed. The probability is $\\dfrac{15}{36} = \\boxed{\\dfrac{5}{12}}$.",
    ["probability", "inclusion-exclusion"],
  ),
  make(
    "amc8", 6, "Very Hard", "Geometry",
    "In rectangle $ABCD$, $AB = 8$ and $BC = 6$. Point $E$ lies on diagonal $\\overline{AC}$ so that $\\overline{BE} \\perp \\overline{AC}$. What is $BE$?",
    ["$\\dfrac{18}{5}$", "$4$", "$\\dfrac{24}{5}$", "$5$", "$\\dfrac{32}{5}$"],
    "C",
    [
      "$BE$ is the altitude from $B$ to the hypotenuse of right triangle $ABC$.",
      "Find $AC$ with the Pythagorean theorem, then write the area of triangle $ABC$ in two ways.",
      "$\\tfrac12 \\cdot 8 \\cdot 6 = \\tfrac12 \\cdot 10 \\cdot BE$.",
    ],
    "Triangle $ABC$ has a right angle at $B$, so $AC = \\sqrt{8^2 + 6^2} = 10$. Its area is $\\tfrac12 \\cdot 8 \\cdot 6 = 24$, and also $\\tfrac12 \\cdot AC \\cdot BE = 5 \\cdot BE$. Therefore $BE = \\boxed{\\dfrac{24}{5}}$.",
    ["geometry", "right-triangles", "area"],
  ),

  // ── AMC 10 ──
  make(
    "amc10", 1, "Easy", "Algebra",
    "Real numbers $x$ and $y$ satisfy $x + y = 7$ and $x^3 + y^3 = 133$. What is $xy$?",
    ["$6$", "$8$", "$10$", "$12$", "$14$"],
    "C",
    [
      "Express $x^3 + y^3$ using only $x + y$ and $xy$.",
      "$x^3 + y^3 = (x+y)^3 - 3xy(x+y)$.",
      "$133 = 343 - 21xy$.",
    ],
    "Using $x^3 + y^3 = (x+y)^3 - 3xy(x+y)$, we get $133 = 343 - 21xy$, so $21xy = 210$ and $xy = \\boxed{10}$. (Indeed $x$ and $y$ are $2$ and $5$.)",
    ["algebra", "symmetric-sums"],
  ),
  make(
    "amc10", 2, "Medium", "Number Theory",
    "How many positive divisors of $12!$ are perfect squares?",
    ["$18$", "$24$", "$30$", "$36$", "$72$"],
    "D",
    [
      "Start with the prime factorization of $12!$.",
      "$12! = 2^{10} \\cdot 3^{5} \\cdot 5^{2} \\cdot 7 \\cdot 11$. A square divisor uses an even exponent on every prime.",
      "Count the even exponents available for each prime and multiply: $6 \\cdot 3 \\cdot 2 \\cdot 1 \\cdot 1$.",
    ],
    "Counting factors of each prime gives $12! = 2^{10} \\cdot 3^{5} \\cdot 5^{2} \\cdot 7 \\cdot 11$. A square divisor has even exponents: $2$ may have exponent $0,2,\\dots,10$ ($6$ choices), $3$ may have $0,2,4$ ($3$ choices), $5$ may have $0,2$ ($2$ choices), and $7$ and $11$ must have exponent $0$. The count is $6 \\cdot 3 \\cdot 2 = \\boxed{36}$.",
    ["number-theory", "divisors", "factorials"],
  ),
  make(
    "amc10", 3, "Medium", "Number Theory",
    "What is the remainder when $7^{2026}$ is divided by $100$?",
    ["$1$", "$7$", "$43$", "$49$", "$51$"],
    "D",
    [
      "Look for a small power of $7$ that leaves remainder $1$ when divided by $100$.",
      "$7^4 = 2401$.",
      "Since $2026 = 4 \\cdot 506 + 2$, the answer is the last two digits of $7^2$.",
    ],
    "Because $7^4 = 2401 \\equiv 1 \\pmod{100}$ and $2026 = 4 \\cdot 506 + 2$, we have $7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 49 \\pmod{100}$. The remainder is $\\boxed{49}$.",
    ["number-theory", "modular-arithmetic"],
  ),
  make(
    "amc10", 4, "Hard", "Geometry",
    "A circle of radius $5$ has a chord $\\overline{AB}$ of length $8$. Point $C$ is on the major arc $AB$ with $AC = BC$. What is $AC$?",
    ["$\\sqrt{65}$", "$6\\sqrt{2}$", "$4\\sqrt{5}$", "$9$", "$4\\sqrt{6}$"],
    "C",
    [
      "Since $AC = BC$, point $C$ lies on the perpendicular bisector of $\\overline{AB}$, which passes through the center.",
      "The center is $\\sqrt{5^2 - 4^2} = 3$ from the chord, so $C$ is $5 + 3 = 8$ from the midpoint of $\\overline{AB}$.",
      "Use the right triangle with legs $4$ and $8$.",
    ],
    "Let $M$ be the midpoint of $\\overline{AB}$ and $O$ the center. Then $OM = \\sqrt{25 - 16} = 3$. Point $C$ is on line $OM$ on the far side of the center, so $CM = 5 + 3 = 8$. In right triangle $AMC$, $AC = \\sqrt{4^2 + 8^2} = \\sqrt{80} = \\boxed{4\\sqrt{5}}$.",
    ["geometry", "circles", "chords"],
  ),
  make(
    "amc10", 5, "Hard", "Probability",
    "A fair coin is flipped $8$ times. What is the probability that no two consecutive flips are both heads?",
    ["$\\dfrac{21}{128}$", "$\\dfrac{55}{256}$", "$\\dfrac{17}{64}$", "$\\dfrac{89}{256}$", "$\\dfrac{3}{8}$"],
    "B",
    [
      "Let $a_n$ be the number of length-$n$ sequences of H and T with no two heads in a row.",
      "A valid sequence ends in T (preceded by any valid sequence of length $n-1$) or in TH (preceded by any valid sequence of length $n-2$), so $a_n = a_{n-1} + a_{n-2}$.",
      "With $a_1 = 2$ and $a_2 = 3$, the values run $2, 3, 5, 8, 13, 21, 34, 55$.",
    ],
    "Let $a_n$ count valid sequences of length $n$. Splitting on the last flip gives $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$, $a_2 = 3$, so $a_8 = 55$. There are $2^8 = 256$ equally likely sequences, so the probability is $\\boxed{\\dfrac{55}{256}}$.",
    ["probability", "recursion", "fibonacci"],
  ),
  make(
    "amc10", 6, "Very Hard", "Number Theory",
    "How many ordered pairs $(m, n)$ of positive integers satisfy $\\dfrac{1}{m} + \\dfrac{1}{n} = \\dfrac{1}{12}$?",
    ["$8$", "$9$", "$12$", "$15$", "$16$"],
    "D",
    [
      "Clear denominators and move everything to one side.",
      "$mn - 12m - 12n = 0$ becomes $(m - 12)(n - 12) = 144$ after adding $144$ to both sides.",
      "Both factors must be positive, so count the positive divisors of $144 = 2^4 \\cdot 3^2$.",
    ],
    "Multiplying by $12mn$ gives $12n + 12m = mn$, so $(m-12)(n-12) = 144$. If both factors were negative they would each be greater than $-12$, making their product less than $144$, so both are positive. Each positive divisor $d$ of $144$ gives one pair $(12 + d,\\ 12 + 144/d)$. Since $144 = 2^4 \\cdot 3^2$ has $5 \\cdot 3 = 15$ divisors, there are $\\boxed{15}$ pairs.",
    ["number-theory", "diophantine", "factoring"],
  ),

  // ── AMC 12 ──
  make(
    "amc12", 1, "Easy", "Polynomials",
    "The polynomial $x^3 - 9x^2 + 23x - 15$ has roots $r$, $s$ and $t$. What is $(r+s)(s+t)(t+r)$?",
    ["$120$", "$144$", "$168$", "$192$", "$207$"],
    "D",
    [
      "By Vieta's formulas, $r + s + t = 9$.",
      "So $r + s = 9 - t$, and similarly for the other two factors.",
      "$(9-r)(9-s)(9-t)$ is the polynomial evaluated at $x = 9$.",
    ],
    "Since $r+s+t = 9$, the product equals $(9-t)(9-r)(9-s) = P(9)$, where $P(x) = (x-r)(x-s)(x-t)$ is the given polynomial. Then $P(9) = 729 - 729 + 207 - 15 = \\boxed{192}$.",
    ["polynomials", "vieta"],
  ),
  make(
    "amc12", 2, "Medium", "Sequences",
    "A sequence is defined by $a_1 = 1$ and $a_{n+1} = \\dfrac{a_n}{1 + 3a_n}$ for $n \\ge 1$. What is $a_{100}$?",
    ["$\\dfrac{1}{100}$", "$\\dfrac{1}{297}$", "$\\dfrac{1}{298}$", "$\\dfrac{1}{300}$", "$\\dfrac{1}{301}$"],
    "C",
    [
      "Take the reciprocal of both sides of the recurrence.",
      "$\\dfrac{1}{a_{n+1}} = \\dfrac{1}{a_n} + 3$, so the reciprocals form an arithmetic sequence.",
      "$\\dfrac{1}{a_{100}} = 1 + 3 \\cdot 99$.",
    ],
    "Taking reciprocals, $\\dfrac{1}{a_{n+1}} = \\dfrac{1 + 3a_n}{a_n} = \\dfrac{1}{a_n} + 3$. So $\\dfrac{1}{a_n}$ is arithmetic with first term $1$ and common difference $3$, giving $\\dfrac{1}{a_{100}} = 1 + 3 \\cdot 99 = 298$ and $a_{100} = \\boxed{\\dfrac{1}{298}}$.",
    ["sequences", "recurrences"],
  ),
  make(
    "amc12", 3, "Medium", "Logarithms",
    "Real numbers $a > b > 1$ satisfy $\\log_a b + \\log_b a = \\dfrac{10}{3}$ and $ab = 256$. What is $a + b$?",
    ["$34$", "$40$", "$68$", "$80$", "$130$"],
    "C",
    [
      "Let $t = \\log_a b$. Then $\\log_b a = \\dfrac{1}{t}$.",
      "$t + \\dfrac1t = \\dfrac{10}{3}$ gives $t = 3$ or $t = \\dfrac13$. Because $b < a$, take $t = \\dfrac13$, so $b = a^{1/3}$.",
      "Then $ab = a^{4/3} = 2^8$.",
    ],
    "Let $t = \\log_a b$, so $t + \\tfrac1t = \\tfrac{10}{3}$ and $3t^2 - 10t + 3 = 0$, giving $t = 3$ or $t = \\tfrac13$. Since $1 < b < a$ we need $0 < t < 1$, so $b = a^{1/3}$. Then $ab = a^{4/3} = 256 = 2^8$, so $a = 2^6 = 64$ and $b = 4$. Thus $a + b = \\boxed{68}$.",
    ["logarithms", "algebra"],
  ),
  make(
    "amc12", 4, "Hard", "Trigonometry",
    "If $\\sin x + \\cos x = \\dfrac12$, what is $\\sin^3 x + \\cos^3 x$?",
    ["$\\dfrac{1}{8}$", "$\\dfrac{5}{16}$", "$\\dfrac{1}{2}$", "$\\dfrac{11}{16}$", "$\\dfrac{13}{16}$"],
    "D",
    [
      "Square the given equation to find $\\sin x \\cos x$.",
      "$1 + 2\\sin x\\cos x = \\dfrac14$, so $\\sin x \\cos x = -\\dfrac38$.",
      "Factor the sum of cubes: $(\\sin x + \\cos x)(1 - \\sin x\\cos x)$.",
    ],
    "Squaring gives $1 + 2\\sin x\\cos x = \\tfrac14$, so $\\sin x\\cos x = -\\tfrac38$. Then $\\sin^3 x + \\cos^3 x = (\\sin x + \\cos x)(\\sin^2 x - \\sin x\\cos x + \\cos^2 x) = \\tfrac12\\left(1 + \\tfrac38\\right) = \\boxed{\\dfrac{11}{16}}$.",
    ["trigonometry", "identities"],
  ),
  make(
    "amc12", 5, "Hard", "Probability",
    "Three real numbers are chosen independently and uniformly at random from the interval $[0, 1]$. What is the probability that the largest of the three is more than twice the smallest?",
    ["$\\dfrac{1}{2}$", "$\\dfrac{5}{8}$", "$\\dfrac{2}{3}$", "$\\dfrac{3}{4}$", "$\\dfrac{7}{8}$"],
    "D",
    [
      "Find the probability of the complement: all three numbers lie in $[m, 2m]$, where $m$ is the smallest.",
      "Condition on which number is smallest and on its value $m$. The other two must land in an interval of length $m$ if $m \\le \\tfrac12$, or $1 - m$ if $m > \\tfrac12$.",
      "The complement is $3\\displaystyle\\int_0^{1/2} m^2\\,dm + 3\\int_{1/2}^{1} (1-m)^2\\,dm$.",
    ],
    "Compute the complement. Any of the three numbers can be the smallest; say it equals $m$. The other two must lie in $[m, \\min(2m, 1)]$, which has length $m$ for $m \\le \\tfrac12$ and $1-m$ otherwise. So the complement has probability $3\\int_0^{1/2} m^2\\,dm + 3\\int_{1/2}^1 (1-m)^2\\,dm = 3\\cdot\\tfrac{1}{24} + 3\\cdot\\tfrac{1}{24} = \\tfrac14$. The requested probability is $1 - \\tfrac14 = \\boxed{\\dfrac34}$.",
    ["probability", "geometric-probability", "integration"],
  ),
  make(
    "amc12", 6, "Very Hard", "Geometry",
    "A triangle has side lengths $13$, $14$ and $15$. What is the distance between its incenter and its circumcenter?",
    ["$\\dfrac{\\sqrt{65}}{8}$", "$1$", "$\\dfrac{9}{8}$", "$\\dfrac{\\sqrt{65}}{4}$", "$\\dfrac{65}{32}$"],
    "A",
    [
      "Euler's formula relates the two centers: $OI^2 = R(R - 2r)$.",
      "The area is $84$ by Heron's formula. Use $r = \\dfrac{K}{s}$ and $R = \\dfrac{abc}{4K}$.",
      "$r = 4$ and $R = \\dfrac{65}{8}$.",
    ],
    "The semiperimeter is $s = 21$ and Heron's formula gives area $K = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$. So $r = \\dfrac{K}{s} = 4$ and $R = \\dfrac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\dfrac{65}{8}$. Euler's formula gives $OI^2 = R(R - 2r) = \\dfrac{65}{8}\\cdot\\dfrac{1}{8} = \\dfrac{65}{64}$, so $OI = \\boxed{\\dfrac{\\sqrt{65}}{8}}$.",
    ["geometry", "triangle-centers", "euler-formula"],
  ),

  // ── AIME ──
  make(
    "aime", 1, "Easy", "Number Theory",
    "Find the remainder when $1 \\cdot 1! + 2 \\cdot 2! + 3 \\cdot 3! + \\cdots + 50 \\cdot 50!$ is divided by $1000$.",
    ["$0$", "$1$", "$499$", "$999$", "$720$"],
    "D",
    [
      "Rewrite each term so the sum telescopes.",
      "$k \\cdot k! = (k+1)! - k!$.",
      "The sum equals $51! - 1$, and $51!$ is divisible by $1000$.",
    ],
    "Since $k \\cdot k! = (k+1)! - k!$, the sum telescopes to $51! - 1! = 51! - 1$. Because $51!$ contains at least three factors of $2$ and three factors of $5$, it is divisible by $1000$. The remainder is $1000 - 1 = \\boxed{999}$.",
    ["number-theory", "telescoping", "factorials"],
  ),
  make(
    "aime", 2, "Medium", "Number Theory",
    "How many of the integers from $1$ to $1000$, inclusive, can be written as the difference of the squares of two nonnegative integers?",
    ["$500$", "$625$", "$749$", "$750$", "$751$"],
    "D",
    [
      "Write $a^2 - b^2 = (a-b)(a+b)$ and notice the two factors have the same parity.",
      "Every odd number $2k+1 = (k+1)^2 - k^2$ works, and every multiple of $4$ works: $4k = (k+1)^2 - (k-1)^2$.",
      "Numbers that are $2$ more than a multiple of $4$ never work. Count them.",
    ],
    "The factors $a-b$ and $a+b$ have the same parity, so $a^2-b^2$ is either odd or a multiple of $4$. Both kinds are achievable: $2k+1 = (k+1)^2 - k^2$ and $4k = (k+1)^2 - (k-1)^2$. So exactly the numbers congruent to $2 \\pmod 4$ fail. There are $250$ of those from $1$ to $1000$, leaving $1000 - 250 = \\boxed{750}$.",
    ["number-theory", "difference-of-squares", "parity"],
  ),
  make(
    "aime", 3, "Medium", "Geometry",
    "In triangle $ABC$, $AB = 13$, $BC = 14$ and $CA = 15$. Let $I$ be the incenter. Find $BI^2$.",
    ["$40$", "$45$", "$52$", "$61$", "$65$"],
    "C",
    [
      "Drop a perpendicular from $I$ to side $\\overline{BC}$. Its length is the inradius.",
      "The tangent length from $B$ to the incircle is $s - CA$, where $s$ is the semiperimeter.",
      "With $s = 21$ and area $84$: tangent length $6$ and inradius $4$.",
    ],
    "The semiperimeter is $s = 21$ and the area is $84$, so the inradius is $r = \\tfrac{84}{21} = 4$. The incircle touches $\\overline{BC}$ at a point $T$ with $BT = s - CA = 21 - 15 = 6$. Triangle $BTI$ has a right angle at $T$, so $BI^2 = 6^2 + 4^2 = \\boxed{52}$.",
    ["geometry", "incircle", "tangent-lengths"],
  ),
  make(
    "aime", 4, "Hard", "Probability",
    "A token starts at $0$ on the number line. On each move a fair coin is flipped, and the token moves forward $1$ on heads or $2$ on tails. The probability that the token lands exactly on $8$ at some point is $\\dfrac{m}{n}$, where $m$ and $n$ are relatively prime positive integers. Find $m + n$.",
    ["$171$", "$256$", "$341$", "$427$", "$683$"],
    "D",
    [
      "Let $p_k$ be the probability that the token ever lands on $k$. Think about where it was just before reaching $k$.",
      "$p_k = \\tfrac12 p_{k-1} + \\tfrac12 p_{k-2}$ with $p_0 = 1$ and $p_1 = \\tfrac12$.",
      "The values run $1, \\tfrac12, \\tfrac34, \\tfrac58, \\tfrac{11}{16}, \\tfrac{21}{32}, \\tfrac{43}{64}, \\tfrac{85}{128}, \\dots$",
    ],
    "Let $p_k$ be the probability of landing on $k$. The token reaches $k$ from $k-1$ by a head or from $k-2$ by a tail, so $p_k = \\tfrac12 p_{k-1} + \\tfrac12 p_{k-2}$ with $p_0 = 1$, $p_1 = \\tfrac12$. Computing forward: $\\tfrac34, \\tfrac58, \\tfrac{11}{16}, \\tfrac{21}{32}, \\tfrac{43}{64}, \\tfrac{85}{128}, \\tfrac{171}{256}$. So $p_8 = \\dfrac{171}{256}$, which is in lowest terms, and $m + n = \\boxed{427}$.",
    ["probability", "recursion"],
  ),
  make(
    "aime", 5, "Hard", "Combinatorics",
    "Find the number of nonempty subsets of $\\{1, 2, 3, \\dots, 12\\}$ that contain no two consecutive integers.",
    ["$143$", "$232$", "$233$", "$376$", "$377$"],
    "D",
    [
      "Let $s_n$ be the number of subsets of $\\{1,\\dots,n\\}$, including the empty set, with no two consecutive elements.",
      "Either $n$ is left out ($s_{n-1}$ ways) or $n$ is included and $n-1$ is left out ($s_{n-2}$ ways).",
      "With $s_1 = 2$ and $s_2 = 3$, find $s_{12}$ and subtract the empty set.",
    ],
    "Let $s_n$ count such subsets of $\\{1,\\dots,n\\}$ including the empty set. Then $s_n = s_{n-1} + s_{n-2}$ with $s_1 = 2$, $s_2 = 3$, giving $2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377$. So $s_{12} = 377$, and removing the empty set leaves $\\boxed{376}$.",
    ["combinatorics", "recursion", "fibonacci"],
  ),
  make(
    "aime", 6, "Very Hard", "Number Theory",
    "Find the number of ordered triples $(a, b, c)$ of positive integers such that $\\operatorname{lcm}(a, b, c) = 72$.",
    ["$343$", "$481$", "$703$", "$729$", "$1728$"],
    "C",
    [
      "Since $72 = 2^3 \\cdot 3^2$, handle each prime separately and multiply the counts.",
      "For the prime $2$: each of $a, b, c$ has an exponent from $0$ to $3$, and the largest of the three must be exactly $3$.",
      "Triples of exponents with maximum exactly $e$: $(e+1)^3 - e^3$.",
    ],
    "Write $72 = 2^3 \\cdot 3^2$. For the prime $2$, the exponents in $a, b, c$ each lie in $\\{0,1,2,3\\}$ with maximum exactly $3$: $4^3 - 3^3 = 37$ ways. For the prime $3$, the exponents lie in $\\{0,1,2\\}$ with maximum exactly $2$: $3^3 - 2^3 = 19$ ways. The choices are independent, so there are $37 \\cdot 19 = \\boxed{703}$ triples.",
    ["number-theory", "lcm", "counting"],
  ),
];

// ─────────────────────────────────────────────
// USAPhO  (Physics)
// ─────────────────────────────────────────────
const physicsProblems: Problem[] = [
  make(
    "uspho", 1, "Easy", "Kinematics",
    "A ball is thrown from the edge of a cliff $25\\text{ m}$ above level ground with speed $20\\text{ m/s}$ at $30^\\circ$ above the horizontal. Ignoring air resistance and taking $g = 10\\text{ m/s}^2$, how long is the ball in the air?",
    ["$2.0\\text{ s}$", "$2.4\\text{ s}$", "$3.0\\text{ s}$", "$3.4\\text{ s}$", "$4.5\\text{ s}$"],
    "D",
    [
      "Only the vertical motion sets the flight time.",
      "The initial vertical velocity is $20\\sin 30^\\circ = 10\\text{ m/s}$ and the vertical displacement is $-25\\text{ m}$.",
      "Solve $-25 = 10t - 5t^2$ for the positive root.",
    ],
    "Take up as positive. With $v_{0y} = 20\\sin30^\\circ = 10\\text{ m/s}$: $-25 = 10t - 5t^2$, so $t^2 - 2t - 5 = 0$ and $t = 1 + \\sqrt{6} \\approx \\boxed{3.4\\text{ s}}$.",
    ["kinematics", "projectile-motion"],
  ),
  make(
    "uspho", 2, "Medium", "Rotational Dynamics",
    "Blocks of mass $3\\text{ kg}$ and $1\\text{ kg}$ hang from the ends of a light string that passes over a pulley. The pulley is a uniform disk of mass $4\\text{ kg}$ that turns on a frictionless axle, and the string does not slip on it. What is the magnitude of the blocks' acceleration?",
    ["$\\dfrac{g}{6}$", "$\\dfrac{g}{4}$", "$\\dfrac{g}{3}$", "$\\dfrac{g}{2}$", "$\\dfrac{2g}{3}$"],
    "C",
    [
      "Because the pulley has mass, the tension is different on the two sides of the string.",
      "Write Newton's second law for each block and $\\tau = I\\alpha$ for the pulley, with $I = \\tfrac12 MR^2$ and $a = \\alpha R$.",
      "The pulley acts like an extra mass of $\\tfrac12 M$: $a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2 + \\tfrac12 M}$.",
    ],
    "Let $T_1$ and $T_2$ be the tensions on the heavy and light sides. Then $3g - T_1 = 3a$, $T_2 - g = a$, and for the pulley $(T_1 - T_2)R = \\tfrac12 (4)R^2 \\cdot \\tfrac{a}{R}$, so $T_1 - T_2 = 2a$. Adding the three equations: $2g = (3 + 1 + 2)a$, giving $a = \\boxed{\\dfrac{g}{3}}$.",
    ["rotation", "atwood-machine", "moment-of-inertia"],
  ),
  make(
    "uspho", 3, "Medium", "Momentum and Energy",
    "A block of mass $m$ is released from rest at height $h$ on a frictionless ramp. At the bottom it collides with and sticks to a block of mass $2m$ at rest. The combined blocks then slide onto a rough horizontal surface with coefficient of kinetic friction $\\mu$. How far do they slide on the rough surface before stopping?",
    ["$\\dfrac{h}{9\\mu}$", "$\\dfrac{h}{3\\mu}$", "$\\dfrac{2h}{9\\mu}$", "$\\dfrac{h}{\\mu}$", "$\\dfrac{h}{27\\mu}$"],
    "A",
    [
      "There are three stages. Decide what is conserved in each: energy on the ramp, momentum in the collision, and neither on the rough surface.",
      "The first block arrives with speed $\\sqrt{2gh}$. After the perfectly inelastic collision the speed is one third of that.",
      "Friction decelerates the pair at $\\mu g$. Use $v^2 = 2\\mu g d$.",
    ],
    "At the bottom of the ramp $v = \\sqrt{2gh}$. Momentum conservation in the collision gives $mv = 3m v'$, so $v' = \\tfrac{v}{3}$. On the rough surface the deceleration is $\\mu g$, so $d = \\dfrac{v'^2}{2\\mu g} = \\dfrac{2gh/9}{2\\mu g} = \\boxed{\\dfrac{h}{9\\mu}}$.",
    ["momentum", "energy", "inelastic-collisions", "friction"],
  ),
  make(
    "uspho", 4, "Hard", "Rolling Motion",
    "A uniform solid sphere is released from rest on a plane inclined at angle $\\theta$ to the horizontal. What is the minimum coefficient of static friction for which the sphere rolls without slipping?",
    ["$\\dfrac{2}{7}\\tan\\theta$", "$\\dfrac{2}{5}\\tan\\theta$", "$\\dfrac{1}{3}\\tan\\theta$", "$\\dfrac{5}{7}\\tan\\theta$", "$\\tan\\theta$"],
    "A",
    [
      "Friction provides the only torque about the center of the sphere.",
      "Use $mg\\sin\\theta - f = ma$ and $fR = \\tfrac25 mR^2 \\cdot \\tfrac{a}{R}$ to find $a$ and $f$.",
      "$a = \\tfrac57 g\\sin\\theta$ and $f = \\tfrac27 mg\\sin\\theta$. Compare $f$ with $\\mu N$.",
    ],
    "Along the incline, $mg\\sin\\theta - f = ma$. About the center, $fR = I\\alpha = \\tfrac25 mR^2 \\cdot \\tfrac{a}{R}$, so $f = \\tfrac25 ma$. Substituting gives $a = \\tfrac57 g\\sin\\theta$ and $f = \\tfrac27 mg\\sin\\theta$. Rolling without slipping requires $f \\le \\mu mg\\cos\\theta$, so $\\mu \\ge \\boxed{\\dfrac27\\tan\\theta}$.",
    ["rolling", "static-friction", "moment-of-inertia"],
  ),
  make(
    "uspho", 5, "Hard", "Gravitation",
    "A satellite moves in a circular orbit of radius $R$ around a planet. A brief engine burn increases its speed by a factor of $\\sqrt{1.5}$ without changing its direction of motion. What is the satellite's greatest distance from the center of the planet in its new orbit?",
    ["$1.5R$", "$2R$", "$2.5R$", "$3R$", "$4R$"],
    "D",
    [
      "The burn point becomes the closest point of a new elliptical orbit.",
      "Use the vis-viva equation $v^2 = GM\\left(\\dfrac{2}{r} - \\dfrac{1}{a}\\right)$ at $r = R$ to find the semi-major axis $a$.",
      "After the burn $v^2 = 1.5\\,\\dfrac{GM}{R}$, which gives $a = 2R$.",
    ],
    "Before the burn, $v_0^2 = \\dfrac{GM}{R}$. After it, $v^2 = 1.5\\,\\dfrac{GM}{R}$. Vis-viva at $r = R$: $\\dfrac{1.5}{R} = \\dfrac{2}{R} - \\dfrac{1}{a}$, so $a = 2R$. The burn point is periapsis at distance $R$, and periapsis plus apoapsis equals $2a = 4R$. The greatest distance is $4R - R = \\boxed{3R}$.",
    ["gravitation", "orbits", "vis-viva"],
  ),
  make(
    "uspho", 6, "Very Hard", "Oscillations",
    "A uniform thin rod of length $L$ is pivoted about a horizontal axis perpendicular to the rod at a point $\\dfrac{L}{4}$ from its center. What is the period of small oscillations?",
    ["$2\\pi\\sqrt{\\dfrac{L}{3g}}$", "$2\\pi\\sqrt{\\dfrac{7L}{12g}}$", "$2\\pi\\sqrt{\\dfrac{2L}{3g}}$", "$2\\pi\\sqrt{\\dfrac{L}{4g}}$", "$2\\pi\\sqrt{\\dfrac{7L}{48g}}$"],
    "B",
    [
      "This is a physical pendulum: $T = 2\\pi\\sqrt{\\dfrac{I}{mgd}}$, where $d$ is the distance from the pivot to the center of mass.",
      "Use the parallel-axis theorem with $d = \\dfrac{L}{4}$.",
      "$I = \\dfrac{mL^2}{12} + \\dfrac{mL^2}{16} = \\dfrac{7mL^2}{48}$.",
    ],
    "By the parallel-axis theorem, $I = \\dfrac{mL^2}{12} + m\\left(\\dfrac{L}{4}\\right)^2 = \\dfrac{7mL^2}{48}$. For a physical pendulum, $T = 2\\pi\\sqrt{\\dfrac{I}{mgd}} = 2\\pi\\sqrt{\\dfrac{7mL^2/48}{mgL/4}} = \\boxed{2\\pi\\sqrt{\\dfrac{7L}{12g}}}$.",
    ["oscillations", "physical-pendulum", "parallel-axis"],
  ),
];

// ─────────────────────────────────────────────
// USABO  (Biology)
// ─────────────────────────────────────────────
const biologyProblems: Problem[] = [
  make(
    "usabo", 1, "Easy", "Enzyme Kinetics",
    "A purely competitive inhibitor is added to an enzyme-catalyzed reaction. Compared with the uninhibited reaction, how do the apparent $K_m$ and $V_{max}$ change?",
    [
      "$K_m$ increases; $V_{max}$ is unchanged",
      "$K_m$ is unchanged; $V_{max}$ decreases",
      "$K_m$ decreases; $V_{max}$ decreases",
      "$K_m$ increases; $V_{max}$ decreases",
      "$K_m$ decreases; $V_{max}$ is unchanged",
    ],
    "A",
    [
      "A competitive inhibitor binds the active site, so it competes directly with substrate.",
      "Ask what happens at very high substrate concentration.",
      "Enough substrate outcompetes the inhibitor, so the maximum rate is still reachable, but more substrate is needed to reach half of it.",
    ],
    "A competitive inhibitor binds only the free enzyme at the active site. Raising the substrate concentration displaces it, so $V_{max}$ is unchanged. Because more substrate is needed to reach half of $V_{max}$, the apparent $K_m$ increases. On a Lineweaver-Burk plot the lines cross on the $y$-axis.",
    ["enzymes", "inhibition", "michaelis-menten"],
  ),
  make(
    "usabo", 2, "Medium", "Genetics",
    "A plant heterozygous for two linked genes ($AB/ab$) is test-crossed to an $ab/ab$ plant. The offspring are $410$ $AB$, $390$ $ab$, $105$ $Ab$ and $95$ $aB$. What is the map distance between the two genes?",
    ["$10$ cM", "$20$ cM", "$25$ cM", "$40$ cM", "$80$ cM"],
    "B",
    [
      "In a test cross, each offspring phenotype reveals the gamete it received from the heterozygous parent.",
      "The two rare classes are the recombinants.",
      "Map distance in cM equals the percentage of offspring that are recombinant.",
    ],
    "The parental classes are $AB$ and $ab$ ($800$ offspring). The recombinant classes are $Ab$ and $aB$: $105 + 95 = 200$ out of $1000$. The recombination frequency is $20\\%$, so the genes are $\\boxed{20\\text{ cM}}$ apart.",
    ["genetics", "linkage", "recombination"],
  ),
  make(
    "usabo", 3, "Medium", "Population Genetics",
    "An autosomal recessive disorder affects $1$ in $2500$ newborns in a population in Hardy-Weinberg equilibrium. Approximately what fraction of the population are carriers?",
    ["$1$ in $1250$", "$1$ in $625$", "$1$ in $100$", "$1$ in $50$", "$1$ in $25$"],
    "E",
    [
      "Affected individuals are homozygous recessive, with frequency $q^2$.",
      "$q = \\sqrt{1/2500} = 0.02$, so $p = 0.98$.",
      "Carriers have frequency $2pq$.",
    ],
    "$q^2 = \\tfrac{1}{2500}$ gives $q = 0.02$ and $p = 0.98$. The carrier frequency is $2pq = 2(0.98)(0.02) = 0.0392$, about $\\boxed{1 \\text{ in } 25}$.",
    ["population-genetics", "hardy-weinberg"],
  ),
  make(
    "usabo", 4, "Hard", "Cell Respiration",
    "Isolated, actively respiring mitochondria are treated with 2,4-dinitrophenol (DNP), which carries protons across the inner mitochondrial membrane. Which change is observed immediately?",
    [
      "Oxygen consumption decreases and ATP synthesis decreases",
      "Oxygen consumption increases and ATP synthesis decreases",
      "Oxygen consumption increases and ATP synthesis increases",
      "Oxygen consumption is unchanged and ATP synthesis decreases",
      "Oxygen consumption decreases and ATP synthesis increases",
    ],
    "B",
    [
      "DNP is an uncoupler: it lets protons leak back into the matrix without passing through ATP synthase.",
      "With the proton gradient collapsing, what happens to the back-pressure on the electron transport chain?",
      "Electron transport speeds up, so more oxygen is reduced, but the energy is released as heat instead of being used to make ATP.",
    ],
    "DNP dissipates the proton-motive force. ATP synthase loses its driving force, so ATP synthesis falls. The electron transport chain no longer pumps against a steep gradient, so electron flow accelerates and oxygen consumption rises, with the energy released as heat.",
    ["cell-respiration", "chemiosmosis", "uncouplers"],
  ),
  make(
    "usabo", 5, "Hard", "Physiology",
    "Red blood cells stored for several weeks lose most of their 2,3-bisphosphoglycerate (2,3-BPG). Immediately after a large transfusion of such blood, how does the hemoglobin in the transfused cells behave compared with normal?",
    [
      "Lower oxygen affinity; the dissociation curve shifts right; more oxygen is unloaded in tissues",
      "Higher oxygen affinity; the dissociation curve shifts left; less oxygen is unloaded in tissues",
      "Higher oxygen affinity; the dissociation curve shifts right; more oxygen is unloaded in tissues",
      "Lower oxygen affinity; the dissociation curve shifts left; less oxygen is unloaded in tissues",
      "Oxygen affinity is unchanged, but total oxygen-carrying capacity falls",
    ],
    "B",
    [
      "2,3-BPG binds deoxyhemoglobin and stabilizes the low-affinity T state.",
      "Without it, hemoglobin favors the high-affinity R state.",
      "Higher affinity moves the curve left, and hemoglobin holds on to oxygen at tissue $P_{O_2}$.",
    ],
    "2,3-BPG binds in the central cavity of deoxyhemoglobin and stabilizes the T state, lowering oxygen affinity. When it is depleted, affinity rises and the dissociation curve shifts left ($P_{50}$ falls). Loading in the lungs is fine, but less oxygen is released at tissue oxygen pressures until the cells regenerate 2,3-BPG.",
    ["physiology", "hemoglobin", "oxygen-transport"],
  ),
  make(
    "usabo", 6, "Very Hard", "Gene Regulation",
    "An E. coli partial diploid has the chromosomal genotype $I^- P^+ O^+ Z^+$ and carries a plasmid with $I^+ P^+ O^c Z^-$. Here $I^-$ makes no functional repressor, $O^c$ is an operator that cannot bind repressor, and $Z^-$ makes no functional $\\beta$-galactosidase. How is functional $\\beta$-galactosidase expressed?",
    [
      "Never expressed",
      "Expressed only when lactose is present",
      "Expressed only when lactose is absent",
      "Expressed whether or not lactose is present",
      "Expressed at half the normal level whether or not lactose is present",
    ],
    "B",
    [
      "Decide which elements act in trans (a diffusible product) and which act in cis (only on the DNA they are part of).",
      "The repressor made from the plasmid's $I^+$ diffuses and can bind the chromosome's normal operator.",
      "The $O^c$ operator only affects the plasmid's own $Z$ gene, which is nonfunctional.",
    ],
    "The only functional $Z$ gene is on the chromosome, next to a wild-type operator $O^+$. The plasmid's $I^+$ supplies repressor in trans, which binds that operator without lactose and is released when lactose (as allolactose) is present. The plasmid's $O^c$ acts only in cis, on a $Z^-$ gene that makes no working enzyme. So functional enzyme is inducible: made $\\boxed{\\text{only when lactose is present}}$.",
    ["gene-regulation", "lac-operon", "cis-trans"],
  ),
];

// ─────────────────────────────────────────────
// USNCO  (Chemistry)
// ─────────────────────────────────────────────
const chemistryProblems: Problem[] = [
  make(
    "usnco", 1, "Easy", "Stoichiometry",
    "When $25.0\\text{ mL}$ of $0.200\\text{ M AgNO}_3$ is mixed with $15.0\\text{ mL}$ of $0.150\\text{ M CaCl}_2$, what mass of $\\text{AgCl}$ ($M = 143.3\\text{ g/mol}$) precipitates?",
    ["$0.322\\text{ g}$", "$0.645\\text{ g}$", "$0.717\\text{ g}$", "$1.29\\text{ g}$", "$1.43\\text{ g}$"],
    "B",
    [
      "Find the moles of $\\text{Ag}^+$ and of $\\text{Cl}^-$. Each formula unit of $\\text{CaCl}_2$ supplies two chloride ions.",
      "$\\text{Ag}^+$: $5.00\\text{ mmol}$. $\\text{Cl}^-$: $2 \\times 2.25 = 4.50\\text{ mmol}$.",
      "Chloride is limiting, so $4.50\\text{ mmol}$ of $\\text{AgCl}$ forms.",
    ],
    "Moles of $\\text{Ag}^+ = 0.0250 \\times 0.200 = 5.00\\times10^{-3}$. Moles of $\\text{Cl}^- = 2 \\times 0.0150 \\times 0.150 = 4.50\\times10^{-3}$. Chloride is limiting, so $4.50\\times10^{-3}\\text{ mol}$ of $\\text{AgCl}$ forms: $4.50\\times10^{-3} \\times 143.3 = \\boxed{0.645\\text{ g}}$.",
    ["stoichiometry", "limiting-reagent", "precipitation"],
  ),
  make(
    "usnco", 2, "Medium", "Acids and Bases",
    "What is the pH of a $0.10\\text{ M}$ solution of $\\text{NH}_4\\text{Cl}$? For $\\text{NH}_3$, $K_b = 1.8\\times10^{-5}$.",
    ["$2.87$", "$4.74$", "$5.13$", "$7.00$", "$9.26$"],
    "C",
    [
      "$\\text{NH}_4^+$ is the conjugate acid of a weak base, so the solution is acidic.",
      "$K_a = \\dfrac{K_w}{K_b} = 5.6\\times10^{-10}$.",
      "$[\\text{H}^+] \\approx \\sqrt{K_a \\cdot 0.10}$.",
    ],
    "$K_a(\\text{NH}_4^+) = \\dfrac{1.0\\times10^{-14}}{1.8\\times10^{-5}} = 5.6\\times10^{-10}$. Then $[\\text{H}^+] = \\sqrt{(5.6\\times10^{-10})(0.10)} = 7.5\\times10^{-6}\\text{ M}$ and $\\text{pH} = \\boxed{5.13}$.",
    ["acids-bases", "hydrolysis", "weak-acid"],
  ),
  make(
    "usnco", 3, "Medium", "Thermodynamics",
    "For the decomposition $\\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)$, $\\Delta H^\\circ = +178\\text{ kJ/mol}$ and $\\Delta S^\\circ = +161\\text{ J/(mol}\\cdot\\text{K)}$. Assuming these values do not change with temperature, above approximately what temperature is the reaction spontaneous under standard conditions?",
    ["$298\\text{ K}$", "$904\\text{ K}$", "$1106\\text{ K}$", "$1380\\text{ K}$", "$2870\\text{ K}$"],
    "C",
    [
      "The reaction becomes spontaneous when $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ drops below zero.",
      "Set $\\Delta G^\\circ = 0$ and solve for $T$.",
      "Convert units first: $178\\text{ kJ} = 178{,}000\\text{ J}$.",
    ],
    "Setting $\\Delta G^\\circ = 0$: $T = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\dfrac{178{,}000\\text{ J/mol}}{161\\text{ J/(mol}\\cdot\\text{K)}} \\approx \\boxed{1106\\text{ K}}$. Above this temperature the $T\\Delta S^\\circ$ term outweighs $\\Delta H^\\circ$.",
    ["thermodynamics", "gibbs-free-energy"],
  ),
  make(
    "usnco", 4, "Hard", "Kinetics",
    "A first-order reaction is $75\\%$ complete after $40$ minutes. How long after the start is it $99\\%$ complete?",
    ["$53\\text{ min}$", "$80\\text{ min}$", "$106\\text{ min}$", "$133\\text{ min}$", "$160\\text{ min}$"],
    "D",
    [
      "$75\\%$ complete means one quarter remains, which is two half-lives.",
      "The half-life is $20$ minutes.",
      "$1\\%$ remaining takes $\\log_2 100 \\approx 6.64$ half-lives.",
    ],
    "After two half-lives $25\\%$ remains, so $t_{1/2} = 20\\text{ min}$. For $1\\%$ remaining, $\\left(\\tfrac12\\right)^n = 0.01$ gives $n = \\dfrac{\\ln 100}{\\ln 2} = 6.64$ half-lives, or $6.64 \\times 20 \\approx \\boxed{133\\text{ min}}$.",
    ["kinetics", "first-order", "half-life"],
  ),
  make(
    "usnco", 5, "Hard", "Buffers and Titrations",
    "A $50.0\\text{ mL}$ sample of $0.100\\text{ M}$ acetic acid ($K_a = 1.8\\times10^{-5}$) is titrated with $0.100\\text{ M NaOH}$. What is the pH after $20.0\\text{ mL}$ of base has been added?",
    ["$4.14$", "$4.35$", "$4.57$", "$4.74$", "$4.92$"],
    "C",
    [
      "Before the equivalence point the mixture is a buffer of acetic acid and acetate.",
      "$2.00\\text{ mmol}$ of acetate has formed and $3.00\\text{ mmol}$ of acetic acid remains.",
      "$\\text{pH} = \\text{p}K_a + \\log\\dfrac{2.00}{3.00}$.",
    ],
    "Initial acid: $5.00\\text{ mmol}$. Added base: $2.00\\text{ mmol}$, which converts that much acid to acetate, leaving $3.00\\text{ mmol}$ of acid. By Henderson-Hasselbalch, $\\text{pH} = 4.74 + \\log\\dfrac{2.00}{3.00} = 4.74 - 0.18 = \\boxed{4.57}$.",
    ["buffers", "titration", "henderson-hasselbalch"],
  ),
  make(
    "usnco", 6, "Very Hard", "Solubility Equilibria",
    "What is the molar solubility of $\\text{Mg(OH)}_2$ ($K_{sp} = 5.6\\times10^{-12}$) in a solution buffered at $\\text{pH} = 10.00$?",
    [
      "$5.6\\times10^{-8}\\text{ M}$",
      "$1.1\\times10^{-4}\\text{ M}$",
      "$2.8\\times10^{-4}\\text{ M}$",
      "$5.6\\times10^{-4}\\text{ M}$",
      "$5.6\\times10^{-2}\\text{ M}$",
    ],
    "D",
    [
      "The buffer fixes $[\\text{OH}^-]$, so dissolving $\\text{Mg(OH)}_2$ does not change it.",
      "At $\\text{pH}\\ 10.00$, $[\\text{OH}^-] = 1.0\\times10^{-4}\\text{ M}$.",
      "$[\\text{Mg}^{2+}] = \\dfrac{K_{sp}}{[\\text{OH}^-]^2}$.",
    ],
    "At $\\text{pH}\\ 10.00$, $\\text{pOH} = 4.00$ and $[\\text{OH}^-] = 1.0\\times10^{-4}\\text{ M}$, held constant by the buffer. Then $[\\text{Mg}^{2+}] = \\dfrac{5.6\\times10^{-12}}{(1.0\\times10^{-4})^2} = \\boxed{5.6\\times10^{-4}\\text{ M}}$. (Using $K_{sp} = 4s^3$ would be wrong here, because the hydroxide does not come only from the solid.)",
    ["solubility", "ksp", "common-ion"],
  ),
];

// ─────────────────────────────────────────────
// Science Bowl
// ─────────────────────────────────────────────
const scienceBowlProblems: Problem[] = [
  make(
    "sciencebowl", 1, "Easy", "Chemistry",
    "CHEMISTRY, Multiple Choice. Which of the following molecules is T-shaped?\nW) $\\text{XeF}_4$   X) $\\text{ClF}_3$   Y) $\\text{SF}_4$   Z) $\\text{PCl}_3$",
    ["W) $\\text{XeF}_4$", "X) $\\text{ClF}_3$", "Y) $\\text{SF}_4$", "Z) $\\text{PCl}_3$"],
    "B",
    [
      "Count the electron domains around each central atom, including lone pairs.",
      "A T-shape comes from five electron domains with two lone pairs.",
      "Chlorine in $\\text{ClF}_3$ has three bonding pairs and two lone pairs.",
    ],
    "$\\text{ClF}_3$ has five electron domains around chlorine: three bonds and two lone pairs. The lone pairs take equatorial positions of the trigonal bipyramid, leaving a T-shape. $\\text{XeF}_4$ is square planar, $\\text{SF}_4$ is a seesaw and $\\text{PCl}_3$ is trigonal pyramidal. Answer: **X**.",
    ["chemistry", "vsepr", "molecular-geometry"],
  ),
  make(
    "sciencebowl", 2, "Medium", "Biology",
    "BIOLOGY, Multiple Choice. During DNA replication, which enzyme relieves the supercoiling that builds up ahead of the replication fork?\nW) Helicase   X) Primase   Y) Topoisomerase   Z) DNA ligase",
    ["W) Helicase", "X) Primase", "Y) Topoisomerase", "Z) DNA ligase"],
    "C",
    [
      "Unwinding the double helix twists the DNA ahead of the fork more tightly.",
      "The enzyme you want cuts and rejoins DNA strands to release that strain.",
      "In bacteria the version of this enzyme is called DNA gyrase.",
    ],
    "Helicase separates the strands, which overwinds the DNA ahead of the fork. **Topoisomerase** relieves that torsional strain by cutting, swiveling and rejoining the DNA. Primase lays down RNA primers and ligase seals nicks. Answer: **Y**.",
    ["biology", "dna-replication", "enzymes"],
  ),
  make(
    "sciencebowl", 3, "Medium", "Physics",
    "PHYSICS, Multiple Choice. A $2.0$ microfarad capacitor charged to $12$ volts is disconnected from its battery and connected in parallel with an uncharged $4.0$ microfarad capacitor. What is the final voltage across the pair?\nW) $3.0$ V   X) $4.0$ V   Y) $6.0$ V   Z) $8.0$ V",
    ["W) $3.0$ V", "X) $4.0$ V", "Y) $6.0$ V", "Z) $8.0$ V"],
    "B",
    [
      "With the battery removed, total charge is conserved.",
      "The initial charge is $Q = CV = 24$ microcoulombs.",
      "In parallel the capacitances add to $6.0$ microfarads.",
    ],
    "The charge $Q = (2.0\\,\\mu\\text{F})(12\\text{ V}) = 24\\,\\mu\\text{C}$ is shared by a combined capacitance of $6.0\\,\\mu\\text{F}$, so $V = \\dfrac{24}{6.0} = 4.0\\text{ V}$. Answer: **X**.",
    ["physics", "capacitors", "charge-conservation"],
  ),
  make(
    "sciencebowl", 4, "Hard", "Earth and Space",
    "EARTH AND SPACE, Multiple Choice. The Chandrasekhar limit, about $1.4$ solar masses, is the maximum mass of which type of object?\nW) A main-sequence star   X) A white dwarf   Y) A neutron star   Z) A stellar black hole",
    ["W) A main-sequence star", "X) A white dwarf", "Y) A neutron star", "Z) A stellar black hole"],
    "B",
    [
      "The limit comes from a balance between gravity and a quantum pressure.",
      "That pressure is electron degeneracy pressure.",
      "Exceeding this limit can lead to a Type Ia supernova.",
    ],
    "A **white dwarf** is held up by electron degeneracy pressure, which cannot support more than about $1.4$ solar masses. The corresponding limit for neutron stars is the Tolman-Oppenheimer-Volkoff limit. Answer: **X**.",
    ["astronomy", "stellar-evolution", "white-dwarfs"],
  ),
  make(
    "sciencebowl", 5, "Hard", "Math",
    "MATH, Multiple Choice. What is the sum of the infinite series $\\dfrac12 + \\dfrac24 + \\dfrac38 + \\dfrac4{16} + \\cdots$, whose $n$th term is $\\dfrac{n}{2^n}$?\nW) $1$   X) $\\dfrac32$   Y) $2$   Z) $4$",
    ["W) $1$", "X) $\\dfrac32$", "Y) $2$", "Z) $4$"],
    "C",
    [
      "Call the sum $S$ and compare it with $\\tfrac12 S$.",
      "Subtracting shifts every numerator down by one, leaving a plain geometric series.",
      "$S - \\tfrac12 S = \\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots = 1$.",
    ],
    "Let $S = \\sum n/2^n$. Then $\\tfrac12 S = \\sum n/2^{n+1}$, and subtracting term by term gives $\\tfrac12 S = \\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots = 1$. So $S = 2$. Answer: **Y**.",
    ["math", "series", "geometric-series"],
  ),
];

// ─────────────────────────────────────────────
// Science Bee
// ─────────────────────────────────────────────
const scienceBeeProblems: Problem[] = [
  make(
    "sciencebee", 1, "Easy", "Earth Science",
    "The Mohorovičić discontinuity, where seismic waves abruptly speed up, marks the boundary between which two layers of Earth?",
    ["Inner core and outer core", "Outer core and mantle", "Crust and mantle", "Lithosphere and asthenosphere", "Troposphere and stratosphere"],
    "C",
    [
      "It is often shortened to \"the Moho\".",
      "It lies only about $5$ to $10$ km below the ocean floor and deeper under continents.",
      "It separates the thin outer rock layer from the much thicker layer beneath it.",
    ],
    "The Moho is the boundary between the **crust and the mantle**. Seismic waves speed up there because mantle rock is denser. The core-mantle boundary is the Gutenberg discontinuity.",
    ["earth-science", "seismology", "earth-structure"],
  ),
  make(
    "sciencebee", 2, "Medium", "Life Science",
    "In the first step of the citric acid cycle, acetyl-CoA combines with which four-carbon molecule to form citrate?",
    ["Pyruvate", "Oxaloacetate", "Succinate", "Malate", "Alpha-ketoglutarate"],
    "B",
    [
      "Acetyl-CoA contributes two carbons and citrate has six.",
      "This molecule is regenerated at the end of every turn of the cycle.",
      "It is made from malate in the final step.",
    ],
    "Citrate synthase joins the two-carbon acetyl group to four-carbon **oxaloacetate** to make six-carbon citrate. Oxaloacetate is regenerated from malate at the end of each turn.",
    ["life-science", "citric-acid-cycle", "metabolism"],
  ),
  make(
    "sciencebee", 3, "Medium", "Chemistry",
    "Which of these third-period elements has the highest first ionization energy?",
    ["Sodium", "Magnesium", "Aluminum", "Silicon", "Phosphorus"],
    "E",
    [
      "First ionization energy generally rises from left to right across a period.",
      "There are small dips, such as from magnesium to aluminum, but the overall trend still holds across this list.",
      "The element farthest right here also has a stable half-filled $3p$ subshell.",
    ],
    "Ionization energy generally increases across a period as nuclear charge grows. Of the five, **phosphorus** is farthest right and has a half-filled $3p$ subshell, giving it the highest value, about $1012\\text{ kJ/mol}$.",
    ["chemistry", "periodic-trends", "ionization-energy"],
  ),
  make(
    "sciencebee", 4, "Hard", "Physics",
    "Which particles carry the weak nuclear force, the interaction responsible for beta decay?",
    ["Gluons", "Photons", "W and Z bosons", "Gravitons", "Higgs bosons"],
    "C",
    [
      "Each fundamental force has its own carrier particles.",
      "Unlike photons and gluons, these carriers are very massive, which is why the force has such a short range.",
      "There are three of them: two charged and one neutral.",
    ],
    "The weak force is carried by the **W⁺, W⁻ and Z bosons**. Their large masses make the force extremely short-ranged. Gluons carry the strong force and photons carry electromagnetism.",
    ["physics", "particle-physics", "fundamental-forces"],
  ),
  make(
    "sciencebee", 5, "Hard", "Astronomy",
    "In the core of a massive star, fusion stops releasing energy once the core has been converted mostly to which element, leading to core collapse?",
    ["Carbon", "Oxygen", "Silicon", "Iron", "Uranium"],
    "D",
    [
      "Fusion releases energy only while the products are more tightly bound than the reactants.",
      "Binding energy per nucleon peaks near mass number $56$.",
      "Silicon burning is the last stage, and this element is what it produces.",
    ],
    "Binding energy per nucleon peaks around **iron** and nickel. Fusing iron absorbs energy instead of releasing it, so the core loses its pressure support and collapses, triggering a core-collapse supernova.",
    ["astronomy", "stellar-evolution", "nucleosynthesis"],
  ),
];

// ─────────────────────────────────────────────
// Combine and expose
// ─────────────────────────────────────────────
const allProblems: Problem[] = [
  ...mathProblems,
  ...physicsProblems,
  ...biologyProblems,
  ...chemistryProblems,
  ...scienceBowlProblems,
  ...scienceBeeProblems,
];

const olympiadMap: Record<string, Problem[]> = {
  amc8:         mathProblems.filter(p => p.olympiadId === "amc8"),
  amc10:        mathProblems.filter(p => p.olympiadId === "amc10"),
  amc12:        mathProblems.filter(p => p.olympiadId === "amc12"),
  aime:         mathProblems.filter(p => p.olympiadId === "aime"),
  uspho:        physicsProblems,
  usabo:        biologyProblems,
  usnco:        chemistryProblems,
  sciencebowl:  scienceBowlProblems,
  sciencebee:   scienceBeeProblems,
};

export const getProblemsByOlympiad = (olympiadId: string): Problem[] => {
  return olympiadMap[olympiadId] || allProblems;
};

export const getProblemById = (id: string): Problem | undefined => {
  return allProblems.find(p => p.id === id);
};

/** Number of curated problems for a contest. Generated problems are not counted. */
export const getProblemCount = (olympiadId: string): number => {
  return (olympiadMap[olympiadId] || []).length;
};

export { allProblems };
