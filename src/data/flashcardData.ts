export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
  hint?: string;
  isCustom?: boolean;
  isAIGenerated?: boolean;
}

export interface DeepDiveSection {
  title: string;
  content: string;
}

export interface APNote {
  id: string;
  unit: string;
  title: string;
  content: string;
  keyPoints: string[];
  subject: "AP Calculus" | "AP Physics" | "AP Chemistry" | "AP Biology";
  deepDive?: DeepDiveSection[];
  examTips?: string[];
}

export const flashcardData: Flashcard[] = [
  // Math - 40 cards with hints
  { id: "m1", front: "What is the Quadratic Formula?", back: "$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$", category: "Math", hint: "Think about finding roots of ax² + bx + c = 0" },
  { id: "m2", front: "Sum of first n natural numbers", back: "$\\frac{n(n+1)}{2}$", category: "Math", hint: "Pair up 1+n, 2+(n-1), etc." },
  { id: "m3", front: "What is Euler's identity?", back: "$e^{i\\pi} + 1 = 0$", category: "Math", hint: "Combines e, i, π, 1, and 0" },
  { id: "m4", front: "Law of Cosines", back: "$c^2 = a^2 + b^2 - 2ab\\cos(C)$", category: "Math", hint: "Generalization of Pythagorean theorem for any triangle" },
  { id: "m5", front: "AM-GM Inequality", back: "$\\frac{a+b}{2} \\geq \\sqrt{ab}$ for $a,b > 0$", category: "Math", hint: "Arithmetic mean ≥ Geometric mean" },
  { id: "m6", front: "Number of diagonals in n-gon", back: "$\\frac{n(n-3)}{2}$", category: "Math", hint: "Each vertex connects to n-3 others (not itself or adjacent)" },
  { id: "m7", front: "Sum of interior angles of n-gon", back: "$(n-2) \\times 180°$", category: "Math", hint: "Divide into (n-2) triangles" },
  { id: "m8", front: "Fibonacci sequence formula", back: "$F_n = F_{n-1} + F_{n-2}$, with $F_1 = F_2 = 1$", category: "Math", hint: "Each term is sum of two previous terms" },
  { id: "m9", front: "Sum of geometric series", back: "$S_n = a\\frac{1-r^n}{1-r}$ for $r \\neq 1$", category: "Math", hint: "Multiply by r, subtract from original" },
  { id: "m10", front: "Binomial coefficient formula", back: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$", category: "Math", hint: "Ways to choose k items from n" },
  { id: "m11", front: "Distance formula in 2D", back: "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$", category: "Math", hint: "Pythagorean theorem applied to coordinates" },
  { id: "m12", front: "Pythagorean theorem", back: "$a^2 + b^2 = c^2$", category: "Math", hint: "Right triangle with hypotenuse c" },
  { id: "m13", front: "Heron's formula for triangle area", back: "$A = \\sqrt{s(s-a)(s-b)(s-c)}$ where $s = \\frac{a+b+c}{2}$", category: "Math", hint: "s is the semi-perimeter" },
  { id: "m14", front: "Vieta's formulas for quadratic", back: "$x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$", category: "Math", hint: "Relates coefficients to roots" },
  { id: "m15", front: "Euler's totient function property", back: "$a^{\\phi(n)} \\equiv 1 \\pmod{n}$ for $\\gcd(a,n) = 1$", category: "Math", hint: "φ(n) counts coprime integers less than n" },
  { id: "m16", front: "Law of Sines", back: "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$", category: "Math", hint: "Side over sine of opposite angle" },
  { id: "m17", front: "Circle area formula", back: "$A = \\pi r^2$", category: "Math", hint: "π times radius squared" },
  { id: "m18", front: "Sphere volume formula", back: "$V = \\frac{4}{3}\\pi r^3$", category: "Math", hint: "Integrate disk areas from -r to r" },
  { id: "m19", front: "Derivative of $\\sin(x)$", back: "$\\cos(x)$", category: "Math", hint: "Sine leads to cosine" },
  { id: "m20", front: "Derivative of $e^x$", back: "$e^x$", category: "Math", hint: "Only function equal to its derivative" },
  { id: "m21", front: "Integration of $\\frac{1}{x}$", back: "$\\ln|x| + C$", category: "Math", hint: "Natural log is antiderivative of 1/x" },
  { id: "m22", front: "Cauchy-Schwarz Inequality", back: "$(\\sum a_i b_i)^2 \\leq (\\sum a_i^2)(\\sum b_i^2)$", category: "Math", hint: "Dot product squared ≤ product of magnitudes" },
  { id: "m23", front: "Stars and bars formula", back: "$\\binom{n+k-1}{k-1}$ ways to put n balls in k bins", category: "Math", hint: "Arrange n stars and k-1 bars" },
  { id: "m24", front: "Sum of cubes formula", back: "$1^3 + 2^3 + ... + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$", category: "Math", hint: "Sum of cubes equals square of sum of naturals" },
  { id: "m25", front: "Change of base formula for logs", back: "$\\log_a b = \\frac{\\log_c b}{\\log_c a}$", category: "Math", hint: "Convert to any common base" },
  { id: "m26", front: "Arithmetic sequence nth term", back: "$a_n = a_1 + (n-1)d$", category: "Math", hint: "First term plus (n-1) common differences" },
  { id: "m27", front: "Sum of arithmetic sequence", back: "$S_n = \\frac{n(a_1 + a_n)}{2}$", category: "Math", hint: "Average of first and last times n" },
  { id: "m28", front: "Geometric sequence nth term", back: "$a_n = a_1 \\cdot r^{n-1}$", category: "Math", hint: "First term times ratio to (n-1) power" },
  { id: "m29", front: "Infinite geometric series sum", back: "$S = \\frac{a}{1-r}$ for $|r| < 1$", category: "Math", hint: "Only converges when |r| < 1" },
  { id: "m30", front: "Triangle inequality", back: "$|a| + |b| \\geq |a + b|$", category: "Math", hint: "Sum of two sides > third side" },
  { id: "m31", front: "Power rule for derivatives", back: "$\\frac{d}{dx}x^n = nx^{n-1}$", category: "Math", hint: "Bring power down, reduce by 1" },
  { id: "m32", front: "Chain rule", back: "$\\frac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)$", category: "Math", hint: "Derivative of outer times derivative of inner" },
  { id: "m33", front: "Area of a trapezoid", back: "$A = \\frac{1}{2}(b_1 + b_2)h$", category: "Math", hint: "Average of bases times height" },
  { id: "m34", front: "Volume of a cone", back: "$V = \\frac{1}{3}\\pi r^2 h$", category: "Math", hint: "One-third of cylinder volume" },
  { id: "m35", front: "Volume of a cylinder", back: "$V = \\pi r^2 h$", category: "Math", hint: "Circle area times height" },
  { id: "m36", front: "Fermat's Little Theorem", back: "$a^{p-1} \\equiv 1 \\pmod{p}$ for prime p", category: "Math", hint: "Works when a and p are coprime" },
  { id: "m37", front: "Modular arithmetic: $(a \\cdot b) \\mod n$", back: "$((a \\mod n) \\cdot (b \\mod n)) \\mod n$", category: "Math", hint: "Reduce before multiplying" },
  { id: "m38", front: "Catalan number formula", back: "$C_n = \\frac{1}{n+1}\\binom{2n}{n}$", category: "Math", hint: "Counts valid parentheses, paths, trees" },
  { id: "m39", front: "Inclusion-Exclusion for 2 sets", back: "$|A \\cup B| = |A| + |B| - |A \\cap B|$", category: "Math", hint: "Add sets, subtract intersection" },
  { id: "m40", front: "Derangement formula", back: "$D_n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$", category: "Math", hint: "Permutations with no fixed points" },
  
  // Physics - 40 cards with hints
  { id: "p1", front: "Newton's Second Law", back: "$\\vec{F} = m\\vec{a}$", category: "Physics", hint: "Force equals mass times acceleration" },
  { id: "p2", front: "Kinetic Energy formula", back: "$KE = \\frac{1}{2}mv^2$", category: "Physics", hint: "Energy of motion" },
  { id: "p3", front: "Coulomb's Law", back: "$F = k\\frac{q_1 q_2}{r^2}$", category: "Physics", hint: "Electric force between charges (k ≈ 9×10⁹)" },
  { id: "p4", front: "Period of simple pendulum", back: "$T = 2\\pi\\sqrt{\\frac{L}{g}}$", category: "Physics", hint: "Depends on length and gravity, not mass" },
  { id: "p5", front: "Ohm's Law", back: "$V = IR$", category: "Physics", hint: "Voltage equals current times resistance" },
  { id: "p6", front: "Speed of light", back: "$c \\approx 3 \\times 10^8$ m/s", category: "Physics", hint: "Maximum speed in universe" },
  { id: "p7", front: "Gravitational acceleration on Earth", back: "$g \\approx 9.8$ m/s² or $\\approx 10$ m/s²", category: "Physics", hint: "Free fall acceleration" },
  { id: "p8", front: "Photon energy", back: "$E = hf = \\frac{hc}{\\lambda}$", category: "Physics", hint: "h is Planck's constant (6.63×10⁻³⁴ J·s)" },
  { id: "p9", front: "Universal gravitation", back: "$F = G\\frac{m_1 m_2}{r^2}$", category: "Physics", hint: "G ≈ 6.67×10⁻¹¹ N·m²/kg²" },
  { id: "p10", front: "Work formula", back: "$W = Fd\\cos\\theta$", category: "Physics", hint: "Force times displacement times cosine of angle" },
  { id: "p11", front: "Power formula", back: "$P = \\frac{W}{t} = Fv$", category: "Physics", hint: "Work per unit time" },
  { id: "p12", front: "Momentum formula", back: "$\\vec{p} = m\\vec{v}$", category: "Physics", hint: "Mass times velocity" },
  { id: "p13", front: "Impulse-momentum theorem", back: "$\\vec{J} = \\Delta\\vec{p} = \\vec{F}\\Delta t$", category: "Physics", hint: "Change in momentum equals force times time" },
  { id: "p14", front: "Wave speed equation", back: "$v = f\\lambda$", category: "Physics", hint: "Frequency times wavelength" },
  { id: "p15", front: "Ideal gas law", back: "$PV = nRT$", category: "Physics", hint: "R = 8.314 J/(mol·K)" },
  { id: "p16", front: "Snell's Law", back: "$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$", category: "Physics", hint: "Relates angles to refractive indices" },
  { id: "p17", front: "Centripetal force", back: "$F_c = \\frac{mv^2}{r}$", category: "Physics", hint: "Force toward center of circular motion" },
  { id: "p18", front: "Electric field from point charge", back: "$E = k\\frac{q}{r^2}$", category: "Physics", hint: "Force per unit charge" },
  { id: "p19", front: "Capacitance definition", back: "$C = \\frac{Q}{V}$", category: "Physics", hint: "Charge stored per volt" },
  { id: "p20", front: "Resistors in series", back: "$R_{eq} = R_1 + R_2 + R_3 + ...$", category: "Physics", hint: "Add resistances directly" },
  { id: "p21", front: "Resistors in parallel", back: "$\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + ...$", category: "Physics", hint: "Add reciprocals" },
  { id: "p22", front: "de Broglie wavelength", back: "$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$", category: "Physics", hint: "Wave-particle duality" },
  { id: "p23", front: "Einstein's mass-energy equivalence", back: "$E = mc^2$", category: "Physics", hint: "Mass can be converted to energy" },
  { id: "p24", front: "First law of thermodynamics", back: "$\\Delta U = Q - W$", category: "Physics", hint: "Energy conservation for heat and work" },
  { id: "p25", front: "Lens equation", back: "$\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$", category: "Physics", hint: "Object and image distances" },
  { id: "p26", front: "Kinematics: displacement with constant acceleration", back: "$x = v_0 t + \\frac{1}{2}at^2$", category: "Physics", hint: "Position as function of time" },
  { id: "p27", front: "Kinematics: velocity equation", back: "$v = v_0 + at$", category: "Physics", hint: "Final velocity from initial plus acceleration×time" },
  { id: "p28", front: "Kinematics: velocity-displacement relation", back: "$v^2 = v_0^2 + 2a\\Delta x$", category: "Physics", hint: "No time variable needed" },
  { id: "p29", front: "Potential energy (gravitational)", back: "$PE = mgh$", category: "Physics", hint: "Energy due to height in gravity field" },
  { id: "p30", front: "Spring potential energy", back: "$PE = \\frac{1}{2}kx^2$", category: "Physics", hint: "k is spring constant, x is displacement" },
  { id: "p31", front: "Hooke's Law", back: "$F = -kx$", category: "Physics", hint: "Spring force proportional to displacement" },
  { id: "p32", front: "Period of spring oscillation", back: "$T = 2\\pi\\sqrt{\\frac{m}{k}}$", category: "Physics", hint: "Depends on mass and spring constant" },
  { id: "p33", front: "Angular velocity", back: "$\\omega = \\frac{2\\pi}{T} = 2\\pi f$", category: "Physics", hint: "Radians per second" },
  { id: "p34", front: "Magnetic force on moving charge", back: "$\\vec{F} = q\\vec{v} \\times \\vec{B}$", category: "Physics", hint: "Perpendicular to velocity and field" },
  { id: "p35", front: "Induced EMF (Faraday's Law)", back: "$\\varepsilon = -\\frac{d\\Phi_B}{dt}$", category: "Physics", hint: "Rate of change of magnetic flux" },
  { id: "p36", front: "Electric potential from point charge", back: "$V = k\\frac{q}{r}$", category: "Physics", hint: "Energy per unit charge at distance r" },
  { id: "p37", front: "Doppler effect for sound", back: "$f' = f\\frac{v \\pm v_o}{v \\mp v_s}$", category: "Physics", hint: "Frequency shift due to relative motion" },
  { id: "p38", front: "Rotational kinetic energy", back: "$KE_{rot} = \\frac{1}{2}I\\omega^2$", category: "Physics", hint: "I is moment of inertia" },
  { id: "p39", front: "Angular momentum", back: "$L = I\\omega = mvr$", category: "Physics", hint: "Rotational analog of linear momentum" },
  { id: "p40", front: "Torque formula", back: "$\\tau = rF\\sin\\theta = I\\alpha$", category: "Physics", hint: "Rotational force at distance r" },
  
  // Chemistry - 40 cards with hints
  { id: "c1", front: "Ideal Gas Law", back: "$PV = nRT$, where $R = 8.314$ J/(mol·K)", category: "Chemistry", hint: "Pressure × Volume = moles × R × Temperature" },
  { id: "c2", front: "pH definition", back: "$pH = -\\log[H^+]$", category: "Chemistry", hint: "Negative log of hydrogen ion concentration" },
  { id: "c3", front: "Avogadro's number", back: "$6.022 \\times 10^{23}$ mol⁻¹", category: "Chemistry", hint: "Number of particles in one mole" },
  { id: "c4", front: "Molar mass of water", back: "18.015 g/mol", category: "Chemistry", hint: "H₂O: 2(1.008) + 16 ≈ 18" },
  { id: "c5", front: "Gibbs Free Energy", back: "$\\Delta G = \\Delta H - T\\Delta S$", category: "Chemistry", hint: "Enthalpy minus temperature×entropy" },
  { id: "c6", front: "What makes a reaction spontaneous?", back: "$\\Delta G < 0$", category: "Chemistry", hint: "Negative Gibbs free energy" },
  { id: "c7", front: "Henderson-Hasselbalch equation", back: "$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$", category: "Chemistry", hint: "Buffer pH from conjugate base/acid ratio" },
  { id: "c8", front: "First-order half-life", back: "$t_{1/2} = \\frac{0.693}{k}$", category: "Chemistry", hint: "Independent of concentration" },
  { id: "c9", front: "Molarity formula", back: "$M = \\frac{\\text{moles of solute}}{\\text{liters of solution}}$", category: "Chemistry", hint: "Moles per liter" },
  { id: "c10", front: "Dilution equation", back: "$M_1V_1 = M_2V_2$", category: "Chemistry", hint: "Moles before = moles after dilution" },
  { id: "c11", front: "Hess's Law states", back: "Enthalpy change is independent of path", category: "Chemistry", hint: "Can sum reaction steps" },
  { id: "c12", front: "Rate law general form", back: "$\\text{rate} = k[A]^m[B]^n$", category: "Chemistry", hint: "k is rate constant, m,n are orders" },
  { id: "c13", front: "Nernst equation (simplified)", back: "$E = E° - \\frac{0.0592}{n}\\log Q$ at 25°C", category: "Chemistry", hint: "Non-standard cell potential" },
  { id: "c14", front: "Oxidation number of O in most compounds", back: "-2 (except in peroxides: -1)", category: "Chemistry", hint: "Oxygen usually gains 2 electrons" },
  { id: "c15", front: "Electron configuration of Fe", back: "[Ar] 3d⁶ 4s²", category: "Chemistry", hint: "Iron has 26 electrons" },
  { id: "c16", front: "pH + pOH equals", back: "14 (at 25°C)", category: "Chemistry", hint: "From Kw = 10⁻¹⁴" },
  { id: "c17", front: "Standard temperature and pressure (STP)", back: "273.15 K (0°C) and 1 atm", category: "Chemistry", hint: "Reference conditions for gases" },
  { id: "c18", front: "Molar volume at STP", back: "22.4 L/mol", category: "Chemistry", hint: "Volume of 1 mole of ideal gas at STP" },
  { id: "c19", front: "Arrhenius equation", back: "$k = Ae^{-E_a/RT}$", category: "Chemistry", hint: "Rate constant depends on temperature" },
  { id: "c20", front: "Le Chatelier's Principle", back: "System shifts to counteract applied stress", category: "Chemistry", hint: "Equilibrium responds to disturbances" },
  { id: "c21", front: "Faraday's constant", back: "$96,485$ C/mol", category: "Chemistry", hint: "Charge of one mole of electrons" },
  { id: "c22", front: "Cell potential equation", back: "$E°_{cell} = E°_{cathode} - E°_{anode}$", category: "Chemistry", hint: "Reduction potential minus oxidation" },
  { id: "c23", front: "Boiling point elevation", back: "$\\Delta T_b = K_b m$", category: "Chemistry", hint: "m is molality of solute" },
  { id: "c24", front: "Freezing point depression", back: "$\\Delta T_f = K_f m$", category: "Chemistry", hint: "More solute = lower freezing point" },
  { id: "c25", front: "Rydberg equation", back: "$\\frac{1}{\\lambda} = R_H(\\frac{1}{n_1^2} - \\frac{1}{n_2^2})$", category: "Chemistry", hint: "Predicts hydrogen spectral lines" },
  { id: "c26", front: "Equilibrium constant expression for aA + bB ⇌ cC + dD", back: "$K = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$", category: "Chemistry", hint: "Products over reactants" },
  { id: "c27", front: "Relationship between Kp and Kc", back: "$K_p = K_c(RT)^{\\Delta n}$", category: "Chemistry", hint: "Δn = moles gas products - moles gas reactants" },
  { id: "c28", front: "Osmotic pressure", back: "$\\Pi = MRT$", category: "Chemistry", hint: "M is molarity, similar to ideal gas" },
  { id: "c29", front: "Second-order half-life", back: "$t_{1/2} = \\frac{1}{k[A]_0}$", category: "Chemistry", hint: "Depends on initial concentration" },
  { id: "c30", front: "Zero-order integrated rate law", back: "$[A] = [A]_0 - kt$", category: "Chemistry", hint: "Concentration decreases linearly" },
  { id: "c31", front: "First-order integrated rate law", back: "$\\ln[A] = \\ln[A]_0 - kt$", category: "Chemistry", hint: "ln of concentration is linear" },
  { id: "c32", front: "Second-order integrated rate law", back: "$\\frac{1}{[A]} = \\frac{1}{[A]_0} + kt$", category: "Chemistry", hint: "1/[A] is linear with time" },
  { id: "c33", front: "Bond energy and enthalpy", back: "$\\Delta H = \\Sigma E_{bonds broken} - \\Sigma E_{bonds formed}$", category: "Chemistry", hint: "Breaking bonds absorbs energy" },
  { id: "c34", front: "Planck's constant", back: "$h = 6.626 \\times 10^{-34}$ J·s", category: "Chemistry", hint: "Relates energy to frequency" },
  { id: "c35", front: "de Broglie wavelength in chemistry", back: "$\\lambda = \\frac{h}{mv}$", category: "Chemistry", hint: "Wave nature of electrons" },
  { id: "c36", front: "Heisenberg uncertainty principle", back: "$\\Delta x \\cdot \\Delta p \\geq \\frac{h}{4\\pi}$", category: "Chemistry", hint: "Can't know position and momentum exactly" },
  { id: "c37", front: "Percent composition formula", back: "$\\% = \\frac{\\text{mass of element}}{\\text{molar mass}} \\times 100$", category: "Chemistry", hint: "Part over whole times 100" },
  { id: "c38", front: "Percent yield", back: "$\\% yield = \\frac{\\text{actual}}{\\text{theoretical}} \\times 100$", category: "Chemistry", hint: "What you got vs what you should get" },
  { id: "c39", front: "Graham's Law of Effusion", back: "$\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}$", category: "Chemistry", hint: "Lighter gases effuse faster" },
  { id: "c40", front: "Standard enthalpy of formation of elements", back: "$\\Delta H°_f = 0$ for elements in standard state", category: "Chemistry", hint: "Reference point for enthalpy calculations" },
  
  // Biology - 40 cards with hints
  { id: "b1", front: "Hardy-Weinberg Equation (genotypes)", back: "$p^2 + 2pq + q^2 = 1$", category: "Biology", hint: "p² = AA, 2pq = Aa, q² = aa" },
  { id: "b2", front: "Function of mitochondria", back: "Cellular respiration / ATP production", category: "Biology", hint: "Powerhouse of the cell" },
  { id: "b3", front: "Central Dogma of Biology", back: "DNA → RNA → Protein", category: "Biology", hint: "Information flow in cells" },
  { id: "b4", front: "What enzyme unwinds DNA?", back: "Helicase", category: "Biology", hint: "Name comes from helix" },
  { id: "b5", front: "What is the powerhouse of the cell?", back: "Mitochondria", category: "Biology", hint: "Site of ATP production" },
  { id: "b6", front: "Krebs cycle location", back: "Mitochondrial matrix", category: "Biology", hint: "Inner compartment of mitochondria" },
  { id: "b7", front: "Photosynthesis equation", back: "$6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2$", category: "Biology", hint: "CO₂ + water → glucose + oxygen" },
  { id: "b8", front: "Meiosis produces how many cells?", back: "4 haploid cells", category: "Biology", hint: "Half the chromosomes, for gametes" },
  { id: "b9", front: "Mitosis produces how many cells?", back: "2 diploid cells", category: "Biology", hint: "Identical copies" },
  { id: "b10", front: "What are the four DNA bases?", back: "Adenine, Thymine, Guanine, Cytosine", category: "Biology", hint: "A, T, G, C" },
  { id: "b11", front: "Base pairing rules in DNA", back: "A-T (2 H-bonds), G-C (3 H-bonds)", category: "Biology", hint: "Purines pair with pyrimidines" },
  { id: "b12", front: "What does RNA polymerase do?", back: "Transcribes DNA to RNA", category: "Biology", hint: "Makes mRNA from DNA template" },
  { id: "b13", front: "Where does translation occur?", back: "Ribosomes (in cytoplasm)", category: "Biology", hint: "mRNA → protein" },
  { id: "b14", front: "Michaelis-Menten equation", back: "$v = \\frac{V_{max}[S]}{K_m + [S]}$", category: "Biology", hint: "Enzyme kinetics curve" },
  { id: "b15", front: "What is Km?", back: "Substrate concentration at half Vmax", category: "Biology", hint: "Lower Km = higher affinity" },
  { id: "b16", front: "Logistic growth equation", back: "$\\frac{dN}{dt} = rN(1 - \\frac{N}{K})$", category: "Biology", hint: "S-shaped growth curve" },
  { id: "b17", front: "What is carrying capacity (K)?", back: "Maximum population an environment can sustain", category: "Biology", hint: "Limited by resources" },
  { id: "b18", front: "Chi-square test formula", back: "$\\chi^2 = \\sum\\frac{(O-E)^2}{E}$", category: "Biology", hint: "Observed vs expected" },
  { id: "b19", front: "Simpson's Diversity Index", back: "$D = 1 - \\sum(p_i)^2$", category: "Biology", hint: "Higher D = more diverse" },
  { id: "b20", front: "Net Primary Productivity formula", back: "$NPP = GPP - R_a$", category: "Biology", hint: "Gross minus respiration" },
  { id: "b21", front: "Water potential equation", back: "$\\Psi = \\Psi_s + \\Psi_p$", category: "Biology", hint: "Solute + pressure potential" },
  { id: "b22", front: "What causes genetic drift?", back: "Random changes in allele frequency (sampling error)", category: "Biology", hint: "Stronger in small populations" },
  { id: "b23", front: "Endosymbiotic theory explains", back: "Origin of mitochondria and chloroplasts", category: "Biology", hint: "Were once free-living bacteria" },
  { id: "b24", front: "ATP production per glucose (max)", back: "36-38 ATP molecules", category: "Biology", hint: "From complete aerobic respiration" },
  { id: "b25", front: "Trophic level efficiency", back: "~10% energy transfer between levels", category: "Biology", hint: "Most energy lost as heat" },
  { id: "b26", front: "Hardy-Weinberg allele frequency", back: "$p + q = 1$", category: "Biology", hint: "Two alleles must sum to 1" },
  { id: "b27", front: "Conditions for Hardy-Weinberg equilibrium", back: "No mutation, migration, selection, drift; random mating", category: "Biology", hint: "5 conditions that must be met" },
  { id: "b28", front: "What is the start codon?", back: "AUG (codes for methionine)", category: "Biology", hint: "Begins every protein" },
  { id: "b29", front: "What are the stop codons?", back: "UAA, UAG, UGA", category: "Biology", hint: "U-A-any or U-G-A" },
  { id: "b30", front: "Function of tRNA", back: "Brings amino acids to ribosome during translation", category: "Biology", hint: "Transfer RNA" },
  { id: "b31", front: "Cellular respiration equation", back: "$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + ATP$", category: "Biology", hint: "Reverse of photosynthesis" },
  { id: "b32", front: "Where does glycolysis occur?", back: "Cytoplasm", category: "Biology", hint: "First step, doesn't need oxygen" },
  { id: "b33", front: "Products of glycolysis", back: "2 pyruvate, 2 ATP, 2 NADH", category: "Biology", hint: "Per glucose molecule" },
  { id: "b34", front: "What is chemiosmosis?", back: "ATP synthesis using H+ gradient across membrane", category: "Biology", hint: "Proton motive force drives ATP synthase" },
  { id: "b35", front: "Function of DNA ligase", back: "Joins Okazaki fragments on lagging strand", category: "Biology", hint: "Glues DNA pieces together" },
  { id: "b36", front: "What does primase do?", back: "Synthesizes RNA primers for DNA replication", category: "Biology", hint: "DNA polymerase needs a starting point" },
  { id: "b37", front: "Ecological succession", back: "Gradual change in species composition over time", category: "Biology", hint: "Primary: bare rock; Secondary: after disturbance" },
  { id: "b38", front: "r-selected species characteristics", back: "Many offspring, little parental care, short lifespan", category: "Biology", hint: "Quantity over quality" },
  { id: "b39", front: "K-selected species characteristics", back: "Few offspring, much parental care, long lifespan", category: "Biology", hint: "Quality over quantity" },
  { id: "b40", front: "Competitive exclusion principle", back: "Two species cannot occupy same niche indefinitely", category: "Biology", hint: "One will outcompete the other" },
  
  // SAT Math - 25 cards with hints
  { id: "sat1", front: "Slope formula", back: "$m = \\frac{y_2 - y_1}{x_2 - x_1}$", category: "SAT", hint: "Rise over run" },
  { id: "sat2", front: "Slope-intercept form", back: "$y = mx + b$", category: "SAT", hint: "m = slope, b = y-intercept" },
  { id: "sat3", front: "Point-slope form", back: "$y - y_1 = m(x - x_1)$", category: "SAT", hint: "Use when you have a point and slope" },
  { id: "sat4", front: "Percent change formula", back: "$\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$", category: "SAT", hint: "Change divided by original" },
  { id: "sat5", front: "Average rate formula", back: "$\\text{Rate} = \\frac{\\text{Distance}}{\\text{Time}}$", category: "SAT", hint: "D = RT" },
  { id: "sat6", front: "Vertex form of quadratic", back: "$y = a(x - h)^2 + k$, vertex at $(h, k)$", category: "SAT", hint: "h is inside with opposite sign" },
  { id: "sat7", front: "Standard deviation measures", back: "How spread out data is from the mean", category: "SAT", hint: "Larger = more spread" },
  { id: "sat8", front: "Circle equation (standard)", back: "$(x - h)^2 + (y - k)^2 = r^2$", category: "SAT", hint: "Center (h,k), radius r" },
  { id: "sat9", front: "Arc length formula", back: "$s = \\frac{\\theta}{360} \\times 2\\pi r$ (degrees)", category: "SAT", hint: "Fraction of circumference" },
  { id: "sat10", front: "Sector area formula", back: "$A = \\frac{\\theta}{360} \\times \\pi r^2$ (degrees)", category: "SAT", hint: "Fraction of circle area" },
  { id: "sat11", front: "Special right triangle 45-45-90", back: "$1 : 1 : \\sqrt{2}$", category: "SAT", hint: "Isosceles right triangle" },
  { id: "sat12", front: "Special right triangle 30-60-90", back: "$1 : \\sqrt{3} : 2$", category: "SAT", hint: "Half of equilateral triangle" },
  { id: "sat13", front: "Exterior angle of polygon", back: "$\\frac{360°}{n}$ for regular n-gon", category: "SAT", hint: "Always sum to 360°" },
  { id: "sat14", front: "Midpoint formula", back: "$\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$", category: "SAT", hint: "Average of coordinates" },
  { id: "sat15", front: "Similar triangles property", back: "Corresponding sides are proportional", category: "SAT", hint: "Set up ratios" },
  { id: "sat16", front: "Compound interest formula", back: "$A = P(1 + \\frac{r}{n})^{nt}$", category: "SAT", hint: "P = principal, r = rate, n = times per year" },
  { id: "sat17", front: "Exponential growth/decay", back: "$y = a(1 \\pm r)^t$", category: "SAT", hint: "+ for growth, - for decay" },
  { id: "sat18", front: "Mean (average) formula", back: "$\\bar{x} = \\frac{\\sum x_i}{n}$", category: "SAT", hint: "Sum divided by count" },
  { id: "sat19", front: "Probability formula", back: "$P(A) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$", category: "SAT", hint: "Part over whole" },
  { id: "sat20", front: "Complementary angle sum", back: "90°", category: "SAT", hint: "Two angles that make a right angle" },
  { id: "sat21", front: "Supplementary angle sum", back: "180°", category: "SAT", hint: "Two angles that make a straight line" },
  { id: "sat22", front: "Area of equilateral triangle", back: "$A = \\frac{s^2\\sqrt{3}}{4}$", category: "SAT", hint: "Use 30-60-90 triangle to derive" },
  { id: "sat23", front: "Volume of rectangular prism", back: "$V = lwh$", category: "SAT", hint: "Length × width × height" },
  { id: "sat24", front: "Surface area of rectangular prism", back: "$SA = 2(lw + lh + wh)$", category: "SAT", hint: "Sum of 6 faces" },
  { id: "sat25", front: "Direct variation", back: "$y = kx$ (constant ratio)", category: "SAT", hint: "y/x is always constant k" },
  
  // AP Calculus - 30 cards with hints
  { id: "ap1", front: "Definition of derivative", back: "$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$", category: "AP", hint: "Limit of difference quotient" },
  { id: "ap2", front: "Product rule", back: "$\\frac{d}{dx}[uv] = u'v + uv'$", category: "AP", hint: "First times deriv of second plus second times deriv of first" },
  { id: "ap3", front: "Quotient rule", back: "$\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - uv'}{v^2}$", category: "AP", hint: "Lo d-hi minus hi d-lo over lo-lo" },
  { id: "ap4", front: "Fundamental Theorem of Calculus", back: "$\\int_a^b f(x)dx = F(b) - F(a)$", category: "AP", hint: "Definite integral equals antiderivative evaluated" },
  { id: "ap5", front: "Mean Value Theorem", back: "$f'(c) = \\frac{f(b) - f(a)}{b - a}$ for some $c \\in (a,b)$", category: "AP", hint: "Slope of tangent = slope of secant somewhere" },
  { id: "ap6", front: "Derivative of $\\ln(x)$", back: "$\\frac{1}{x}$", category: "AP", hint: "Natural log derivative" },
  { id: "ap7", front: "Derivative of $\\tan(x)$", back: "$\\sec^2(x)$", category: "AP", hint: "Secant squared" },
  { id: "ap8", front: "Integration by substitution", back: "$\\int f(g(x))g'(x)dx = \\int f(u)du$", category: "AP", hint: "u-substitution: let u = g(x)" },
  { id: "ap9", front: "Volume by disks", back: "$V = \\pi \\int_a^b [f(x)]^2 dx$", category: "AP", hint: "Stack circular disks" },
  { id: "ap10", front: "Volume by shells", back: "$V = 2\\pi \\int_a^b x \\cdot f(x) dx$", category: "AP", hint: "Cylindrical shells" },
  { id: "ap11", front: "Taylor series of $e^x$", back: "$\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$", category: "AP", hint: "1 + x + x²/2! + x³/3! + ..." },
  { id: "ap12", front: "L'Hôpital's Rule", back: "If $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, then $\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$", category: "AP", hint: "Take derivative of top and bottom" },
  { id: "ap13", front: "Integral of $e^x$", back: "$e^x + C$", category: "AP", hint: "Same as its derivative" },
  { id: "ap14", front: "Derivative of $\\arcsin(x)$", back: "$\\frac{1}{\\sqrt{1-x^2}}$", category: "AP", hint: "Inverse sine derivative" },
  { id: "ap15", front: "Convergence of geometric series", back: "$\\sum ar^n$ converges if $|r| < 1$, sum $= \\frac{a}{1-r}$", category: "AP", hint: "Common ratio must be less than 1 in absolute value" },
  { id: "ap16", front: "Integration by parts", back: "$\\int u\\,dv = uv - \\int v\\,du$", category: "AP", hint: "LIATE: Log, Inverse trig, Algebraic, Trig, Exponential" },
  { id: "ap17", front: "Derivative of $\\cos(x)$", back: "$-\\sin(x)$", category: "AP", hint: "Negative sine" },
  { id: "ap18", front: "Integral of $\\sin(x)$", back: "$-\\cos(x) + C$", category: "AP", hint: "Negative cosine" },
  { id: "ap19", front: "Integral of $\\cos(x)$", back: "$\\sin(x) + C$", category: "AP", hint: "Just sine" },
  { id: "ap20", front: "Derivative of $\\sec(x)$", back: "$\\sec(x)\\tan(x)$", category: "AP", hint: "Secant times tangent" },
  { id: "ap21", front: "Second derivative test", back: "$f''(c) > 0$ → local min; $f''(c) < 0$ → local max", category: "AP", hint: "Concave up = min, concave down = max" },
  { id: "ap22", front: "Area between curves", back: "$\\int_a^b [f(x) - g(x)]dx$", category: "AP", hint: "Top minus bottom" },
  { id: "ap23", front: "Average value of function", back: "$\\frac{1}{b-a}\\int_a^b f(x)dx$", category: "AP", hint: "Total area divided by width" },
  { id: "ap24", front: "Taylor series of $\\sin(x)$", back: "$\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$", category: "AP", hint: "x - x³/3! + x⁵/5! - ..." },
  { id: "ap25", front: "Taylor series of $\\cos(x)$", back: "$\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$", category: "AP", hint: "1 - x²/2! + x⁴/4! - ..." },
  { id: "ap26", front: "Derivative of $a^x$", back: "$a^x \\ln(a)$", category: "AP", hint: "Exponential times natural log of base" },
  { id: "ap27", front: "Arc length formula", back: "$L = \\int_a^b \\sqrt{1 + [f'(x)]^2}dx$", category: "AP", hint: "Pythagorean theorem in differential form" },
  { id: "ap28", front: "Limit definition of e", back: "$e = \\lim_{n \\to \\infty}(1 + \\frac{1}{n})^n$", category: "AP", hint: "Compound interest with infinite compounding" },
  { id: "ap29", front: "Rolle's Theorem", back: "If $f(a) = f(b)$, then $f'(c) = 0$ for some $c \\in (a,b)$", category: "AP", hint: "Special case of MVT" },
  { id: "ap30", front: "FTC Part 1", back: "$\\frac{d}{dx}\\int_a^x f(t)dt = f(x)$", category: "AP", hint: "Derivative of integral is original function" },
];

export const apNotes: APNote[] = [
  // AP Calculus AB/BC
  {
    id: "calc-1",
    unit: "Unit 1: Limits and Continuity",
    title: "Limits and Continuity",
    subject: "AP Calculus",
    content: "Limits are the foundation of all calculus. A limit describes what value a function approaches as the input gets arbitrarily close to some value — not necessarily what the function equals there. Continuity formalizes when a function has no breaks, holes, or jumps.",
    keyPoints: [
      "Limit notation: $\\lim_{x \\to a} f(x) = L$ means $f(x)$ approaches $L$ as $x \\to a$",
      "Evaluate limits by: direct substitution → factor/cancel → rationalize → L'Hôpital's Rule",
      "Continuity at $x=a$ requires: (1) $f(a)$ exists, (2) $\\lim_{x\\to a}f(x)$ exists, (3) they are equal",
      "Discontinuity types: removable (hole — limit exists, value differs), jump (one-sided limits differ), infinite (vertical asymptote)",
      "Squeeze Theorem: if $g(x)\\leq f(x)\\leq h(x)$ and $\\lim g = \\lim h = L$, then $\\lim f = L$",
      "IVT: if $f$ continuous on $[a,b]$ and $k$ is between $f(a)$ and $f(b)$, then $\\exists\\, c\\in(a,b)$ with $f(c)=k$"
    ],
    deepDive: [
      {
        title: "Evaluating Tricky Limits",
        content: "For $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$ (memorize this). For $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ forms, apply L'Hôpital: $\\lim\\frac{f}{g} = \\lim\\frac{f'}{g'}$. To remove radicals, multiply by the conjugate: $\\frac{\\sqrt{x+1}-1}{x} \\cdot \\frac{\\sqrt{x+1}+1}{\\sqrt{x+1}+1} = \\frac{x}{x(\\sqrt{x+1}+1)}\\to\\frac{1}{2}$."
      },
      {
        title: "Limits at Infinity & Horizontal Asymptotes",
        content: "For rational functions $\\frac{p(x)}{q(x)}$: compare degrees. If deg(p) < deg(q): limit $= 0$. If deg(p) = deg(q): limit $=$ ratio of leading coefficients. If deg(p) > deg(q): limit $= \\pm\\infty$. Example: $\\lim_{x\\to\\infty}\\frac{3x^2+1}{x^2-5} = 3$."
      },
      {
        title: "The Formal ε-δ Definition",
        content: "$\\lim_{x\\to a}f(x)=L$ means: for every $\\varepsilon>0$, there exists $\\delta>0$ such that $0<|x-a|<\\delta \\Rightarrow |f(x)-L|<\\varepsilon$. On the AP exam you rarely need to prove this, but understanding it explains WHY limits work."
      }
    ],
    examTips: [
      "Always try direct substitution first — it works most of the time.",
      "For $\\sin/\\cos$ limits at 0, remember $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$ and $\\lim_{x\\to 0}\\frac{1-\\cos x}{x}=0$.",
      "IVT only guarantees existence, not uniqueness — a common FRQ trick."
    ]
  },
  {
    id: "calc-2",
    unit: "Unit 2: Differentiation - Definition and Fundamental Properties",
    title: "Definition of Derivative",
    subject: "AP Calculus",
    content: "Learn the definition of the derivative as a limit, basic differentiation rules, and how to find derivatives of polynomial, rational, and trigonometric functions.",
    keyPoints: [
      "Derivative definition: f'(x) = lim(h→0) [f(x+h) - f(x)]/h",
      "Power Rule: d/dx[xⁿ] = nxⁿ⁻¹",
      "Sum/Difference Rule: d/dx[f ± g] = f' ± g'",
      "Constant Multiple Rule: d/dx[cf] = cf'",
      "Derivatives of trig: d/dx[sin x] = cos x, d/dx[cos x] = -sin x"
    ]
  },
  {
    id: "calc-3",
    unit: "Unit 3: Differentiation - Composite, Implicit, and Inverse Functions",
    title: "Advanced Differentiation",
    subject: "AP Calculus",
    content: "Master the chain rule for composite functions, implicit differentiation for equations not solved for y, and derivatives of inverse functions.",
    keyPoints: [
      "Chain Rule: d/dx[f(g(x))] = f'(g(x)) · g'(x)",
      "Implicit differentiation: differentiate both sides, solve for dy/dx",
      "Inverse function derivative: (f⁻¹)'(a) = 1/f'(f⁻¹(a))",
      "Derivatives of inverse trig: d/dx[arcsin x] = 1/√(1-x²)",
      "Logarithmic differentiation useful for products/quotients"
    ]
  },
  {
    id: "calc-4",
    unit: "Unit 4: Contextual Applications of Differentiation",
    title: "Applications of Derivatives",
    subject: "AP Calculus",
    content: "Apply derivatives to real-world problems including rates of change, motion, related rates, and linear approximation.",
    keyPoints: [
      "Related rates: differentiate equation with respect to time, solve for unknown rate",
      "Position, velocity, acceleration: s(t), v(t) = s'(t), a(t) = v'(t) = s''(t)",
      "Linear approximation: L(x) = f(a) + f'(a)(x-a)",
      "Differentials: dy = f'(x)dx for error analysis",
      "Speed = |velocity|, increasing when v and a have same sign"
    ]
  },
  {
    id: "calc-5",
    unit: "Unit 5: Analytical Applications of Differentiation",
    title: "Curve Analysis",
    subject: "AP Calculus",
    content: "Use derivatives to analyze functions including finding extrema, intervals of increase/decrease, concavity, and sketching curves.",
    keyPoints: [
      "Critical points: where f'(x) = 0 or undefined",
      "First Derivative Test: f' changes + to - → local max; - to + → local min",
      "Second Derivative Test: f''(c) > 0 → local min; f''(c) < 0 → local max",
      "Concavity: f'' > 0 → concave up; f'' < 0 → concave down",
      "Mean Value Theorem: f'(c) = [f(b)-f(a)]/(b-a) for some c in (a,b)"
    ]
  },
  {
    id: "calc-6",
    unit: "Unit 6: Integration and Accumulation of Change",
    title: "Introduction to Integration",
    subject: "AP Calculus",
    content: "Learn about Riemann sums, definite integrals, the Fundamental Theorem of Calculus, and basic integration techniques.",
    keyPoints: [
      "Riemann sums: Left, Right, Midpoint, Trapezoidal approximations",
      "Definite integral: ∫[a to b] f(x)dx = area under curve",
      "FTC Part 1: d/dx ∫[a to x] f(t)dt = f(x)",
      "FTC Part 2: ∫[a to b] f(x)dx = F(b) - F(a)",
      "Basic antiderivatives: ∫xⁿdx = xⁿ⁺¹/(n+1) + C for n ≠ -1"
    ]
  },
  {
    id: "calc-7",
    unit: "Unit 7: Differential Equations",
    title: "Differential Equations",
    subject: "AP Calculus",
    content: "Solve separable differential equations, understand slope fields, and model exponential growth/decay.",
    keyPoints: [
      "Separable DEs: separate variables, integrate both sides",
      "Slope fields: visual representation of dy/dx at each point",
      "Exponential growth/decay: dy/dt = ky has solution y = Ce^(kt)",
      "Logistic growth: dy/dt = ky(1 - y/L), carrying capacity L",
      "Initial value problems: use initial condition to find C"
    ]
  },
  {
    id: "calc-8",
    unit: "Unit 8: Applications of Integration",
    title: "Integration Applications",
    subject: "AP Calculus",
    content: "Use integration to find areas, volumes, and average values of functions.",
    keyPoints: [
      "Area between curves: ∫[a to b] [f(x) - g(x)]dx (top - bottom)",
      "Disk method: V = π∫[a to b] [f(x)]²dx (rotate around x-axis)",
      "Washer method: V = π∫[a to b] [R² - r²]dx",
      "Shell method: V = 2π∫[a to b] x·f(x)dx",
      "Average value: (1/(b-a))∫[a to b] f(x)dx"
    ]
  },

  // AP Physics 1
  {
    id: "phys-1",
    unit: "Unit 1: Kinematics",
    title: "Motion in One and Two Dimensions",
    subject: "AP Physics",
    content: "Study motion including displacement, velocity, acceleration, and projectile motion.",
    keyPoints: [
      "Kinematic equations: v = v₀ + at, x = x₀ + v₀t + ½at², v² = v₀² + 2aΔx",
      "Free fall: a = g ≈ 9.8 m/s² or 10 m/s² downward",
      "Projectile motion: horizontal (constant v) and vertical (free fall) independent",
      "Relative velocity: v_AC = v_AB + v_BC",
      "Graphs: slope of x-t = velocity, slope of v-t = acceleration, area under v-t = displacement"
    ]
  },
  {
    id: "phys-2",
    unit: "Unit 2: Dynamics",
    title: "Forces and Newton's Laws",
    subject: "AP Physics",
    content: "Understand forces, Newton's laws of motion, and their applications to various situations.",
    keyPoints: [
      "Newton's 1st: Objects at rest stay at rest, objects in motion stay in motion (inertia)",
      "Newton's 2nd: F_net = ma",
      "Newton's 3rd: For every action, there's an equal and opposite reaction",
      "Common forces: gravity (mg), normal, friction (μN), tension, spring (kx)",
      "Free body diagrams: draw all forces acting ON the object"
    ]
  },
  {
    id: "phys-3",
    unit: "Unit 3: Circular Motion and Gravitation",
    title: "Circular Motion & Gravity",
    subject: "AP Physics",
    content: "Analyze circular motion, centripetal forces, and universal gravitation.",
    keyPoints: [
      "Centripetal acceleration: a_c = v²/r, always toward center",
      "Centripetal force: F_c = mv²/r (not a new force, but net force toward center)",
      "Universal gravitation: F = Gm₁m₂/r²",
      "Orbital speed: v = √(GM/r)",
      "Gravitational potential energy: U = -Gm₁m₂/r (negative, zero at infinity)"
    ]
  },
  {
    id: "phys-4",
    unit: "Unit 4: Energy",
    title: "Work, Energy, and Power",
    subject: "AP Physics",
    content: "Explore work, kinetic and potential energy, conservation of energy, and power.",
    keyPoints: [
      "Work: W = Fd cos θ (force times displacement times cosine of angle)",
      "Kinetic energy: KE = ½mv²",
      "Gravitational PE: PE = mgh (near Earth's surface)",
      "Spring PE: PE = ½kx²",
      "Conservation of energy: KE₁ + PE₁ + W_nc = KE₂ + PE₂",
      "Power: P = W/t = Fv"
    ]
  },
  {
    id: "phys-5",
    unit: "Unit 5: Momentum",
    title: "Linear Momentum and Collisions",
    subject: "AP Physics",
    content: "Study momentum, impulse, and conservation of momentum in collisions.",
    keyPoints: [
      "Momentum: p = mv (vector quantity)",
      "Impulse: J = FΔt = Δp",
      "Conservation of momentum: p_before = p_after (when no external forces)",
      "Elastic collision: both momentum and KE conserved",
      "Inelastic collision: momentum conserved, KE not conserved",
      "Perfectly inelastic: objects stick together, maximum KE loss"
    ]
  },
  {
    id: "phys-6",
    unit: "Unit 6: Simple Harmonic Motion",
    title: "Oscillations",
    subject: "AP Physics",
    content: "Analyze simple harmonic motion in springs and pendulums.",
    keyPoints: [
      "SHM: F = -kx (restoring force proportional to displacement)",
      "Spring period: T = 2π√(m/k)",
      "Pendulum period: T = 2π√(L/g) (for small angles)",
      "At equilibrium: max velocity, zero acceleration",
      "At max displacement: zero velocity, max acceleration",
      "Total energy constant: E = ½kA² where A is amplitude"
    ]
  },
  {
    id: "phys-7",
    unit: "Unit 7: Torque and Rotational Motion",
    title: "Rotation and Torque",
    subject: "AP Physics",
    content: "Understand rotational kinematics, torque, and rotational dynamics.",
    keyPoints: [
      "Angular quantities: θ, ω, α (analogous to x, v, a)",
      "Torque: τ = rF sin θ = Iα",
      "Moment of inertia: I = Σmr² (rotational analog of mass)",
      "Rotational KE: KE_rot = ½Iω²",
      "Angular momentum: L = Iω",
      "Rolling without slipping: v_cm = ωr"
    ]
  },

  // AP Chemistry
  {
    id: "chem-1",
    unit: "Unit 1: Atomic Structure and Properties",
    title: "Atomic Structure",
    subject: "AP Chemistry",
    content: "Explore atomic theory, electron configuration, and periodic trends.",
    keyPoints: [
      "Atomic structure: protons and neutrons in nucleus, electrons in orbitals",
      "Electron configuration: follow Aufbau principle, Hund's rule, Pauli exclusion",
      "Periodic trends: atomic radius ↓ across, ↑ down; ionization energy opposite",
      "Electronegativity increases up and to the right (F is highest)",
      "Quantum numbers: n (energy level), l (orbital shape), ml (orientation), ms (spin)"
    ]
  },
  {
    id: "chem-2",
    unit: "Unit 2: Molecular and Ionic Compound Structure",
    title: "Chemical Bonding",
    subject: "AP Chemistry",
    content: "Understand ionic and covalent bonding, Lewis structures, and molecular geometry.",
    keyPoints: [
      "Ionic bonds: metal + nonmetal, electron transfer, lattice structure",
      "Covalent bonds: nonmetal + nonmetal, electron sharing",
      "Lewis structures: count valence electrons, complete octets",
      "VSEPR theory: electron pairs repel, determine molecular geometry",
      "Bond polarity: ΔEN determines polarity, molecular polarity depends on geometry"
    ]
  },
  {
    id: "chem-3",
    unit: "Unit 3: Intermolecular Forces",
    title: "IMFs and Properties",
    subject: "AP Chemistry",
    content: "Learn about intermolecular forces and their effects on physical properties.",
    keyPoints: [
      "London dispersion forces: present in all molecules, increases with size",
      "Dipole-dipole: between polar molecules",
      "Hydrogen bonding: H bonded to F, O, or N (strongest IMF for neutrals)",
      "Stronger IMFs → higher boiling point, lower vapor pressure",
      "Solubility: 'like dissolves like' (polar dissolves polar)"
    ]
  },
  {
    id: "chem-4",
    unit: "Unit 4: Chemical Reactions",
    title: "Types of Reactions",
    subject: "AP Chemistry",
    content: "Classify and predict products of chemical reactions.",
    keyPoints: [
      "Synthesis: A + B → AB",
      "Decomposition: AB → A + B",
      "Single replacement: A + BC → AC + B (activity series)",
      "Double replacement: AB + CD → AD + CB (precipitation, acid-base)",
      "Combustion: hydrocarbon + O₂ → CO₂ + H₂O"
    ]
  },
  {
    id: "chem-5",
    unit: "Unit 5: Kinetics",
    title: "Reaction Rates",
    subject: "AP Chemistry",
    content: "Study reaction rates, rate laws, and factors affecting reaction speed.",
    keyPoints: [
      "Rate law: rate = k[A]^m[B]^n (determined experimentally)",
      "Order: effect of concentration on rate (0, 1, 2)",
      "Half-life: t₁/₂ = 0.693/k (first order), t₁/₂ = 1/(k[A]₀) (second order)",
      "Arrhenius equation: k = Ae^(-Ea/RT)",
      "Factors affecting rate: concentration, temperature, surface area, catalyst"
    ]
  },
  {
    id: "chem-6",
    unit: "Unit 6: Thermodynamics",
    title: "Energy and Enthalpy",
    subject: "AP Chemistry",
    content: "Explore thermodynamic concepts including enthalpy, entropy, and Gibbs free energy.",
    keyPoints: [
      "Enthalpy (H): heat at constant pressure, ΔH = q_p",
      "Hess's Law: ΔH_rxn = Σ(ΔH_f products) - Σ(ΔH_f reactants)",
      "Entropy (S): measure of disorder, ΔS > 0 for more disorder",
      "Gibbs free energy: ΔG = ΔH - TΔS",
      "Spontaneity: ΔG < 0 spontaneous, ΔG > 0 non-spontaneous"
    ]
  },
  {
    id: "chem-7",
    unit: "Unit 7: Equilibrium",
    title: "Chemical Equilibrium",
    subject: "AP Chemistry",
    content: "Understand equilibrium concepts, Le Chatelier's principle, and equilibrium calculations.",
    keyPoints: [
      "Equilibrium: forward and reverse rates equal, concentrations constant",
      "K expression: K = [products]/[reactants] (pure solids/liquids excluded)",
      "Q vs K: Q < K → forward; Q > K → reverse; Q = K → at equilibrium",
      "Le Chatelier's: system shifts to counteract stress",
      "ΔG° = -RT ln K (relates thermodynamics to equilibrium)"
    ]
  },
  {
    id: "chem-8",
    unit: "Unit 8: Acids and Bases",
    title: "Acid-Base Chemistry",
    subject: "AP Chemistry",
    content: "Study acid-base theories, pH calculations, and buffer systems.",
    keyPoints: [
      "Brønsted-Lowry: acids donate H⁺, bases accept H⁺",
      "pH = -log[H⁺], pOH = -log[OH⁻], pH + pOH = 14",
      "Strong acids/bases: completely dissociate (HCl, NaOH, etc.)",
      "Weak acids/bases: Ka and Kb calculations",
      "Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA])",
      "Buffers: resist pH change, made of weak acid + conjugate base"
    ]
  },
  {
    id: "chem-9",
    unit: "Unit 9: Applications of Thermodynamics",
    title: "Electrochemistry and Thermodynamics",
    subject: "AP Chemistry",
    content: "Apply thermodynamics to electrochemistry and cell potentials.",
    keyPoints: [
      "Cell potential: E°cell = E°cathode - E°anode",
      "Spontaneous if E°cell > 0 (and ΔG < 0)",
      "Nernst equation: E = E° - (0.0592/n)log Q at 25°C",
      "ΔG° = -nFE° (F = 96,485 C/mol)",
      "Electrolysis: non-spontaneous, requires external voltage"
    ]
  },

  // AP Biology
  {
    id: "bio-1",
    unit: "Unit 1: Chemistry of Life",
    title: "Biochemistry Basics",
    subject: "AP Biology",
    content: "Review the chemical foundations of life including water, carbon, and macromolecules.",
    keyPoints: [
      "Water properties: polar, hydrogen bonding, high specific heat, cohesion/adhesion",
      "Carbon: 4 bonds, backbone of organic molecules",
      "Carbohydrates: monosaccharides, polysaccharides (starch, cellulose, glycogen)",
      "Lipids: fats, phospholipids, steroids (hydrophobic)",
      "Proteins: amino acids linked by peptide bonds, 4 levels of structure",
      "Nucleic acids: DNA and RNA, nucleotides"
    ]
  },
  {
    id: "bio-2",
    unit: "Unit 2: Cell Structure and Function",
    title: "Cells and Organelles",
    subject: "AP Biology",
    content: "Explore cell structures, organelles, and the differences between prokaryotic and eukaryotic cells.",
    keyPoints: [
      "Prokaryotes: no nucleus, no membrane-bound organelles (bacteria, archaea)",
      "Eukaryotes: nucleus, membrane-bound organelles (plants, animals, fungi)",
      "Nucleus: contains DNA, nuclear envelope with pores",
      "Mitochondria: cellular respiration, ATP production",
      "Chloroplasts: photosynthesis, contain thylakoids and stroma",
      "Endosymbiotic theory: mitochondria and chloroplasts were once free-living bacteria"
    ]
  },
  {
    id: "bio-3",
    unit: "Unit 3: Cellular Energetics",
    title: "Energy and Metabolism",
    subject: "AP Biology",
    content: "Understand cellular respiration, photosynthesis, and ATP production.",
    keyPoints: [
      "ATP: adenosine triphosphate, energy currency of cells",
      "Cellular respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~36-38 ATP",
      "Glycolysis: cytoplasm, glucose → 2 pyruvate, 2 ATP, 2 NADH",
      "Krebs cycle: mitochondrial matrix, produces NADH, FADH₂, CO₂",
      "Electron transport chain: inner mitochondrial membrane, makes most ATP",
      "Photosynthesis: light reactions (thylakoid), Calvin cycle (stroma)"
    ]
  },
  {
    id: "bio-4",
    unit: "Unit 4: Cell Communication and Cell Cycle",
    title: "Signaling and Division",
    subject: "AP Biology",
    content: "Study cell signaling pathways and the cell cycle including mitosis and meiosis.",
    keyPoints: [
      "Signal transduction: reception → transduction → response",
      "Cell cycle: G1 → S (DNA replication) → G2 → M (mitosis) → cytokinesis",
      "Mitosis: PMAT (prophase, metaphase, anaphase, telophase) → 2 diploid cells",
      "Meiosis: 2 divisions → 4 haploid gametes, crossing over and independent assortment",
      "Checkpoints: G1, G2, M checkpoints regulate cell cycle",
      "Apoptosis: programmed cell death, important for development"
    ]
  },
  {
    id: "bio-5",
    unit: "Unit 5: Heredity",
    title: "Genetics and Inheritance",
    subject: "AP Biology",
    content: "Explore Mendelian genetics, chromosomal inheritance, and DNA technology.",
    keyPoints: [
      "Mendel's laws: segregation (alleles separate), independent assortment",
      "Punnett squares: predict offspring ratios",
      "Non-Mendelian: incomplete dominance, codominance, multiple alleles, polygenic",
      "Linked genes: on same chromosome, don't assort independently",
      "Chi-square test: χ² = Σ(O-E)²/E, compare observed vs expected",
      "Pedigrees: trace inheritance patterns through families"
    ]
  },
  {
    id: "bio-6",
    unit: "Unit 6: Gene Expression and Regulation",
    title: "Molecular Genetics",
    subject: "AP Biology",
    content: "Understand DNA structure, replication, transcription, translation, and gene regulation.",
    keyPoints: [
      "DNA structure: double helix, antiparallel strands, A-T and G-C base pairing",
      "Replication: semi-conservative, leading/lagging strands, Okazaki fragments",
      "Transcription: DNA → mRNA in nucleus, RNA polymerase",
      "Translation: mRNA → protein at ribosome, tRNA brings amino acids",
      "Operon model: promoter, operator, structural genes (lac operon example)",
      "Eukaryotic regulation: transcription factors, enhancers, epigenetics"
    ]
  },
  {
    id: "bio-7",
    unit: "Unit 7: Natural Selection",
    title: "Evolution and Natural Selection",
    subject: "AP Biology",
    content: "Study evidence for evolution, mechanisms of evolution, and speciation.",
    keyPoints: [
      "Darwin's theory: variation, inheritance, selection, time",
      "Evidence: fossils, biogeography, comparative anatomy, molecular biology",
      "Hardy-Weinberg: p² + 2pq + q² = 1, p + q = 1 (no evolution if conditions met)",
      "Mechanisms: natural selection, genetic drift, gene flow, mutation",
      "Types of selection: directional, stabilizing, disruptive, sexual",
      "Speciation: allopatric (geographic), sympatric (same location)"
    ]
  },
  {
    id: "bio-8",
    unit: "Unit 8: Ecology",
    title: "Ecosystems and Populations",
    subject: "AP Biology",
    content: "Explore population dynamics, community interactions, and ecosystem processes.",
    keyPoints: [
      "Population growth: exponential (J-curve), logistic (S-curve with carrying capacity)",
      "dN/dt = rN (exponential), dN/dt = rN(1-N/K) (logistic)",
      "Species interactions: competition, predation, mutualism, parasitism, commensalism",
      "Energy flow: 10% rule, trophic levels, food webs",
      "Biogeochemical cycles: carbon, nitrogen, phosphorus, water",
      "Primary productivity: NPP = GPP - respiration"
    ]
  },
];
