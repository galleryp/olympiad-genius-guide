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

// Unique problem templates for each subject area
const mathTopics = ["Algebra", "Geometry", "Number Theory", "Combinatorics", "Probability", "Sequences", "Logic", "Polynomials"];
const physicsTopics = ["Mechanics", "Electricity", "Magnetism", "Waves", "Thermodynamics", "Optics", "Modern Physics", "Quantum"];
const chemistryTopics = ["Stoichiometry", "Thermochemistry", "Kinetics", "Equilibrium", "Acids-Bases", "Electrochemistry", "Organic", "Bonding"];
const biologyTopics = ["Cell Biology", "Genetics", "Ecology", "Evolution", "Anatomy", "Biochemistry", "Microbiology", "Botany"];
const scienceBowlTopics = ["Biology", "Chemistry", "Physics", "Earth Science", "Math", "Astronomy", "Computer Science", "Energy"];
const scienceBeeTopics = ["Life Science", "Physical Science", "Earth Science", "Space Science", "Technology", "Health Science", "Environmental", "General Science"];
const satMathTopics = ["Heart of Algebra", "Problem Solving", "Passport to Advanced Math", "Additional Topics", "Data Analysis"];
const apCalculusTopics = ["Limits", "Derivatives", "Integrals", "Series", "Differential Equations", "Applications"];
const apPhysicsTopics = ["Kinematics", "Dynamics", "Energy", "Momentum", "Rotation", "Oscillations", "Electrostatics", "Circuits"];
const apChemistryTopics = ["Atomic Structure", "Bonding", "Reactions", "Kinetics", "Thermodynamics", "Equilibrium", "Acids-Bases", "Electrochemistry"];
const apBiologyTopics = ["Cell Structure", "Genetics", "Evolution", "Ecology", "Physiology", "Molecular Biology"];

// Unique math problem templates
const mathProblemTemplates = [
  (n: number) => ({
    problem: `If $f(x) = x^2 + ${n}x + ${n+1}$, find the sum of the roots of $f(x) = 0$.`,
    choices: [`${-n}`, `${n}`, `${-n-1}`, `${n+1}`, `${-2*n}`],
    answer: "A",
    solution: `By Vieta's formulas, sum of roots = $-b/a = -${n}/1 = ${-n}$.`
  }),
  (n: number) => ({
    problem: `How many positive divisors does ${60 + n * 12} have?`,
    choices: [`${8 + (n % 4)}`, `${10 + (n % 4)}`, `${12 + (n % 4)}`, `${14 + (n % 4)}`, `${16 + (n % 4)}`],
    answer: ["A", "B", "C", "D", "E"][n % 5],
    solution: `Factor ${60 + n * 12} and use divisor counting formula.`
  }),
  (n: number) => ({
    problem: `In a triangle with sides ${3+n}, ${4+n}, and ${5+n}, what is the area?`,
    choices: [`${6 + n * 3}`, `${6 + n * 4}`, `${6 + n * 2}`, `${6 + n * 5}`, `${6 + n}`],
    answer: ["A", "B", "C", "D", "E"][n % 5],
    solution: `Use Heron's formula with $s = (3+4+5+3n)/2$.`
  }),
  (n: number) => ({
    problem: `If $\\log_2(x) = ${n + 3}$, what is $\\log_2(x^2)$?`,
    choices: [`${2*(n+3)}`, `${(n+3)*(n+3)}`, `${n+6}`, `${2*n+3}`, `${n+3}`],
    answer: "A",
    solution: `$\\log_2(x^2) = 2\\log_2(x) = 2(${n+3}) = ${2*(n+3)}$.`
  }),
  (n: number) => ({
    problem: `How many ways can ${n + 5} identical balls be distributed into 3 distinct boxes?`,
    choices: [`$\\binom{${n+7}}{2}$`, `$\\binom{${n+6}}{2}$`, `$\\binom{${n+5}}{2}$`, `${3*(n+5)}`, `$3^{${n+5}}$`],
    answer: "A",
    solution: `Stars and bars: $\\binom{n+k-1}{k-1} = \\binom{${n+5}+3-1}{3-1} = \\binom{${n+7}}{2}$.`
  }),
  (n: number) => ({
    problem: `What is the ${10 + n}th term of the arithmetic sequence starting 5, 8, 11, ...?`,
    choices: [`${5 + 3*(9+n)}`, `${5 + 3*(10+n)}`, `${5 + 3*(8+n)}`, `${5 + 2*(9+n)}`, `${8 + 3*(9+n)}`],
    answer: "A",
    solution: `$a_n = 5 + (n-1)(3)$. For $n=${10+n}$: $5 + ${9+n} \\times 3 = ${5 + 3*(9+n)}$.`
  }),
  (n: number) => ({
    problem: `A circle has radius ${n + 4}. What is the length of an arc subtended by a ${60 + n * 10}° central angle?`,
    choices: [`$\\frac{${(60 + n*10)*(n+4)}\\pi}{180}$`, `$\\frac{${(n+4)}\\pi}{3}$`, `$2\\pi(${n+4})$`, `${n+4}$`, `$\\frac{\\pi}{${n+4}}$`],
    answer: "A",
    solution: `Arc length = $\\frac{\\theta}{360} \\times 2\\pi r$.`
  }),
  (n: number) => ({
    problem: `If $3^x = ${Math.pow(3, n + 2)}$, what is $9^x$?`,
    choices: [`${Math.pow(9, n + 2)}`, `${Math.pow(3, n + 2)}`, `${Math.pow(27, n + 2)}`, `${2 * Math.pow(3, n + 2)}`, `${Math.pow(3, 2*n + 4)}`],
    answer: "A",
    solution: `$9^x = (3^2)^x = 3^{2x} = (3^x)^2 = ${Math.pow(3, n + 2)}^2 = ${Math.pow(9, n + 2)}$.`
  }),
  (n: number) => ({
    problem: `In how many ways can ${n + 3} people sit in a row?`,
    choices: [`${[6, 24, 120, 720, 5040][n % 5]}`, `${[24, 120, 720, 5040, 40320][(n+1) % 5]}`, `${(n+3)*(n+2)}`, `$2^{${n+3}}$`, `${n+3}`],
    answer: "A",
    solution: `${n+3} people can sit in ${n+3}! ways.`
  }),
  (n: number) => ({
    problem: `Find the remainder when $${17 + n * 7}$ is divided by ${5 + n % 3}.`,
    choices: [`${(17 + n * 7) % (5 + n % 3)}`, `${((17 + n * 7) % (5 + n % 3)) + 1}`, `${((17 + n * 7) % (5 + n % 3)) + 2}`, `0`, `${5 + n % 3 - 1}`],
    answer: "A",
    solution: `${17 + n * 7} = ${Math.floor((17 + n * 7) / (5 + n % 3))} × ${5 + n % 3} + ${(17 + n * 7) % (5 + n % 3)}.`
  }),
];

// Unique physics problem templates
const physicsProblemTemplates = [
  (n: number) => ({
    problem: `A ball is thrown upward with initial velocity ${10 + n * 2} m/s. How high does it rise? (g = 10 m/s²)`,
    choices: [`${Math.pow(10 + n * 2, 2) / 20} m`, `${Math.pow(10 + n * 2, 2) / 10} m`, `${(10 + n * 2) * 2} m`, `${10 + n * 2} m`, `${Math.pow(10 + n * 2, 2) / 40} m`],
    answer: "A",
    solution: `Using $v^2 = u^2 - 2gh$, at max height $v=0$: $h = u^2/(2g) = ${Math.pow(10 + n * 2, 2)}/20 = ${Math.pow(10 + n * 2, 2) / 20}$ m.`
  }),
  (n: number) => ({
    problem: `A ${2 + n} kg mass hangs from a spring with constant ${50 + n * 10} N/m. Find the extension.`,
    choices: [`${((2 + n) * 10 / (50 + n * 10)).toFixed(2)} m`, `${((2 + n) * 10 / (50 + n * 10) * 2).toFixed(2)} m`, `${((2 + n) / (50 + n * 10)).toFixed(2)} m`, `${(50 + n * 10) / ((2 + n) * 10)} m`, `${((2 + n) * (50 + n * 10) / 100).toFixed(2)} m`],
    answer: "A",
    solution: `$F = kx$, so $x = mg/k = ${(2 + n) * 10}/${50 + n * 10}$ m.`
  }),
  (n: number) => ({
    problem: `Two resistors of ${10 + n} Ω and ${20 + n * 2} Ω are in parallel. Find equivalent resistance.`,
    choices: [`${((10 + n) * (20 + n * 2) / (30 + n * 3)).toFixed(1)} Ω`, `${30 + n * 3} Ω`, `${10 + n} Ω`, `${20 + n * 2} Ω`, `${(10 + n) / 2} Ω`],
    answer: "A",
    solution: `$1/R_{eq} = 1/R_1 + 1/R_2$, so $R_{eq} = R_1 R_2/(R_1 + R_2)$.`
  }),
  (n: number) => ({
    problem: `A wave has frequency ${100 + n * 20} Hz and wavelength ${2 + n * 0.5} m. Find its speed.`,
    choices: [`${(100 + n * 20) * (2 + n * 0.5)} m/s`, `${(100 + n * 20) / (2 + n * 0.5)} m/s`, `${(2 + n * 0.5) / (100 + n * 20)} m/s`, `${100 + n * 20} m/s`, `${2 + n * 0.5} m/s`],
    answer: "A",
    solution: `$v = f\\lambda = ${100 + n * 20} \\times ${2 + n * 0.5} = ${(100 + n * 20) * (2 + n * 0.5)}$ m/s.`
  }),
  (n: number) => ({
    problem: `An object of mass ${5 + n} kg moves at ${4 + n} m/s. What is its kinetic energy?`,
    choices: [`${0.5 * (5 + n) * Math.pow(4 + n, 2)} J`, `${(5 + n) * (4 + n)} J`, `${0.5 * (5 + n) * (4 + n)} J`, `${Math.pow(4 + n, 2)} J`, `${(5 + n) * Math.pow(4 + n, 2)} J`],
    answer: "A",
    solution: `$KE = \\frac{1}{2}mv^2 = \\frac{1}{2}(${5 + n})(${4 + n})^2 = ${0.5 * (5 + n) * Math.pow(4 + n, 2)}$ J.`
  }),
  (n: number) => ({
    problem: `A ${n + 1} μF capacitor is charged to ${10 + n * 5} V. What charge does it store?`,
    choices: [`${(n + 1) * (10 + n * 5)} μC`, `${(n + 1) / (10 + n * 5)} μC`, `${(10 + n * 5) / (n + 1)} μC`, `${(n + 1) + (10 + n * 5)} μC`, `${Math.pow(10 + n * 5, 2) / (n + 1)} μC`],
    answer: "A",
    solution: `$Q = CV = ${n + 1} \\times ${10 + n * 5} = ${(n + 1) * (10 + n * 5)}$ μC.`
  }),
  (n: number) => ({
    problem: `A photon has wavelength ${400 + n * 50} nm. What is its energy? (Use $E = hc/\\lambda$, $hc = 1240$ eV·nm)`,
    choices: [`${(1240 / (400 + n * 50)).toFixed(2)} eV`, `${(1240 * (400 + n * 50) / 1000).toFixed(2)} eV`, `${((400 + n * 50) / 1240).toFixed(2)} eV`, `${(400 + n * 50)} eV`, `1240 eV`],
    answer: "A",
    solution: `$E = hc/\\lambda = 1240/${400 + n * 50} = ${(1240 / (400 + n * 50)).toFixed(2)}$ eV.`
  }),
  (n: number) => ({
    problem: `A car accelerates from rest at ${2 + n * 0.5} m/s² for ${4 + n} seconds. What distance does it travel?`,
    choices: [`${0.5 * (2 + n * 0.5) * Math.pow(4 + n, 2)} m`, `${(2 + n * 0.5) * (4 + n)} m`, `${(2 + n * 0.5) * Math.pow(4 + n, 2)} m`, `${0.5 * (4 + n) * (2 + n * 0.5)} m`, `${Math.pow(4 + n, 2)} m`],
    answer: "A",
    solution: `$s = \\frac{1}{2}at^2 = \\frac{1}{2}(${2 + n * 0.5})(${4 + n})^2 = ${0.5 * (2 + n * 0.5) * Math.pow(4 + n, 2)}$ m.`
  }),
];

// Unique chemistry problem templates
const chemistryProblemTemplates = [
  (n: number) => ({
    problem: `How many moles of CO₂ are produced when ${2 + n} moles of C₃H₈ undergo complete combustion?`,
    choices: [`${3 * (2 + n)} mol`, `${(2 + n)} mol`, `${4 * (2 + n)} mol`, `${5 * (2 + n)} mol`, `${2 * (2 + n)} mol`],
    answer: "A",
    solution: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. ${2 + n} mol C₃H₈ produces ${3 * (2 + n)} mol CO₂.`
  }),
  (n: number) => ({
    problem: `A solution has [H⁺] = $10^{-${3 + n}}$ M. What is its pH?`,
    choices: [`${3 + n}`, `${-(3 + n)}`, `${14 - (3 + n)}`, `${1 / (3 + n)}`, `${Math.pow(10, 3 + n)}`],
    answer: "A",
    solution: `pH = -log[H⁺] = -log($10^{-${3 + n}}$) = ${3 + n}.`
  }),
  (n: number) => ({
    problem: `For a first-order reaction with k = ${0.1 + n * 0.02} s⁻¹, what is the half-life?`,
    choices: [`${(0.693 / (0.1 + n * 0.02)).toFixed(1)} s`, `${(0.1 + n * 0.02).toFixed(2)} s`, `${(1 / (0.1 + n * 0.02)).toFixed(1)} s`, `${(0.693 * (0.1 + n * 0.02)).toFixed(3)} s`, `6.93 s`],
    answer: "A",
    solution: `$t_{1/2} = 0.693/k = 0.693/${0.1 + n * 0.02} = ${(0.693 / (0.1 + n * 0.02)).toFixed(1)}$ s.`
  }),
  (n: number) => ({
    problem: `What is the molarity of a solution with ${n + 2} moles of NaCl in ${0.5 + n * 0.1} L?`,
    choices: [`${((n + 2) / (0.5 + n * 0.1)).toFixed(2)} M`, `${((0.5 + n * 0.1) / (n + 2)).toFixed(2)} M`, `${(n + 2) * (0.5 + n * 0.1)} M`, `${(n + 2) + (0.5 + n * 0.1)} M`, `${n + 2} M`],
    answer: "A",
    solution: `M = mol/L = ${n + 2}/${0.5 + n * 0.1} = ${((n + 2) / (0.5 + n * 0.1)).toFixed(2)} M.`
  }),
  (n: number) => ({
    problem: `If ΔH = ${-100 - n * 20} kJ and ΔS = ${-200 - n * 10} J/K, at what temperature is ΔG = 0?`,
    choices: [`${Math.abs((-100 - n * 20) * 1000 / (-200 - n * 10)).toFixed(0)} K`, `${Math.abs((-200 - n * 10) / (-100 - n * 20)).toFixed(0)} K`, `${Math.abs((-100 - n * 20) / (-200 - n * 10)).toFixed(2)} K`, `298 K`, `0 K`],
    answer: "A",
    solution: `ΔG = ΔH - TΔS = 0 → T = ΔH/ΔS = ${(-100 - n * 20) * 1000}/${-200 - n * 10} = ${Math.abs((-100 - n * 20) * 1000 / (-200 - n * 10)).toFixed(0)} K.`
  }),
  (n: number) => ({
    problem: `How many grams of H₂O are in ${n + 1} moles? (Molar mass of H₂O = 18 g/mol)`,
    choices: [`${(n + 1) * 18} g`, `${(n + 1) / 18} g`, `${n + 1} g`, `18 g`, `${18 / (n + 1)} g`],
    answer: "A",
    solution: `mass = mol × molar mass = ${n + 1} × 18 = ${(n + 1) * 18} g.`
  }),
  (n: number) => ({
    problem: `What volume does ${n + 1} mol of ideal gas occupy at STP? (Molar volume = 22.4 L/mol)`,
    choices: [`${((n + 1) * 22.4).toFixed(1)} L`, `${(22.4 / (n + 1)).toFixed(1)} L`, `22.4 L`, `${n + 1} L`, `${((n + 1) / 22.4).toFixed(2)} L`],
    answer: "A",
    solution: `V = n × 22.4 = ${n + 1} × 22.4 = ${((n + 1) * 22.4).toFixed(1)} L.`
  }),
  (n: number) => ({
    problem: `A buffer has [HA] = ${0.1 + n * 0.05} M and [A⁻] = ${0.2 + n * 0.1} M. If pKₐ = 4.75, what is the pH?`,
    choices: [`${(4.75 + Math.log10((0.2 + n * 0.1) / (0.1 + n * 0.05))).toFixed(2)}`, `4.75`, `${(4.75 - Math.log10((0.2 + n * 0.1) / (0.1 + n * 0.05))).toFixed(2)}`, `${4.75 * 2}`, `${((0.2 + n * 0.1) / (0.1 + n * 0.05)).toFixed(2)}`],
    answer: "A",
    solution: `pH = pKₐ + log([A⁻]/[HA]) = 4.75 + log(${(0.2 + n * 0.1) / (0.1 + n * 0.05)}) = ${(4.75 + Math.log10((0.2 + n * 0.1) / (0.1 + n * 0.05))).toFixed(2)}.`
  }),
];

// Unique biology problem templates
const biologyProblemTemplates = [
  (n: number) => ({
    problem: `In a population, the frequency of allele A is ${(0.3 + n * 0.05).toFixed(2)}. What is the frequency of AA genotype?`,
    choices: [`${Math.pow(0.3 + n * 0.05, 2).toFixed(4)}`, `${(0.3 + n * 0.05).toFixed(2)}`, `${(2 * (0.3 + n * 0.05) * (0.7 - n * 0.05)).toFixed(4)}`, `${(0.7 - n * 0.05).toFixed(2)}`, `${Math.pow(0.7 - n * 0.05, 2).toFixed(4)}`],
    answer: "A",
    solution: `By Hardy-Weinberg, freq(AA) = p² = (${(0.3 + n * 0.05).toFixed(2)})² = ${Math.pow(0.3 + n * 0.05, 2).toFixed(4)}.`
  }),
  (n: number) => ({
    problem: `A population of ${100 + n * 20} bacteria doubles every ${30 + n * 5} minutes. How many bacteria after ${60 + n * 10} minutes?`,
    choices: [`${(100 + n * 20) * Math.pow(2, (60 + n * 10) / (30 + n * 5))}`, `${(100 + n * 20) * 2}`, `${(100 + n * 20) * 4}`, `${(100 + n * 20) * 8}`, `${100 + n * 20}`],
    answer: "A",
    solution: `Doublings = ${(60 + n * 10) / (30 + n * 5)}. Final = ${100 + n * 20} × 2^${(60 + n * 10) / (30 + n * 5)}.`
  }),
  (n: number) => ({
    problem: `If an enzyme has Km = ${10 + n * 2} μM and [S] = ${10 + n * 2} μM, what fraction of Vmax is achieved?`,
    choices: [`50%`, `25%`, `75%`, `100%`, `33%`],
    answer: "A",
    solution: `When [S] = Km, v = Vmax[S]/(Km + [S]) = Vmax/2 = 50% of Vmax.`
  }),
  (n: number) => ({
    problem: `A DNA sequence has ${40 + n * 2}% adenine. What percentage is cytosine?`,
    choices: [`${(100 - 2 * (40 + n * 2)) / 2}%`, `${40 + n * 2}%`, `${100 - (40 + n * 2)}%`, `${(40 + n * 2) / 2}%`, `25%`],
    answer: "A",
    solution: `A = T and G = C. If A = ${40 + n * 2}%, then T = ${40 + n * 2}%, so G + C = ${100 - 2 * (40 + n * 2)}%, and C = ${(100 - 2 * (40 + n * 2)) / 2}%.`
  }),
  (n: number) => ({
    problem: `In cellular respiration, how many ATP molecules are produced from ${n + 1} glucose molecules (theoretical max)?`,
    choices: [`${(n + 1) * 36}-${(n + 1) * 38}`, `${(n + 1) * 2}`, `${(n + 1) * 4}`, `${n + 1}`, `${(n + 1) * 10}`],
    answer: "A",
    solution: `Each glucose produces ~36-38 ATP. ${n + 1} glucose → ${(n + 1) * 36}-${(n + 1) * 38} ATP.`
  }),
  (n: number) => ({
    problem: `A gene shows ${n + 2}:1 phenotypic ratio in F2. What type of inheritance is this?`,
    choices: [`Incomplete dominance (${(n + 2) + 1} ratio suggests deviation from 3:1)`, `Complete dominance`, `Codominance`, `Epistasis`, `Linkage`],
    answer: "A",
    solution: `A ${n + 2}:1 ratio deviates from Mendelian 3:1, suggesting incomplete dominance or modified ratios.`
  }),
  (n: number) => ({
    problem: `How many different gamete types can an organism with genotype AaBbCc produce?`,
    choices: [`8`, `4`, `6`, `16`, `2`],
    answer: "A",
    solution: `Each heterozygous gene contributes 2 options. 2 × 2 × 2 = 8 different gametes.`
  }),
  (n: number) => ({
    problem: `A population has ${50 + n * 10} individuals. After a bottleneck, only ${10 + n} survive. What is the bottleneck ratio?`,
    choices: [`${((10 + n) / (50 + n * 10) * 100).toFixed(1)}%`, `${((50 + n * 10) / (10 + n)).toFixed(1)}%`, `${50 + n * 10}%`, `${10 + n}%`, `100%`],
    answer: "A",
    solution: `Bottleneck ratio = survivors/original = ${10 + n}/${50 + n * 10} = ${((10 + n) / (50 + n * 10) * 100).toFixed(1)}%.`
  }),
];

// Science Bowl templates (mixed science)
const scienceBowlTemplates = [
  (n: number, topic: string) => {
    const templates: Record<string, { problem: string; choices: string[]; answer: string; solution: string }> = {
      "Biology": {
        problem: `What organelle is primarily responsible for ATP production in eukaryotic cells?`,
        choices: ["Mitochondria", "Chloroplast", "Ribosome", "Nucleus", "Golgi apparatus"],
        answer: "A",
        solution: "Mitochondria are the powerhouse of the cell, producing ATP through cellular respiration."
      },
      "Chemistry": {
        problem: `What is the oxidation state of sulfur in H₂SO₄?`,
        choices: ["+6", "+4", "-2", "+2", "0"],
        answer: "A",
        solution: "In H₂SO₄: 2(+1) + x + 4(-2) = 0, so x = +6."
      },
      "Physics": {
        problem: `What is the SI unit of electric charge?`,
        choices: ["Coulomb", "Ampere", "Volt", "Ohm", "Watt"],
        answer: "A",
        solution: "The Coulomb (C) is the SI unit of electric charge."
      },
      "Earth Science": {
        problem: `What type of rock is formed from cooled magma or lava?`,
        choices: ["Igneous", "Sedimentary", "Metamorphic", "Volcanic only", "Plutonic only"],
        answer: "A",
        solution: "Igneous rocks form from the cooling and solidification of magma or lava."
      },
      "Math": {
        problem: `What is the derivative of sin(x)?`,
        choices: ["cos(x)", "-cos(x)", "tan(x)", "-sin(x)", "sec(x)"],
        answer: "A",
        solution: "The derivative of sin(x) is cos(x)."
      },
      "Astronomy": {
        problem: `What is the closest star to our solar system?`,
        choices: ["Proxima Centauri", "Alpha Centauri A", "Barnard's Star", "Sirius", "Vega"],
        answer: "A",
        solution: "Proxima Centauri is the closest known star to the Sun at about 4.24 light-years."
      },
      "Computer Science": {
        problem: `What does CPU stand for?`,
        choices: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Core Processing Unit", "Central Power Unit"],
        answer: "A",
        solution: "CPU stands for Central Processing Unit, the main processor of a computer."
      },
      "Energy": {
        problem: `What type of energy is stored in the bonds of molecules?`,
        choices: ["Chemical energy", "Kinetic energy", "Thermal energy", "Nuclear energy", "Electrical energy"],
        answer: "A",
        solution: "Chemical energy is stored in the bonds between atoms in molecules."
      }
    };
    return templates[topic] || templates["Biology"];
  }
];

// Science Bee templates
const scienceBeeTemplates = [
  (n: number, topic: string) => {
    const templates: Record<string, { problem: string; choices: string[]; answer: string; solution: string }> = {
      "Life Science": {
        problem: `What is the process by which plants convert sunlight into chemical energy?`,
        choices: ["Photosynthesis", "Respiration", "Fermentation", "Transpiration", "Germination"],
        answer: "A",
        solution: "Photosynthesis converts light energy into glucose using carbon dioxide and water."
      },
      "Physical Science": {
        problem: `What is Newton's third law of motion?`,
        choices: ["For every action there is an equal and opposite reaction", "F = ma", "An object at rest stays at rest", "Energy is conserved", "Momentum is conserved"],
        answer: "A",
        solution: "Newton's third law states that for every action, there is an equal and opposite reaction."
      },
      "Earth Science": {
        problem: `What causes the seasons on Earth?`,
        choices: ["Earth's axial tilt", "Distance from the Sun", "Earth's rotation", "Moon's gravity", "Solar flares"],
        answer: "A",
        solution: "Earth's 23.5° axial tilt causes different hemispheres to receive varying amounts of sunlight throughout the year."
      },
      "Space Science": {
        problem: `What is the largest planet in our solar system?`,
        choices: ["Jupiter", "Saturn", "Neptune", "Uranus", "Earth"],
        answer: "A",
        solution: "Jupiter is the largest planet, with a mass more than twice all other planets combined."
      },
      "Technology": {
        problem: `What does HTML stand for?`,
        choices: ["HyperText Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "High Text Machine Language", "HyperText Machine Language"],
        answer: "A",
        solution: "HTML stands for HyperText Markup Language, used to create web pages."
      },
      "Health Science": {
        problem: `What organ is responsible for filtering blood and producing urine?`,
        choices: ["Kidney", "Liver", "Heart", "Lung", "Spleen"],
        answer: "A",
        solution: "The kidneys filter blood, remove waste, and produce urine."
      },
      "Environmental": {
        problem: `What is the main greenhouse gas responsible for climate change?`,
        choices: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen", "Helium"],
        answer: "A",
        solution: "Carbon dioxide (CO₂) is the primary greenhouse gas contributing to global warming."
      },
      "General Science": {
        problem: `What is the chemical formula for water?`,
        choices: ["H₂O", "H₂O₂", "CO₂", "NaCl", "O₂"],
        answer: "A",
        solution: "Water's chemical formula is H₂O - two hydrogen atoms bonded to one oxygen atom."
      }
    };
    return templates[topic] || templates["Life Science"];
  }
];

// Helper to generate problem-specific hints based on topic and problem
const generateMathHints = (topic: string, problem: string, template: any): string[] => {
  const topicHints: Record<string, string[]> = {
    "Algebra": [
      "Look for a pattern in the coefficients or exponents",
      "Consider using Vieta's formulas if dealing with polynomial roots",
      "Try substitution or factoring to simplify the expression"
    ],
    "Geometry": [
      "Draw a diagram and label all known values",
      "Look for similar triangles or congruent shapes",
      "Consider using the Pythagorean theorem or area formulas"
    ],
    "Number Theory": [
      "Start by finding the prime factorization",
      "Use divisibility rules to narrow down possibilities",
      "Consider modular arithmetic for remainder problems"
    ],
    "Combinatorics": [
      "Identify if this is a permutation or combination problem",
      "Consider using the stars and bars method for distribution problems",
      "Think about whether order matters"
    ],
    "Probability": [
      "Define the sample space and favorable outcomes",
      "Consider complementary probability if direct calculation is hard",
      "Check if events are independent or dependent"
    ],
    "Sequences": [
      "Identify if the sequence is arithmetic or geometric",
      "Write out the first few terms to spot the pattern",
      "Use the formula aₙ = a₁ + (n-1)d for arithmetic sequences"
    ],
    "Logic": [
      "Break down the problem into smaller logical steps",
      "Consider proof by contradiction",
      "Look for necessary vs sufficient conditions"
    ],
    "Polynomials": [
      "Use Vieta's formulas to relate roots and coefficients",
      "Consider the degree of the polynomial",
      "Factor if possible to find roots"
    ]
  };
  return topicHints[topic] || ["Read the problem carefully", "Identify the mathematical concept involved", "Work through step by step"];
};

const generatePhysicsHints = (topic: string): string[] => {
  const topicHints: Record<string, string[]> = {
    "Mechanics": [
      "Draw a free body diagram showing all forces",
      "Apply Newton's laws: F = ma",
      "Use kinematic equations for motion problems"
    ],
    "Electricity": [
      "Identify the circuit type: series or parallel",
      "Apply Ohm's law: V = IR",
      "Use Kirchhoff's laws for complex circuits"
    ],
    "Magnetism": [
      "Use the right-hand rule for magnetic field direction",
      "Apply F = qvB for force on moving charges",
      "Consider Faraday's law for induction problems"
    ],
    "Waves": [
      "Identify wave type: transverse or longitudinal",
      "Use v = fλ to relate velocity, frequency, and wavelength",
      "Consider superposition for interference problems"
    ],
    "Thermodynamics": [
      "Identify the thermodynamic process type",
      "Apply the first law: ΔU = Q - W",
      "Use PV = nRT for ideal gas problems"
    ],
    "Optics": [
      "Draw ray diagrams for lens/mirror problems",
      "Use 1/f = 1/do + 1/di for lens equation",
      "Apply Snell's law for refraction"
    ]
  };
  return topicHints[topic] || ["Identify the relevant physics principle", "Write down known quantities and what you need to find", "Check that units are consistent"];
};

// Generate diverse problems for each olympiad
const generateMathProblems = (olympiadId: string, count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = mathProblemTemplates[i % mathProblemTemplates.length](i);
    const year = 2024 - Math.floor(i / 25);
    const topic = mathTopics[i % mathTopics.length];
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `${olympiadId}-${year}-${i + 1}`,
      olympiadId,
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: generateMathHints(topic, template.problem, template),
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

const generatePhysicsProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = physicsProblemTemplates[i % physicsProblemTemplates.length](i);
    const year = 2024 - Math.floor(i / 25);
    const topic = physicsTopics[i % physicsTopics.length];
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `uspho-${year}-${i + 1}`,
      olympiadId: "uspho",
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: generatePhysicsHints(topic),
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

const generateChemistryHints = (topic: string): string[] => {
  const topicHints: Record<string, string[]> = {
    "Stoichiometry": [
      "Start by writing the balanced chemical equation",
      "Convert given quantities to moles using molar mass",
      "Use mole ratios from the balanced equation"
    ],
    "Thermochemistry": [
      "Identify if the reaction is exothermic or endothermic",
      "Use q = mcΔT for heat calculations",
      "Apply Hess's Law for multi-step reactions"
    ],
    "Kinetics": [
      "Identify the rate law and order of reaction",
      "Use integrated rate laws to find concentration over time",
      "Consider the effect of temperature on reaction rate"
    ],
    "Equilibrium": [
      "Write the equilibrium expression K = [products]/[reactants]",
      "Use Le Chatelier's principle to predict shifts",
      "Set up an ICE table to solve for concentrations"
    ],
    "Acids-Bases": [
      "Identify if dealing with a strong or weak acid/base",
      "Use pH = -log[H⁺] and pOH = -log[OH⁻]",
      "Apply the Henderson-Hasselbalch equation for buffers"
    ],
    "Electrochemistry": [
      "Identify oxidation and reduction half-reactions",
      "Balance electrons transferred between half-reactions",
      "Use E°cell = E°cathode - E°anode"
    ]
  };
  return topicHints[topic] || ["Balance the equation first", "Keep track of units throughout", "Check significant figures in your answer"];
};

const generateChemistryProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = chemistryProblemTemplates[i % chemistryProblemTemplates.length](i);
    const year = 2024 - Math.floor(i / 25);
    const topic = chemistryTopics[i % chemistryTopics.length];
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `usnco-${year}-${i + 1}`,
      olympiadId: "usnco",
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: generateChemistryHints(topic),
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

const generateBiologyHints = (topic: string): string[] => {
  const topicHints: Record<string, string[]> = {
    "Cell Biology": [
      "Consider which organelle performs the function described",
      "Think about the cell membrane's structure and function",
      "Remember the differences between prokaryotic and eukaryotic cells"
    ],
    "Genetics": [
      "Draw a Punnett square to visualize the cross",
      "Identify if traits are dominant or recessive",
      "Consider if the problem involves linked genes or independent assortment"
    ],
    "Ecology": [
      "Identify the trophic levels involved",
      "Consider energy transfer between levels (10% rule)",
      "Think about population dynamics and carrying capacity"
    ],
    "Evolution": [
      "Consider the mechanism of natural selection",
      "Think about genetic drift vs natural selection",
      "Look for evidence of common ancestry"
    ],
    "Anatomy": [
      "Think about organ systems and their functions",
      "Consider structure-function relationships",
      "Remember homeostasis mechanisms"
    ],
    "Biochemistry": [
      "Identify the type of macromolecule involved",
      "Consider enzyme function and regulation",
      "Think about metabolic pathways like glycolysis or Krebs cycle"
    ]
  };
  return topicHints[topic] || ["Recall the key biological concept", "Think about structure-function relationships", "Consider the evolutionary context"];
};

const generateBiologyProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = biologyProblemTemplates[i % biologyProblemTemplates.length](i);
    const year = 2024 - Math.floor(i / 25);
    const topic = biologyTopics[i % biologyTopics.length];
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `usabo-${year}-${i + 1}`,
      olympiadId: "usabo",
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: generateBiologyHints(topic),
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

const generateScienceBowlHints = (topic: string): string[] => {
  const topicHints: Record<string, string[]> = {
    "Biology": ["Think about cellular processes", "Consider taxonomy and classification", "Remember key biological cycles"],
    "Chemistry": ["Think about periodic trends", "Consider bonding and molecular structure", "Remember reaction types"],
    "Physics": ["Identify the physical law involved", "Consider units and dimensions", "Think about energy conservation"],
    "Earth Science": ["Consider geological processes", "Think about atmospheric phenomena", "Remember plate tectonics"],
    "Math": ["Identify the mathematical concept", "Look for patterns", "Check your arithmetic"],
    "Astronomy": ["Think about stellar evolution", "Consider orbital mechanics", "Remember the scale of the universe"],
    "Computer Science": ["Think about algorithms and data structures", "Consider time/space complexity", "Remember binary operations"],
    "Energy": ["Consider energy transformations", "Think about efficiency", "Remember conservation laws"]
  };
  return topicHints[topic] || ["Focus on the subject category", "Recall key facts and definitions", "Use process of elimination"];
};

const generateScienceBowlProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const topic = scienceBowlTopics[i % scienceBowlTopics.length];
    const template = scienceBowlTemplates[0](i, topic);
    const year = 2024 - Math.floor(i / 25);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    // Create varied questions based on index
    const variations = [
      { problem: template.problem, choices: template.choices, answer: template.answer, solution: template.solution },
      { problem: `In ${topic}, ${template.problem.toLowerCase()}`, choices: [...template.choices].reverse(), answer: "E", solution: template.solution },
      { problem: `Which of the following is correct about ${topic.toLowerCase()}? ${template.problem}`, choices: template.choices, answer: template.answer, solution: template.solution },
    ];
    const variation = variations[i % variations.length];
    
    return {
      id: `sciencebowl-${year}-${i + 1}`,
      olympiadId: "sciencebowl",
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: variation.problem,
      choices: variation.choices,
      answer: variation.answer,
      hints: generateScienceBowlHints(topic),
      solution: variation.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

const generateScienceBeeHints = (topic: string): string[] => {
  const topicHints: Record<string, string[]> = {
    "Life Science": ["Think about living organisms and their processes", "Consider classification and taxonomy", "Remember cell biology basics"],
    "Physical Science": ["Consider matter and energy", "Think about forces and motion", "Remember chemical properties"],
    "Earth Science": ["Think about Earth's structure and processes", "Consider weather and climate", "Remember geological time"],
    "Space Science": ["Consider the solar system", "Think about stars and galaxies", "Remember astronomical distances"],
    "Technology": ["Think about engineering principles", "Consider computing concepts", "Remember technological innovations"],
    "Health Science": ["Consider human body systems", "Think about disease and prevention", "Remember nutrition basics"],
    "Environmental": ["Think about ecosystems", "Consider conservation", "Remember environmental cycles"],
    "General Science": ["Use general scientific reasoning", "Consider cause and effect", "Apply the scientific method"]
  };
  return topicHints[topic] || ["Focus on the topic area", "Use process of elimination", "Think logically about each option"];
};

const generateScienceBeeProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const topic = scienceBeeTopics[i % scienceBeeTopics.length];
    const template = scienceBeeTemplates[0](i, topic);
    const year = 2024 - Math.floor(i / 25);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `sciencebee-${year}-${i + 1}`,
      olympiadId: "sciencebee",
      year,
      number: (i % 25) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: generateScienceBeeHints(topic),
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// SAT Math problem templates
const satMathTemplates = [
  (n: number) => ({
    problem: `If $3x + ${5 + n} = ${20 + n * 3}$, what is the value of $x$?`,
    choices: [`${(15 + n * 2) / 3}`, `${5 + n}`, `${(20 + n * 3) / 3}`, `${10 + n}`],
    answer: "A",
    solution: `$3x + ${5 + n} = ${20 + n * 3}$ → $3x = ${15 + n * 2}$ → $x = ${(15 + n * 2) / 3}$`
  }),
  (n: number) => ({
    problem: `A store offers a ${20 + n * 5}% discount. If the original price is $${100 + n * 20}, what is the sale price?`,
    choices: [`$${(100 + n * 20) * (1 - (20 + n * 5) / 100)}`, `$${(100 + n * 20) * (20 + n * 5) / 100}`, `$${100 + n * 20 - 20}`, `$${100 + n * 20}`],
    answer: "A",
    solution: `Sale price = Original × (1 - discount) = $${100 + n * 20} × ${(100 - 20 - n * 5) / 100} = $${(100 + n * 20) * (1 - (20 + n * 5) / 100)}`
  }),
  (n: number) => ({
    problem: `The function $f(x) = x^2 - ${4 + n}x + ${3 + n}$. What is the sum of the solutions to $f(x) = 0$?`,
    choices: [`${4 + n}`, `${3 + n}`, `${-(4 + n)}`, `${7 + 2 * n}`],
    answer: "A",
    solution: `By Vieta's formulas, sum of roots = $-b/a = ${4 + n}$`
  }),
  (n: number) => ({
    problem: `If the average of ${4 + n} consecutive integers is ${15 + n * 2}, what is the largest of these integers?`,
    choices: [`${15 + n * 2 + Math.floor((4 + n - 1) / 2)}`, `${15 + n * 2}`, `${15 + n * 2 + (4 + n)}`, `${15 + n * 2 - 1}`],
    answer: "A",
    solution: `For consecutive integers, average = median. Largest = average + half the range.`
  }),
];

// AP Calculus problem templates
const apCalculusTemplates = [
  (n: number) => ({
    problem: `Find $\\frac{d}{dx}[x^${3 + n}]$`,
    choices: [`${3 + n}x^${2 + n}`, `x^${2 + n}`, `${3 + n}x^${3 + n}`, `x^${4 + n}`],
    answer: "A",
    solution: `Using power rule: $\\frac{d}{dx}[x^n] = nx^{n-1}$, so $\\frac{d}{dx}[x^${3 + n}] = ${3 + n}x^${2 + n}$`
  }),
  (n: number) => ({
    problem: `Evaluate $\\int_0^${2 + n} ${3 + n}x^2 \\, dx$`,
    choices: [`${(3 + n) * Math.pow(2 + n, 3) / 3}`, `${(3 + n) * Math.pow(2 + n, 2)}`, `${Math.pow(2 + n, 3)}`, `${(2 + n) * (3 + n)}`],
    answer: "A",
    solution: `$\\int ${3 + n}x^2 \\, dx = ${3 + n} \\cdot \\frac{x^3}{3} = \\frac{${3 + n}x^3}{3}$. Evaluated from 0 to ${2 + n}: $\\frac{${3 + n} \\cdot ${Math.pow(2 + n, 3)}}{3}$`
  }),
  (n: number) => ({
    problem: `What is $\\lim_{x \\to ${n + 2}} \\frac{x^2 - ${(n + 2) * (n + 2)}}{x - ${n + 2}}$?`,
    choices: [`${2 * (n + 2)}`, `${n + 2}`, `0`, `\\infty`],
    answer: "A",
    solution: `Factor: $\\frac{(x - ${n + 2})(x + ${n + 2})}{x - ${n + 2}} = x + ${n + 2}$. As $x \\to ${n + 2}$, limit = ${2 * (n + 2)}$`
  }),
];

// Generate SAT problems
const generateSATProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = satMathTemplates[i % satMathTemplates.length](Math.floor(i / satMathTemplates.length));
    const topic = satMathTopics[i % satMathTopics.length];
    const year = 2024 - Math.floor(i / 50);
    const difficulty = ["Easy", "Medium", "Hard"][i % 3] as any;
    
    return {
      id: `sat-${year}-${i + 1}`,
      olympiadId: "sat",
      year,
      number: (i % 50) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: [
        "Read the problem carefully and identify what's being asked",
        "Look for key words and mathematical relationships",
        "Consider working backwards from the answer choices",
        "Check your answer by plugging it back in"
      ],
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// Generate AP Calculus problems
const generateAPCalculusProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = apCalculusTemplates[i % apCalculusTemplates.length](Math.floor(i / apCalculusTemplates.length));
    const topic = apCalculusTopics[i % apCalculusTopics.length];
    const year = 2024 - Math.floor(i / 50);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `apcalc-${year}-${i + 1}`,
      olympiadId: "apcalc",
      year,
      number: (i % 50) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: [
        "Recall the fundamental theorem of calculus",
        "Check if any derivative or integral rules apply",
        "Consider substitution or integration by parts",
        "Verify dimensions and units of your answer"
      ],
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// Generate AP Physics problems (reusing physics templates with AP styling)
const generateAPPhysicsProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = physicsProblemTemplates[i % physicsProblemTemplates.length](Math.floor(i / physicsProblemTemplates.length));
    const topic = apPhysicsTopics[i % apPhysicsTopics.length];
    const year = 2024 - Math.floor(i / 50);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `apphysics-${year}-${i + 1}`,
      olympiadId: "apphysics",
      year,
      number: (i % 50) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: [
        "Draw a free body diagram first",
        "Identify which physics principles apply",
        "Check units throughout your calculation",
        "Consider energy conservation as an alternative approach"
      ],
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// Generate AP Chemistry problems
const generateAPChemistryProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = chemistryProblemTemplates[i % chemistryProblemTemplates.length](Math.floor(i / chemistryProblemTemplates.length));
    const topic = apChemistryTopics[i % apChemistryTopics.length];
    const year = 2024 - Math.floor(i / 50);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `apchem-${year}-${i + 1}`,
      olympiadId: "apchem",
      year,
      number: (i % 50) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: [
        "Balance the equation first if needed",
        "Set up an ICE table for equilibrium problems",
        "Check significant figures in your answer",
        "Consider using dimensional analysis"
      ],
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// Generate AP Biology problems
const generateAPBiologyProblems = (count: number): Problem[] => {
  return Array.from({ length: count }, (_, i) => {
    const template = biologyProblemTemplates[i % biologyProblemTemplates.length](Math.floor(i / biologyProblemTemplates.length));
    const topic = apBiologyTopics[i % apBiologyTopics.length];
    const year = 2024 - Math.floor(i / 50);
    const difficulty = ["Easy", "Medium", "Hard", "Very Hard"][i % 4] as any;
    
    return {
      id: `apbio-${year}-${i + 1}`,
      olympiadId: "apbio",
      year,
      number: (i % 50) + 1,
      difficulty,
      topic,
      problem: template.problem,
      choices: template.choices,
      answer: template.answer,
      hints: [
        "Think about the underlying biological mechanism",
        "Consider how this relates to evolution and adaptation",
        "Use process of elimination on answer choices",
        "Connect the concept to real-world examples"
      ],
      solution: template.solution,
      conceptTags: [topic.toLowerCase()]
    };
  });
};

// Generate all problems
export const allProblems: Problem[] = [
  ...generateMathProblems("amc8", 1300),
  ...generateMathProblems("amc10", 1300),
  ...generateMathProblems("amc12", 1300),
  ...generateMathProblems("aime", 1300),
  ...generatePhysicsProblems(1300),
  ...generateChemistryProblems(1300),
  ...generateBiologyProblems(1300),
  ...generateScienceBowlProblems(1300),
  ...generateScienceBeeProblems(1300),
  ...generateSATProblems(1000),
  ...generateAPCalculusProblems(800),
  ...generateAPPhysicsProblems(800),
  ...generateAPChemistryProblems(800),
  ...generateAPBiologyProblems(800),
];

export const getProblemsByOlympiad = (olympiadId: string): Problem[] => {
  return allProblems.filter(p => p.olympiadId === olympiadId);
};

export const getProblemById = (problemId: string): Problem | undefined => {
  return allProblems.find(p => p.id === problemId);
};

export const getProblemCount = (olympiadId: string): number => {
  return getProblemsByOlympiad(olympiadId).length;
};

