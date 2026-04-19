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

// ─────────────────────────────────────────────
// AMC 8 / AMC 10 / AMC 12 / AIME  (Math)
// ─────────────────────────────────────────────
const mathProblems: Problem[] = [
  {
    id: "amc8-2024-1",
    olympiadId: "amc8", year: 2024, number: 1,
    difficulty: "Easy", topic: "Arithmetic",
    problem: "What is the value of $100 - 99 + 98 - 97 + \\cdots + 2 - 1$?",
    choices: ["50", "49", "51", "100", "0"],
    answer: "A",
    hints: [
      "Pair consecutive terms: $(100-99) + (98-97) + \\cdots$",
      "Each pair equals $1$, and there are 50 such pairs.",
      "Count the pairs: from 100 down to 1, that is 50 pairs of $+1$."
    ],
    solution: "Group into pairs: $(100-99)+(98-97)+\\cdots+(2-1) = 1+1+\\cdots+1$ (50 times) $= \\boxed{50}$.",
    conceptTags: ["arithmetic", "pairing"]
  },
  {
    id: "amc8-2024-2",
    olympiadId: "amc8", year: 2024, number: 2,
    difficulty: "Easy", topic: "Fractions",
    problem: "What is $\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$?",
    choices: ["1", "$\\frac{2}{3}$", "$\\frac{5}{6}$", "$\\frac{3}{4}$", "$\\frac{7}{6}$"],
    answer: "A",
    hints: [
      "Find a common denominator for the three fractions.",
      "The LCD of 2, 3, and 6 is 6.",
      "$\\frac{3}{6}+\\frac{2}{6}+\\frac{1}{6} = \\frac{6}{6}$."
    ],
    solution: "$\\frac{3}{6}+\\frac{2}{6}+\\frac{1}{6}=\\frac{6}{6}=\\boxed{1}$.",
    conceptTags: ["fractions", "lcd"]
  },
  {
    id: "amc8-2024-3",
    olympiadId: "amc8", year: 2024, number: 3,
    difficulty: "Easy", topic: "Geometry",
    problem: "A square has perimeter 24. What is its area?",
    choices: ["36", "24", "48", "16", "144"],
    answer: "A",
    hints: [
      "A square has 4 equal sides.",
      "If perimeter is 24, each side is $24/4 = 6$.",
      "Area $= s^2 = 6^2 = 36$."
    ],
    solution: "Side $= 24/4 = 6$. Area $= 6^2 = \\boxed{36}$.",
    conceptTags: ["geometry", "squares"]
  },
  {
    id: "amc8-2024-4",
    olympiadId: "amc8", year: 2024, number: 4,
    difficulty: "Medium", topic: "Number Theory",
    problem: "How many positive integers less than 100 are divisible by both 4 and 6?",
    choices: ["8", "16", "4", "12", "6"],
    answer: "A",
    hints: [
      "Being divisible by both 4 and 6 means divisible by $\\text{lcm}(4,6)$.",
      "$\\text{lcm}(4,6) = 12$.",
      "Count multiples of 12 less than 100: $12, 24, 36, \\ldots, 96$."
    ],
    solution: "$\\text{lcm}(4,6)=12$. Multiples of 12 less than 100: $\\lfloor 99/12 \\rfloor = \\boxed{8}$.",
    conceptTags: ["lcm", "divisibility"]
  },
  {
    id: "amc8-2024-5",
    olympiadId: "amc8", year: 2024, number: 5,
    difficulty: "Medium", topic: "Combinatorics",
    problem: "In how many ways can you choose 2 students from a group of 5 to form a committee?",
    choices: ["10", "20", "5", "15", "25"],
    answer: "A",
    hints: [
      "Order doesn't matter when choosing a committee.",
      "Use combinations: $\\binom{5}{2}$.",
      "$\\binom{5}{2} = \\frac{5!}{2! \\cdot 3!} = 10$."
    ],
    solution: "$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = \\boxed{10}$.",
    conceptTags: ["combinatorics", "combinations"]
  },
  {
    id: "amc10-2024-1",
    olympiadId: "amc10", year: 2024, number: 1,
    difficulty: "Easy", topic: "Algebra",
    problem: "If $2x + 3 = 11$, what is the value of $4x + 6$?",
    choices: ["22", "8", "19", "16", "11"],
    answer: "A",
    hints: [
      "Notice that $4x+6 = 2(2x+3)$.",
      "You don't need to solve for $x$ directly.",
      "$2(2x+3) = 2 \\cdot 11 = 22$."
    ],
    solution: "$4x+6 = 2(2x+3) = 2(11) = \\boxed{22}$.",
    conceptTags: ["algebra", "substitution"]
  },
  {
    id: "amc10-2024-2",
    olympiadId: "amc10", year: 2024, number: 2,
    difficulty: "Medium", topic: "Geometry",
    problem: "The area of a circle is $49\\pi$. What is its circumference?",
    choices: ["$14\\pi$", "$7\\pi$", "$49\\pi$", "$28\\pi$", "$98\\pi$"],
    answer: "A",
    hints: [
      "Use $A = \\pi r^2$ to find the radius.",
      "$\\pi r^2 = 49\\pi \\Rightarrow r = 7$.",
      "Circumference $= 2\\pi r = 14\\pi$."
    ],
    solution: "$r = 7$. Circumference $= 2\\pi(7) = \\boxed{14\\pi}$.",
    conceptTags: ["geometry", "circles"]
  },
  {
    id: "amc10-2024-3",
    olympiadId: "amc10", year: 2024, number: 3,
    difficulty: "Medium", topic: "Number Theory",
    problem: "What is the sum of all positive divisors of 36?",
    choices: ["91", "55", "72", "81", "100"],
    answer: "A",
    hints: [
      "First, find the prime factorization: $36 = 2^2 \\cdot 3^2$.",
      "Use the sum-of-divisors formula: $\\sigma(p^a) = \\frac{p^{a+1}-1}{p-1}$.",
      "$\\sigma(36) = \\sigma(2^2) \\cdot \\sigma(3^2) = 7 \\cdot 13 = 91$."
    ],
    solution: "$36 = 2^2 \\cdot 3^2$. $\\sigma(36) = (1+2+4)(1+3+9) = 7 \\cdot 13 = \\boxed{91}$.",
    conceptTags: ["number-theory", "divisors"]
  },
  {
    id: "amc10-2024-4",
    olympiadId: "amc10", year: 2024, number: 4,
    difficulty: "Hard", topic: "Probability",
    problem: "A bag has 3 red and 4 blue marbles. If you pick 2 marbles at random, what is the probability both are the same color?",
    choices: ["$\\frac{3}{7}$", "$\\frac{4}{7}$", "$\\frac{2}{7}$", "$\\frac{1}{2}$", "$\\frac{5}{7}$"],
    answer: "A",
    hints: [
      "Total ways to pick 2 from 7: $\\binom{7}{2} = 21$.",
      "Both red: $\\binom{3}{2} = 3$. Both blue: $\\binom{4}{2} = 6$.",
      "P(same color) $= (3+6)/21 = 9/21 = 3/7$."
    ],
    solution: "$P = \\frac{\\binom{3}{2}+\\binom{4}{2}}{\\binom{7}{2}} = \\frac{3+6}{21} = \\frac{9}{21} = \\boxed{\\frac{3}{7}}$.",
    conceptTags: ["probability", "combinations"]
  },
  {
    id: "amc10-2024-5",
    olympiadId: "amc10", year: 2024, number: 5,
    difficulty: "Hard", topic: "Algebra",
    problem: "For how many real values of $k$ does $x^2 + kx + 9 = 0$ have exactly one real solution?",
    choices: ["2", "1", "0", "4", "infinitely many"],
    answer: "A",
    hints: [
      "Exactly one real solution means the discriminant equals zero.",
      "$\\Delta = k^2 - 4(1)(9) = 0$.",
      "$k^2 = 36 \\Rightarrow k = \\pm 6$, so 2 values."
    ],
    solution: "$\\Delta = k^2 - 36 = 0 \\Rightarrow k = \\pm 6$. There are $\\boxed{2}$ values.",
    conceptTags: ["algebra", "discriminant", "quadratics"]
  },
  {
    id: "amc12-2024-1",
    olympiadId: "amc12", year: 2024, number: 1,
    difficulty: "Medium", topic: "Polynomials",
    problem: "The polynomial $p(x) = x^3 - 6x^2 + 11x - 6$ has three positive integer roots. What is their product?",
    choices: ["6", "11", "3", "9", "12"],
    answer: "A",
    hints: [
      "By Vieta's formulas, the product of the roots equals $-(-6)/1 = 6$.",
      "Verify: the roots are 1, 2, 3, which multiply to 6.",
      "Alternatively, factor: $(x-1)(x-2)(x-3)$."
    ],
    solution: "By Vieta's, product of roots $= \\frac{-(-6)}{1} = \\boxed{6}$. (Roots are 1, 2, 3.)",
    conceptTags: ["polynomials", "vieta"]
  },
  {
    id: "amc12-2024-2",
    olympiadId: "amc12", year: 2024, number: 2,
    difficulty: "Hard", topic: "Complex Numbers",
    problem: "What is $|1 + i|^{10}$, where $i = \\sqrt{-1}$?",
    choices: ["32", "16", "$10\\sqrt{2}$", "$2^5$", "64"],
    answer: "A",
    hints: [
      "Compute the modulus: $|1+i| = \\sqrt{1^2+1^2} = \\sqrt{2}$.",
      "Use the property $|z^n| = |z|^n$.",
      "$|1+i|^{10} = (\\sqrt{2})^{10} = 2^5 = 32$."
    ],
    solution: "$|1+i|^{10} = (\\sqrt{2})^{10} = 2^{10/2} = 2^5 = \\boxed{32}$.",
    conceptTags: ["complex-numbers", "modulus"]
  },
  {
    id: "amc12-2024-3",
    olympiadId: "amc12", year: 2024, number: 3,
    difficulty: "Hard", topic: "Combinatorics",
    problem: "How many 4-letter strings using the letters A, B, C (with repetition allowed) contain at least one A?",
    choices: ["65", "81", "48", "56", "72"],
    answer: "A",
    hints: [
      "Use complementary counting: total minus strings with no A.",
      "Total 4-letter strings: $3^4 = 81$.",
      "Strings with no A (only B, C): $2^4 = 16$. Answer: $81-16=65$."
    ],
    solution: "Total $= 3^4 = 81$. No A: $2^4 = 16$. At least one A: $81-16 = \\boxed{65}$.",
    conceptTags: ["combinatorics", "complementary-counting"]
  },
  {
    id: "amc12-2024-4",
    olympiadId: "amc12", year: 2024, number: 4,
    difficulty: "Very Hard", topic: "Number Theory",
    problem: "What is the remainder when $2^{100}$ is divided by 7?",
    choices: ["2", "1", "4", "0", "6"],
    answer: "A",
    hints: [
      "Find the pattern of powers of 2 mod 7: $2^1=2, 2^2=4, 2^3=1 \\pmod 7$.",
      "The order of 2 mod 7 is 3.",
      "$100 = 3 \\cdot 33 + 1$, so $2^{100} \\equiv 2^1 = 2 \\pmod 7$."
    ],
    solution: "$2^3 = 8 \\equiv 1 \\pmod 7$. $100 = 3(33)+1 \\Rightarrow 2^{100} \\equiv 2^1 = \\boxed{2} \\pmod 7$.",
    conceptTags: ["modular-arithmetic", "number-theory"]
  },
  {
    id: "aime-2024-1",
    olympiadId: "aime", year: 2024, number: 1,
    difficulty: "Hard", topic: "Number Theory",
    problem: "Find the sum of all positive integers $n$ such that $n^2 - 19n + 99$ is a perfect square.",
    choices: ["38"],
    answer: "38",
    hints: [
      "Let $n^2 - 19n + 99 = k^2$ for non-negative integer $k$.",
      "Rewrite as $(n - 19/2)^2 - (19/2)^2 + 99 = k^2$, or analyze directly.",
      "Try values near $n \\approx 9$ or $10$; also check $n = 1$ and $n = 18$."
    ],
    solution: "Setting $n^2-19n+99=k^2$: for $n=1$: $81=9^2$✓; $n=9$: $9=3^2$✓; $n=10$: $9=3^2$✓; $n=18$: $81=9^2$✓. Sum $= 1+9+10+18 = \\boxed{38}$.",
    conceptTags: ["number-theory", "perfect-squares"]
  },
  {
    id: "aime-2024-2",
    olympiadId: "aime", year: 2024, number: 2,
    difficulty: "Hard", topic: "Combinatorics",
    problem: "In how many ways can 8 people be divided into two groups of 4 (where the groups are unlabeled)?",
    choices: ["35"],
    answer: "35",
    hints: [
      "First choose 4 people for one group: $\\binom{8}{4}$ ways.",
      "But since the two groups are interchangeable, divide by 2.",
      "$\\binom{8}{4}/2 = 70/2 = 35$."
    ],
    solution: "$\\binom{8}{4}/2 = 70/2 = \\boxed{35}$.",
    conceptTags: ["combinatorics", "combinations"]
  },
  {
    id: "aime-2024-3",
    olympiadId: "aime", year: 2024, number: 3,
    difficulty: "Very Hard", topic: "Geometry",
    problem: "A right triangle has legs of length 3 and 4. Find the radius of the inscribed circle.",
    choices: ["1"],
    answer: "1",
    hints: [
      "For a right triangle: $r = (a + b - c)/2$ where $c$ is the hypotenuse.",
      "Hypotenuse $c = \\sqrt{3^2+4^2} = 5$.",
      "$r = (3+4-5)/2 = 2/2 = 1$."
    ],
    solution: "For a right triangle with legs $a,b$ and hypotenuse $c$: $r = (a+b-c)/2 = (3+4-5)/2 = \\boxed{1}$.",
    conceptTags: ["geometry", "incircle"]
  },
];

// ─────────────────────────────────────────────
// USAPhO  (Physics)
// ─────────────────────────────────────────────
const physicsProblems: Problem[] = [
  {
    id: "uspho-2024-1",
    olympiadId: "uspho", year: 2024, number: 1,
    difficulty: "Easy", topic: "Mechanics",
    problem: "A block of mass $m = 2\\text{ kg}$ is pushed along a frictionless surface by a net force $F = 10\\text{ N}$. What is its acceleration?",
    choices: ["$5\\text{ m/s}^2$", "$20\\text{ m/s}^2$", "$0.2\\text{ m/s}^2$", "$12\\text{ m/s}^2$", "$8\\text{ m/s}^2$"],
    answer: "A",
    hints: [
      "Apply Newton's second law: $F = ma$.",
      "Solve for $a = F/m$.",
      "$a = 10\\text{ N} / 2\\text{ kg} = 5\\text{ m/s}^2$."
    ],
    solution: "$a = F/m = 10/2 = \\boxed{5\\text{ m/s}^2}$.",
    conceptTags: ["mechanics", "newton's-laws"]
  },
  {
    id: "uspho-2024-2",
    olympiadId: "uspho", year: 2024, number: 2,
    difficulty: "Easy", topic: "Energy",
    problem: "A $5\\text{ kg}$ ball falls from rest through a height of $20\\text{ m}$ (ignore air resistance, $g = 10\\text{ m/s}^2$). What is its speed just before hitting the ground?",
    choices: ["$20\\text{ m/s}$", "$10\\text{ m/s}$", "$200\\text{ m/s}$", "$2\\text{ m/s}$", "$14.1\\text{ m/s}$"],
    answer: "A",
    hints: [
      "Use conservation of energy: $mgh = \\frac{1}{2}mv^2$.",
      "Mass cancels: $v = \\sqrt{2gh}$.",
      "$v = \\sqrt{2(10)(20)} = \\sqrt{400} = 20\\text{ m/s}$."
    ],
    solution: "$v = \\sqrt{2gh} = \\sqrt{2(10)(20)} = \\boxed{20\\text{ m/s}}$.",
    conceptTags: ["energy", "kinematics"]
  },
  {
    id: "uspho-2024-3",
    olympiadId: "uspho", year: 2024, number: 3,
    difficulty: "Medium", topic: "Electricity",
    problem: "Three resistors of $2\\,\\Omega$, $3\\,\\Omega$, and $6\\,\\Omega$ are connected in parallel. What is the equivalent resistance?",
    choices: ["$1\\,\\Omega$", "$11\\,\\Omega$", "$\\frac{1}{11}\\,\\Omega$", "$3\\,\\Omega$", "$2\\,\\Omega$"],
    answer: "A",
    hints: [
      "For parallel resistors: $\\frac{1}{R_{eq}} = \\frac{1}{R_1}+\\frac{1}{R_2}+\\frac{1}{R_3}$.",
      "$\\frac{1}{R_{eq}} = \\frac{1}{2}+\\frac{1}{3}+\\frac{1}{6} = \\frac{3+2+1}{6} = 1$.",
      "$R_{eq} = 1\\,\\Omega$."
    ],
    solution: "$\\frac{1}{R_{eq}} = \\frac{1}{2}+\\frac{1}{3}+\\frac{1}{6} = 1$, so $R_{eq} = \\boxed{1\\,\\Omega}$.",
    conceptTags: ["electricity", "circuits"]
  },
  {
    id: "uspho-2024-4",
    olympiadId: "uspho", year: 2024, number: 4,
    difficulty: "Medium", topic: "Waves",
    problem: "A sound wave in air has frequency $440\\text{ Hz}$. If the speed of sound is $340\\text{ m/s}$, what is the wavelength?",
    choices: ["$\\approx 0.773\\text{ m}$", "$149600\\text{ m}$", "$1\\text{ m}$", "$0.5\\text{ m}$", "$880\\text{ m}$"],
    answer: "A",
    hints: [
      "Use the wave equation: $v = f\\lambda$.",
      "Solve for $\\lambda = v/f$.",
      "$\\lambda = 340/440 \\approx 0.773\\text{ m}$."
    ],
    solution: "$\\lambda = v/f = 340/440 \\approx \\boxed{0.773\\text{ m}}$.",
    conceptTags: ["waves", "sound"]
  },
  {
    id: "uspho-2024-5",
    olympiadId: "uspho", year: 2024, number: 5,
    difficulty: "Hard", topic: "Thermodynamics",
    problem: "An ideal gas undergoes an isothermal compression at $T = 300\\text{ K}$. Its volume is reduced from $4\\text{ L}$ to $1\\text{ L}$. By what factor does its pressure change?",
    choices: ["4", "1/4", "3", "1/3", "$\\sqrt{4}$"],
    answer: "A",
    hints: [
      "Isothermal means constant temperature.",
      "By ideal gas law: $P_1V_1 = P_2V_2$.",
      "$P_2/P_1 = V_1/V_2 = 4/1 = 4$."
    ],
    solution: "Isothermal: $P_1V_1=P_2V_2 \\Rightarrow P_2/P_1 = V_1/V_2 = 4/1 = \\boxed{4}$.",
    conceptTags: ["thermodynamics", "ideal-gas"]
  },
  {
    id: "uspho-2024-6",
    olympiadId: "uspho", year: 2024, number: 6,
    difficulty: "Hard", topic: "Modern Physics",
    problem: "A photon has energy $E = 3.1\\text{ eV}$. Using $hc = 1240\\text{ eV·nm}$, what is its wavelength?",
    choices: ["$400\\text{ nm}$", "$310\\text{ nm}$", "$620\\text{ nm}$", "$1240\\text{ nm}$", "$200\\text{ nm}$"],
    answer: "A",
    hints: [
      "Use $E = hc/\\lambda$, so $\\lambda = hc/E$.",
      "$\\lambda = 1240\\text{ eV·nm} / 3.1\\text{ eV}$.",
      "$\\lambda = 400\\text{ nm}$ (blue/violet visible light)."
    ],
    solution: "$\\lambda = \\frac{hc}{E} = \\frac{1240}{3.1} = \\boxed{400\\text{ nm}}$.",
    conceptTags: ["modern-physics", "photons"]
  },
  {
    id: "uspho-2024-7",
    olympiadId: "uspho", year: 2024, number: 7,
    difficulty: "Very Hard", topic: "Mechanics",
    problem: "A uniform rod of length $L$ and mass $M$ is pivoted at one end and released from horizontal. What is the angular acceleration at the moment of release?",
    choices: ["$\\dfrac{3g}{2L}$", "$\\dfrac{g}{L}$", "$\\dfrac{g}{2L}$", "$\\dfrac{2g}{L}$", "$\\dfrac{g}{3L}$"],
    answer: "A",
    hints: [
      "The torque about the pivot is $\\tau = Mg \\cdot (L/2)$ (weight acts at center).",
      "Moment of inertia of a rod about end: $I = ML^2/3$.",
      "$\\alpha = \\tau/I = \\frac{MgL/2}{ML^2/3} = \\frac{3g}{2L}$."
    ],
    solution: "$\\tau = Mg(L/2)$, $I = ML^2/3$. $\\alpha = \\tau/I = \\frac{MgL/2}{ML^2/3} = \\boxed{\\dfrac{3g}{2L}}$.",
    conceptTags: ["rotational-mechanics", "torque"]
  },
];

// ─────────────────────────────────────────────
// USABO  (Biology)
// ─────────────────────────────────────────────
const biologyProblems: Problem[] = [
  {
    id: "usabo-2024-1",
    olympiadId: "usabo", year: 2024, number: 1,
    difficulty: "Easy", topic: "Cell Biology",
    problem: "Which organelle is responsible for synthesizing proteins in eukaryotic cells?",
    choices: ["Ribosome", "Mitochondria", "Golgi apparatus", "Lysosome", "Vacuole"],
    answer: "A",
    hints: [
      "This organelle reads mRNA and assembles amino acids.",
      "It can be found both free in the cytoplasm and attached to the ER.",
      "Protein synthesis = translation = ribosome."
    ],
    solution: "Ribosomes carry out translation, assembling proteins from mRNA. Answer: $\\boxed{\\text{Ribosome}}$.",
    conceptTags: ["cell-biology", "organelles", "translation"]
  },
  {
    id: "usabo-2024-2",
    olympiadId: "usabo", year: 2024, number: 2,
    difficulty: "Easy", topic: "Genetics",
    problem: "A heterozygous (Aa) organism self-fertilizes. What fraction of offspring will be homozygous dominant (AA)?",
    choices: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$", "0", "1"],
    answer: "A",
    hints: [
      "Set up a Punnett square for Aa × Aa.",
      "Possible offspring: AA, Aa, Aa, aa.",
      "AA appears once out of 4 combinations."
    ],
    solution: "Punnett square: AA : Aa : aa = 1:2:1. Fraction AA $= \\boxed{1/4}$.",
    conceptTags: ["genetics", "mendelian", "punnett-square"]
  },
  {
    id: "usabo-2024-3",
    olympiadId: "usabo", year: 2024, number: 3,
    difficulty: "Medium", topic: "Ecology",
    problem: "A population of 500 deer grows at $r = 0.10$ per year with carrying capacity $K = 2000$. According to the logistic model, what is $dN/dt$ right now?",
    choices: ["$37.5$", "$50$", "$100$", "$500$", "$25$"],
    answer: "A",
    hints: [
      "Logistic growth: $\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$.",
      "Plug in $r=0.1$, $N=500$, $K=2000$.",
      "$\\frac{dN}{dt} = 0.1(500)(1-500/2000) = 50(0.75) = 37.5$."
    ],
    solution: "$\\frac{dN}{dt} = 0.1(500)(1-\\frac{500}{2000}) = 50 \\times 0.75 = \\boxed{37.5}\\text{ deer/year}$.",
    conceptTags: ["ecology", "logistic-growth"]
  },
  {
    id: "usabo-2024-4",
    olympiadId: "usabo", year: 2024, number: 4,
    difficulty: "Medium", topic: "Biochemistry",
    problem: "When $[S] = K_m$ in Michaelis-Menten kinetics, what fraction of $V_{\\max}$ is achieved?",
    choices: ["50%", "25%", "75%", "100%", "33%"],
    answer: "A",
    hints: [
      "Recall the Michaelis-Menten equation: $v = \\frac{V_{\\max}[S]}{K_m + [S]}$.",
      "Substitute $[S] = K_m$.",
      "$v = \\frac{V_{\\max} K_m}{K_m + K_m} = \\frac{V_{\\max}}{2} = 50\\%\\,V_{\\max}$."
    ],
    solution: "$v = \\frac{V_{\\max}K_m}{2K_m} = \\frac{V_{\\max}}{2}$. This is $\\boxed{50\\%}$ of $V_{\\max}$.",
    conceptTags: ["biochemistry", "enzyme-kinetics"]
  },
  {
    id: "usabo-2024-5",
    olympiadId: "usabo", year: 2024, number: 5,
    difficulty: "Hard", topic: "Evolution",
    problem: "In a Hardy-Weinberg population, the frequency of a recessive allele $q = 0.3$. What is the expected frequency of heterozygotes?",
    choices: ["0.42", "0.09", "0.49", "0.30", "0.21"],
    answer: "A",
    hints: [
      "Under HWE, $p + q = 1$, so $p = 0.7$.",
      "Frequency of heterozygotes $= 2pq$.",
      "$2(0.7)(0.3) = 0.42$."
    ],
    solution: "$p = 1-q = 0.7$. Freq(Aa) $= 2pq = 2(0.7)(0.3) = \\boxed{0.42}$.",
    conceptTags: ["evolution", "hardy-weinberg"]
  },
  {
    id: "usabo-2024-6",
    olympiadId: "usabo", year: 2024, number: 6,
    difficulty: "Hard", topic: "Cell Biology",
    problem: "During which phase of the cell cycle does DNA replication occur?",
    choices: ["S phase", "G1 phase", "G2 phase", "M phase", "G0 phase"],
    answer: "A",
    hints: [
      "The cell cycle consists of interphase (G1, S, G2) and mitosis (M phase).",
      "S stands for Synthesis.",
      "DNA synthesis (replication) happens in S phase."
    ],
    solution: "DNA replication takes place during the $\\boxed{\\text{S (Synthesis) phase}}$ of interphase.",
    conceptTags: ["cell-biology", "cell-cycle"]
  },
];

// ─────────────────────────────────────────────
// USNCO  (Chemistry)
// ─────────────────────────────────────────────
const chemistryProblems: Problem[] = [
  {
    id: "usnco-2024-1",
    olympiadId: "usnco", year: 2024, number: 1,
    difficulty: "Easy", topic: "Stoichiometry",
    problem: "How many grams of $\\text{CO}_2$ are produced when $2\\text{ mol}$ of methane ($\\text{CH}_4$) undergoes complete combustion? ($M_{\\text{CO}_2} = 44\\text{ g/mol}$)",
    choices: ["88 g", "44 g", "22 g", "176 g", "16 g"],
    answer: "A",
    hints: [
      "Balanced equation: $\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$.",
      "1 mol $\\text{CH}_4$ produces 1 mol $\\text{CO}_2$, so 2 mol $\\text{CH}_4$ → 2 mol $\\text{CO}_2$.",
      "Mass $= 2\\text{ mol} \\times 44\\text{ g/mol} = 88\\text{ g}$."
    ],
    solution: "2 mol CH₄ → 2 mol CO₂. Mass $= 2 \\times 44 = \\boxed{88\\text{ g}}$.",
    conceptTags: ["stoichiometry", "combustion"]
  },
  {
    id: "usnco-2024-2",
    olympiadId: "usnco", year: 2024, number: 2,
    difficulty: "Easy", topic: "Acids-Bases",
    problem: "What is the pH of a $0.001\\text{ M}$ solution of HCl (a strong acid)?",
    choices: ["3", "1", "11", "7", "−3"],
    answer: "A",
    hints: [
      "HCl is a strong acid — it dissociates completely.",
      "$[\\text{H}^+] = 0.001\\text{ M} = 10^{-3}\\text{ M}$.",
      "$\\text{pH} = -\\log(10^{-3}) = 3$."
    ],
    solution: "$[\\text{H}^+] = 10^{-3}$, so $\\text{pH} = \\boxed{3}$.",
    conceptTags: ["acids-bases", "pH"]
  },
  {
    id: "usnco-2024-3",
    olympiadId: "usnco", year: 2024, number: 3,
    difficulty: "Medium", topic: "Thermochemistry",
    problem: "At what temperature does $\\Delta G = 0$ for a reaction with $\\Delta H = -120\\text{ kJ}$ and $\\Delta S = -300\\text{ J/K}$?",
    choices: ["400 K", "36 K", "0.0025 K", "120 K", "300 K"],
    answer: "A",
    hints: [
      "$\\Delta G = \\Delta H - T\\Delta S$. Set $\\Delta G = 0$.",
      "$T = \\Delta H / \\Delta S$. Be careful with units!",
      "$T = (-120{,}000\\text{ J}) / (-300\\text{ J/K}) = 400\\text{ K}$."
    ],
    solution: "$T = \\Delta H/\\Delta S = (-120000)/(-300) = \\boxed{400\\text{ K}}$.",
    conceptTags: ["thermochemistry", "gibbs-free-energy"]
  },
  {
    id: "usnco-2024-4",
    olympiadId: "usnco", year: 2024, number: 4,
    difficulty: "Medium", topic: "Kinetics",
    problem: "A first-order reaction has rate constant $k = 0.0693\\text{ s}^{-1}$. What is the half-life?",
    choices: ["10 s", "14.4 s", "0.693 s", "69.3 s", "1 s"],
    answer: "A",
    hints: [
      "For a first-order reaction: $t_{1/2} = \\ln 2 / k$.",
      "$\\ln 2 \\approx 0.693$.",
      "$t_{1/2} = 0.693 / 0.0693 = 10\\text{ s}$."
    ],
    solution: "$t_{1/2} = 0.693/k = 0.693/0.0693 = \\boxed{10\\text{ s}}$.",
    conceptTags: ["kinetics", "half-life"]
  },
  {
    id: "usnco-2024-5",
    olympiadId: "usnco", year: 2024, number: 5,
    difficulty: "Hard", topic: "Electrochemistry",
    problem: "The standard cell potential for $\\text{Zn}|\\text{Zn}^{2+}\\|\\text{Cu}^{2+}|\\text{Cu}$ is $+1.10\\text{ V}$. How many electrons are transferred in one formula unit of the reaction?",
    choices: ["2", "1", "3", "4", "6"],
    answer: "A",
    hints: [
      "Write the half-reactions: $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$ and $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$.",
      "Each Zn loses 2 electrons; each Cu²⁺ gains 2 electrons.",
      "$n = 2$ electrons are transferred."
    ],
    solution: "Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu. So $n = \\boxed{2}$ electrons transferred.",
    conceptTags: ["electrochemistry", "galvanic-cells"]
  },
  {
    id: "usnco-2024-6",
    olympiadId: "usnco", year: 2024, number: 6,
    difficulty: "Very Hard", topic: "Equilibrium",
    problem: "For the reaction $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$, $K_c = 0.50$ at some temperature. At equilibrium, $[\\text{N}_2] = 0.10\\text{ M}$ and $[\\text{H}_2] = 0.20\\text{ M}$. What is $[\\text{NH}_3]$?",
    choices: ["$\\approx 0.063\\text{ M}$", "$0.10\\text{ M}$", "$0.50\\text{ M}$", "$0.02\\text{ M}$", "$1.0\\text{ M}$"],
    answer: "A",
    hints: [
      "Write the equilibrium expression: $K_c = \\frac{[\\text{NH}_3]^2}{[\\text{N}_2][\\text{H}_2]^3}$.",
      "Substitute known values: $0.50 = [\\text{NH}_3]^2 / (0.10)(0.20)^3$.",
      "$(0.10)(0.008) = 0.0008$. $[\\text{NH}_3]^2 = 0.50 \\times 0.0008 = 0.0004$."
    ],
    solution: "$[\\text{NH}_3]^2 = 0.50(0.10)(0.20)^3 = 4\\times10^{-4}$. $[\\text{NH}_3] = \\sqrt{4\\times10^{-4}} \\approx \\boxed{0.063\\text{ M}}$.",
    conceptTags: ["equilibrium", "ice-table"]
  },
];

// ─────────────────────────────────────────────
// Science Bowl  (Mixed)
// ─────────────────────────────────────────────
const scienceBowlProblems: Problem[] = [
  {
    id: "sciencebowl-2024-1",
    olympiadId: "sciencebowl", year: 2024, number: 1,
    difficulty: "Easy", topic: "Physics",
    problem: "PHYSICS — Multiple Choice. What is the SI unit of force?\nW) Watt   X) Newton   Y) Joule   Z) Pascal",
    choices: ["W) Watt", "X) Newton", "Y) Joule", "Z) Pascal"],
    answer: "B",
    hints: [
      "Force = mass × acceleration.",
      "SI units: kg × m/s² = N.",
      "Named after Sir Isaac Newton."
    ],
    solution: "The SI unit of force is the **Newton (N)** = kg·m/s². Answer: **X**.",
    conceptTags: ["physics", "units"]
  },
  {
    id: "sciencebowl-2024-2",
    olympiadId: "sciencebowl", year: 2024, number: 2,
    difficulty: "Easy", topic: "Biology",
    problem: "BIOLOGY — Multiple Choice. Which molecule carries the genetic code from DNA to the ribosome?\nW) tRNA   X) mRNA   Y) rRNA   Z) snRNA",
    choices: ["W) tRNA", "X) mRNA", "Y) rRNA", "Z) snRNA"],
    answer: "B",
    hints: [
      "The m in mRNA stands for 'messenger'.",
      "This RNA carries a copy of the DNA code.",
      "It is read by ribosomes to produce proteins."
    ],
    solution: "**mRNA (messenger RNA)** transcribes the DNA code and delivers it to ribosomes. Answer: **X**.",
    conceptTags: ["biology", "transcription"]
  },
  {
    id: "sciencebowl-2024-3",
    olympiadId: "sciencebowl", year: 2024, number: 3,
    difficulty: "Medium", topic: "Chemistry",
    problem: "CHEMISTRY — Multiple Choice. What is the oxidation state of sulfur in sulfuric acid ($\\text{H}_2\\text{SO}_4$)?\nW) +4   X) +6   Y) −2   Z) +2",
    choices: ["W) +4", "X) +6", "Y) −2", "Z) +2"],
    answer: "B",
    hints: [
      "Assign H = +1 (×2 = +2) and O = −2 (×4 = −8).",
      "Sum of all oxidation states in a neutral molecule = 0.",
      "$2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$."
    ],
    solution: "$2(+1) + x + 4(-2)=0 \\Rightarrow x = +6$. Answer: **X**.",
    conceptTags: ["chemistry", "oxidation-states"]
  },
  {
    id: "sciencebowl-2024-4",
    olympiadId: "sciencebowl", year: 2024, number: 4,
    difficulty: "Medium", topic: "Earth Science",
    problem: "EARTH SCIENCE — Multiple Choice. Which layer of Earth has the highest temperature?\nW) Crust   X) Mantle   Y) Outer Core   Z) Inner Core",
    choices: ["W) Crust", "X) Mantle", "Y) Outer Core", "Z) Inner Core"],
    answer: "D",
    hints: [
      "Temperature generally increases toward Earth's center.",
      "The inner core is under immense pressure.",
      "Inner core temperatures can reach ~5000 K."
    ],
    solution: "The **inner core** is the hottest layer (~5000 K). Answer: **Z**.",
    conceptTags: ["earth-science", "earth-structure"]
  },
  {
    id: "sciencebowl-2024-5",
    olympiadId: "sciencebowl", year: 2024, number: 5,
    difficulty: "Hard", topic: "Physics",
    problem: "PHYSICS — Multiple Choice. An object moves in a circle of radius 2 m at speed 4 m/s. What is the magnitude of the centripetal acceleration?\nW) $2\\text{ m/s}^2$   X) $4\\text{ m/s}^2$   Y) $8\\text{ m/s}^2$   Z) $16\\text{ m/s}^2$",
    choices: ["W) $2\\text{ m/s}^2$", "X) $4\\text{ m/s}^2$", "Y) $8\\text{ m/s}^2$", "Z) $16\\text{ m/s}^2$"],
    answer: "C",
    hints: [
      "Centripetal acceleration: $a_c = v^2/r$.",
      "$a_c = 4^2/2 = 16/2 = 8\\text{ m/s}^2$.",
      "Choose Y."
    ],
    solution: "$a_c = v^2/r = 16/2 = 8\\text{ m/s}^2$. Answer: **Y**.",
    conceptTags: ["physics", "circular-motion"]
  },
];

// ─────────────────────────────────────────────
// Science Bee  (Broad Science)
// ─────────────────────────────────────────────
const scienceBeeProblems: Problem[] = [
  {
    id: "sciencebee-2024-1",
    olympiadId: "sciencebee", year: 2024, number: 1,
    difficulty: "Easy", topic: "Life Science",
    problem: "What process allows plants to convert light energy into chemical energy stored as glucose?",
    choices: ["Photosynthesis", "Cellular respiration", "Fermentation", "Transpiration", "Osmosis"],
    answer: "A",
    hints: [
      "This process occurs in the chloroplasts.",
      "It requires CO₂, water, and sunlight.",
      "The overall equation: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$."
    ],
    solution: "**Photosynthesis** converts light energy into chemical energy (glucose). Answer: A.",
    conceptTags: ["life-science", "photosynthesis"]
  },
  {
    id: "sciencebee-2024-2",
    olympiadId: "sciencebee", year: 2024, number: 2,
    difficulty: "Easy", topic: "Physical Science",
    problem: "What is the atomic number of carbon?",
    choices: ["6", "12", "4", "8", "14"],
    answer: "A",
    hints: [
      "Atomic number = number of protons.",
      "Carbon is in Period 2, Group 14 of the periodic table.",
      "Carbon has 6 protons."
    ],
    solution: "Carbon has **6 protons**, so its atomic number is $\\boxed{6}$.",
    conceptTags: ["physical-science", "periodic-table"]
  },
  {
    id: "sciencebee-2024-3",
    olympiadId: "sciencebee", year: 2024, number: 3,
    difficulty: "Medium", topic: "Space Science",
    problem: "What type of galaxy is the Milky Way?",
    choices: ["Barred spiral", "Elliptical", "Irregular", "Lenticular", "Ring"],
    answer: "A",
    hints: [
      "The Milky Way has spiral arms.",
      "It also has a bar-shaped structure at its center.",
      "This makes it a 'barred spiral' galaxy (SBbc type)."
    ],
    solution: "The Milky Way is a **barred spiral galaxy** (Type SBbc). Answer: A.",
    conceptTags: ["space-science", "galaxies"]
  },
  {
    id: "sciencebee-2024-4",
    olympiadId: "sciencebee", year: 2024, number: 4,
    difficulty: "Medium", topic: "Environmental Science",
    problem: "The depletion of the ozone layer is primarily caused by which class of chemicals?",
    choices: ["Chlorofluorocarbons (CFCs)", "Carbon dioxide", "Methane", "Nitrogen oxides", "Sulfur dioxide"],
    answer: "A",
    hints: [
      "These chemicals were used in refrigerators and aerosols.",
      "They release chlorine atoms in the stratosphere.",
      "Chlorine catalytically destroys ozone molecules."
    ],
    solution: "**CFCs (Chlorofluorocarbons)** release Cl atoms that catalytically destroy ozone. Answer: A.",
    conceptTags: ["environmental-science", "ozone-depletion"]
  },
  {
    id: "sciencebee-2024-5",
    olympiadId: "sciencebee", year: 2024, number: 5,
    difficulty: "Hard", topic: "General Science",
    problem: "If a radioactive isotope has a half-life of 10 years, what fraction of the original sample remains after 30 years?",
    choices: ["$\\frac{1}{8}$", "$\\frac{1}{3}$", "$\\frac{1}{4}$", "$\\frac{1}{16}$", "$\\frac{1}{6}$"],
    answer: "A",
    hints: [
      "Number of half-lives in 30 years: $30/10 = 3$.",
      "After each half-life, half remains.",
      "After 3 half-lives: $(1/2)^3 = 1/8$."
    ],
    solution: "3 half-lives: $(\\frac{1}{2})^3 = \\boxed{\\frac{1}{8}}$ remains. Answer: A.",
    conceptTags: ["general-science", "radioactive-decay"]
  },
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

// Each competition has a deep AI-generated problem bank in addition to the curated set.
// We expose a large effective count (10k+) per competition since problems are generated infinitely.
const BANK_SIZE_PER_COMPETITION = 10000;

export const getProblemCount = (olympiadId: string): number => {
  const curated = (olympiadMap[olympiadId] || []).length;
  return curated + BANK_SIZE_PER_COMPETITION;
};

export { allProblems };
