import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, Shuffle, Check, X, Sparkles, Flame, Target } from "lucide-react";
import LatexRenderer from "@/components/LatexRenderer";
import { Progress } from "@/components/ui/progress";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

const flashcardData: Flashcard[] = [
  // Math - 25 cards
  { id: "m1", front: "What is the Quadratic Formula?", back: "$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$", category: "Math" },
  { id: "m2", front: "Sum of first n natural numbers", back: "$\\frac{n(n+1)}{2}$", category: "Math" },
  { id: "m3", front: "What is Euler's identity?", back: "$e^{i\\pi} + 1 = 0$", category: "Math" },
  { id: "m4", front: "Law of Cosines", back: "$c^2 = a^2 + b^2 - 2ab\\cos(C)$", category: "Math" },
  { id: "m5", front: "AM-GM Inequality", back: "$\\frac{a+b}{2} \\geq \\sqrt{ab}$ for $a,b > 0$", category: "Math" },
  { id: "m6", front: "Number of diagonals in n-gon", back: "$\\frac{n(n-3)}{2}$", category: "Math" },
  { id: "m7", front: "Sum of interior angles of n-gon", back: "$(n-2) \\times 180°$", category: "Math" },
  { id: "m8", front: "Fibonacci sequence formula", back: "$F_n = F_{n-1} + F_{n-2}$, with $F_1 = F_2 = 1$", category: "Math" },
  { id: "m9", front: "Sum of geometric series", back: "$S_n = a\\frac{1-r^n}{1-r}$ for $r \\neq 1$", category: "Math" },
  { id: "m10", front: "Binomial coefficient formula", back: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$", category: "Math" },
  { id: "m11", front: "Distance formula in 2D", back: "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$", category: "Math" },
  { id: "m12", front: "Pythagorean theorem", back: "$a^2 + b^2 = c^2$", category: "Math" },
  { id: "m13", front: "Heron's formula for triangle area", back: "$A = \\sqrt{s(s-a)(s-b)(s-c)}$ where $s = \\frac{a+b+c}{2}$", category: "Math" },
  { id: "m14", front: "Vieta's formulas for quadratic", back: "$x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$", category: "Math" },
  { id: "m15", front: "Euler's totient function property", back: "$a^{\\phi(n)} \\equiv 1 \\pmod{n}$ for $\\gcd(a,n) = 1$", category: "Math" },
  { id: "m16", front: "Law of Sines", back: "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$", category: "Math" },
  { id: "m17", front: "Circle area formula", back: "$A = \\pi r^2$", category: "Math" },
  { id: "m18", front: "Sphere volume formula", back: "$V = \\frac{4}{3}\\pi r^3$", category: "Math" },
  { id: "m19", front: "Derivative of $\\sin(x)$", back: "$\\cos(x)$", category: "Math" },
  { id: "m20", front: "Derivative of $e^x$", back: "$e^x$", category: "Math" },
  { id: "m21", front: "Integration of $\\frac{1}{x}$", back: "$\\ln|x| + C$", category: "Math" },
  { id: "m22", front: "Cauchy-Schwarz Inequality", back: "$(\\sum a_i b_i)^2 \\leq (\\sum a_i^2)(\\sum b_i^2)$", category: "Math" },
  { id: "m23", front: "Stars and bars formula", back: "$\\binom{n+k-1}{k-1}$ ways to put n balls in k bins", category: "Math" },
  { id: "m24", front: "Sum of cubes formula", back: "$1^3 + 2^3 + ... + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$", category: "Math" },
  { id: "m25", front: "Change of base formula for logs", back: "$\\log_a b = \\frac{\\log_c b}{\\log_c a}$", category: "Math" },
  
  // Physics - 25 cards
  { id: "p1", front: "Newton's Second Law", back: "$\\vec{F} = m\\vec{a}$", category: "Physics" },
  { id: "p2", front: "Kinetic Energy formula", back: "$KE = \\frac{1}{2}mv^2$", category: "Physics" },
  { id: "p3", front: "Coulomb's Law", back: "$F = k\\frac{q_1 q_2}{r^2}$", category: "Physics" },
  { id: "p4", front: "Period of simple pendulum", back: "$T = 2\\pi\\sqrt{\\frac{L}{g}}$", category: "Physics" },
  { id: "p5", front: "Ohm's Law", back: "$V = IR$", category: "Physics" },
  { id: "p6", front: "Speed of light", back: "$c \\approx 3 \\times 10^8$ m/s", category: "Physics" },
  { id: "p7", front: "Gravitational acceleration on Earth", back: "$g \\approx 9.8$ m/s² or $\\approx 10$ m/s²", category: "Physics" },
  { id: "p8", front: "Photon energy", back: "$E = hf = \\frac{hc}{\\lambda}$", category: "Physics" },
  { id: "p9", front: "Universal gravitation", back: "$F = G\\frac{m_1 m_2}{r^2}$", category: "Physics" },
  { id: "p10", front: "Work formula", back: "$W = Fd\\cos\\theta$", category: "Physics" },
  { id: "p11", front: "Power formula", back: "$P = \\frac{W}{t} = Fv$", category: "Physics" },
  { id: "p12", front: "Momentum formula", back: "$\\vec{p} = m\\vec{v}$", category: "Physics" },
  { id: "p13", front: "Impulse-momentum theorem", back: "$\\vec{J} = \\Delta\\vec{p} = \\vec{F}\\Delta t$", category: "Physics" },
  { id: "p14", front: "Wave speed equation", back: "$v = f\\lambda$", category: "Physics" },
  { id: "p15", front: "Ideal gas law", back: "$PV = nRT$", category: "Physics" },
  { id: "p16", front: "Snell's Law", back: "$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$", category: "Physics" },
  { id: "p17", front: "Centripetal force", back: "$F_c = \\frac{mv^2}{r}$", category: "Physics" },
  { id: "p18", front: "Electric field from point charge", back: "$E = k\\frac{q}{r^2}$", category: "Physics" },
  { id: "p19", front: "Capacitance definition", back: "$C = \\frac{Q}{V}$", category: "Physics" },
  { id: "p20", front: "Resistors in series", back: "$R_{eq} = R_1 + R_2 + R_3 + ...$", category: "Physics" },
  { id: "p21", front: "Resistors in parallel", back: "$\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + ...$", category: "Physics" },
  { id: "p22", front: "de Broglie wavelength", back: "$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$", category: "Physics" },
  { id: "p23", front: "Einstein's mass-energy equivalence", back: "$E = mc^2$", category: "Physics" },
  { id: "p24", front: "First law of thermodynamics", back: "$\\Delta U = Q - W$", category: "Physics" },
  { id: "p25", front: "Lens equation", back: "$\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$", category: "Physics" },
  
  // Chemistry - 25 cards
  { id: "c1", front: "Ideal Gas Law", back: "$PV = nRT$, where $R = 8.314$ J/(mol·K)", category: "Chemistry" },
  { id: "c2", front: "pH definition", back: "$pH = -\\log[H^+]$", category: "Chemistry" },
  { id: "c3", front: "Avogadro's number", back: "$6.022 \\times 10^{23}$ mol⁻¹", category: "Chemistry" },
  { id: "c4", front: "Molar mass of water", back: "18.015 g/mol", category: "Chemistry" },
  { id: "c5", front: "Gibbs Free Energy", back: "$\\Delta G = \\Delta H - T\\Delta S$", category: "Chemistry" },
  { id: "c6", front: "What makes a reaction spontaneous?", back: "$\\Delta G < 0$", category: "Chemistry" },
  { id: "c7", front: "Henderson-Hasselbalch equation", back: "$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$", category: "Chemistry" },
  { id: "c8", front: "First-order half-life", back: "$t_{1/2} = \\frac{0.693}{k}$", category: "Chemistry" },
  { id: "c9", front: "Molarity formula", back: "$M = \\frac{\\text{moles of solute}}{\\text{liters of solution}}$", category: "Chemistry" },
  { id: "c10", front: "Dilution equation", back: "$M_1V_1 = M_2V_2$", category: "Chemistry" },
  { id: "c11", front: "Hess's Law states", back: "Enthalpy change is independent of path", category: "Chemistry" },
  { id: "c12", front: "Rate law general form", back: "$\\text{rate} = k[A]^m[B]^n$", category: "Chemistry" },
  { id: "c13", front: "Nernst equation (simplified)", back: "$E = E° - \\frac{0.0592}{n}\\log Q$ at 25°C", category: "Chemistry" },
  { id: "c14", front: "Oxidation number of O in most compounds", back: "-2 (except in peroxides: -1)", category: "Chemistry" },
  { id: "c15", front: "Electron configuration of Fe", back: "[Ar] 3d⁶ 4s²", category: "Chemistry" },
  { id: "c16", front: "pH + pOH equals", back: "14 (at 25°C)", category: "Chemistry" },
  { id: "c17", front: "Standard temperature and pressure (STP)", back: "273.15 K (0°C) and 1 atm", category: "Chemistry" },
  { id: "c18", front: "Molar volume at STP", back: "22.4 L/mol", category: "Chemistry" },
  { id: "c19", front: "Arrhenius equation", back: "$k = Ae^{-E_a/RT}$", category: "Chemistry" },
  { id: "c20", front: "Le Chatelier's Principle", back: "System shifts to counteract applied stress", category: "Chemistry" },
  { id: "c21", front: "Faraday's constant", back: "$96,485$ C/mol", category: "Chemistry" },
  { id: "c22", front: "Cell potential equation", back: "$E°_{cell} = E°_{cathode} - E°_{anode}$", category: "Chemistry" },
  { id: "c23", front: "Boiling point elevation", back: "$\\Delta T_b = K_b m$", category: "Chemistry" },
  { id: "c24", front: "Freezing point depression", back: "$\\Delta T_f = K_f m$", category: "Chemistry" },
  { id: "c25", front: "Rydberg equation", back: "$\\frac{1}{\\lambda} = R_H(\\frac{1}{n_1^2} - \\frac{1}{n_2^2})$", category: "Chemistry" },
  
  // Biology - 25 cards
  { id: "b1", front: "Hardy-Weinberg Equation (genotypes)", back: "$p^2 + 2pq + q^2 = 1$", category: "Biology" },
  { id: "b2", front: "Function of mitochondria", back: "Cellular respiration / ATP production", category: "Biology" },
  { id: "b3", front: "Central Dogma of Biology", back: "DNA → RNA → Protein", category: "Biology" },
  { id: "b4", front: "What enzyme unwinds DNA?", back: "Helicase", category: "Biology" },
  { id: "b5", front: "What is the powerhouse of the cell?", back: "Mitochondria", category: "Biology" },
  { id: "b6", front: "Krebs cycle location", back: "Mitochondrial matrix", category: "Biology" },
  { id: "b7", front: "Photosynthesis equation", back: "$6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2$", category: "Biology" },
  { id: "b8", front: "Meiosis produces how many cells?", back: "4 haploid cells", category: "Biology" },
  { id: "b9", front: "Mitosis produces how many cells?", back: "2 diploid cells", category: "Biology" },
  { id: "b10", front: "What are the four DNA bases?", back: "Adenine, Thymine, Guanine, Cytosine", category: "Biology" },
  { id: "b11", front: "Base pairing rules in DNA", back: "A-T (2 H-bonds), G-C (3 H-bonds)", category: "Biology" },
  { id: "b12", front: "What does RNA polymerase do?", back: "Transcribes DNA to RNA", category: "Biology" },
  { id: "b13", front: "Where does translation occur?", back: "Ribosomes (in cytoplasm)", category: "Biology" },
  { id: "b14", front: "Michaelis-Menten equation", back: "$v = \\frac{V_{max}[S]}{K_m + [S]}$", category: "Biology" },
  { id: "b15", front: "What is Km?", back: "Substrate concentration at half Vmax", category: "Biology" },
  { id: "b16", front: "Logistic growth equation", back: "$\\frac{dN}{dt} = rN(1 - \\frac{N}{K})$", category: "Biology" },
  { id: "b17", front: "What is carrying capacity (K)?", back: "Maximum population an environment can sustain", category: "Biology" },
  { id: "b18", front: "Chi-square test formula", back: "$\\chi^2 = \\sum\\frac{(O-E)^2}{E}$", category: "Biology" },
  { id: "b19", front: "Simpson's Diversity Index", back: "$D = 1 - \\sum(p_i)^2$", category: "Biology" },
  { id: "b20", front: "Net Primary Productivity formula", back: "$NPP = GPP - R_a$", category: "Biology" },
  { id: "b21", front: "Water potential equation", back: "$\\Psi = \\Psi_s + \\Psi_p$", category: "Biology" },
  { id: "b22", front: "What causes genetic drift?", back: "Random changes in allele frequency (sampling error)", category: "Biology" },
  { id: "b23", front: "Endosymbiotic theory explains", back: "Origin of mitochondria and chloroplasts", category: "Biology" },
  { id: "b24", front: "ATP production per glucose (max)", back: "36-38 ATP molecules", category: "Biology" },
  { id: "b25", front: "Trophic level efficiency", back: "~10% energy transfer between levels", category: "Biology" },
  
  // SAT Math - 15 cards
  { id: "sat1", front: "Slope formula", back: "$m = \\frac{y_2 - y_1}{x_2 - x_1}$", category: "SAT" },
  { id: "sat2", front: "Slope-intercept form", back: "$y = mx + b$", category: "SAT" },
  { id: "sat3", front: "Point-slope form", back: "$y - y_1 = m(x - x_1)$", category: "SAT" },
  { id: "sat4", front: "Percent change formula", back: "$\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$", category: "SAT" },
  { id: "sat5", front: "Average rate formula", back: "$\\text{Rate} = \\frac{\\text{Distance}}{\\text{Time}}$", category: "SAT" },
  { id: "sat6", front: "Vertex form of quadratic", back: "$y = a(x - h)^2 + k$, vertex at $(h, k)$", category: "SAT" },
  { id: "sat7", front: "Standard deviation measures", back: "How spread out data is from the mean", category: "SAT" },
  { id: "sat8", front: "Circle equation (standard)", back: "$(x - h)^2 + (y - k)^2 = r^2$", category: "SAT" },
  { id: "sat9", front: "Arc length formula", back: "$s = \\frac{\\theta}{360} \\times 2\\pi r$ (degrees)", category: "SAT" },
  { id: "sat10", front: "Sector area formula", back: "$A = \\frac{\\theta}{360} \\times \\pi r^2$ (degrees)", category: "SAT" },
  { id: "sat11", front: "Special right triangle 45-45-90", back: "$1 : 1 : \\sqrt{2}$", category: "SAT" },
  { id: "sat12", front: "Special right triangle 30-60-90", back: "$1 : \\sqrt{3} : 2$", category: "SAT" },
  { id: "sat13", front: "Exterior angle of polygon", back: "$\\frac{360°}{n}$ for regular n-gon", category: "SAT" },
  { id: "sat14", front: "Midpoint formula", back: "$\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$", category: "SAT" },
  { id: "sat15", front: "Similar triangles property", back: "Corresponding sides are proportional", category: "SAT" },
  
  // AP Calculus - 15 cards
  { id: "ap1", front: "Definition of derivative", back: "$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$", category: "AP" },
  { id: "ap2", front: "Product rule", back: "$\\frac{d}{dx}[uv] = u'v + uv'$", category: "AP" },
  { id: "ap3", front: "Quotient rule", back: "$\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - uv'}{v^2}$", category: "AP" },
  { id: "ap4", front: "Fundamental Theorem of Calculus", back: "$\\int_a^b f(x)dx = F(b) - F(a)$", category: "AP" },
  { id: "ap5", front: "Mean Value Theorem", back: "$f'(c) = \\frac{f(b) - f(a)}{b - a}$ for some $c \\in (a,b)$", category: "AP" },
  { id: "ap6", front: "Derivative of $\\ln(x)$", back: "$\\frac{1}{x}$", category: "AP" },
  { id: "ap7", front: "Derivative of $\\tan(x)$", back: "$\\sec^2(x)$", category: "AP" },
  { id: "ap8", front: "Integration by substitution", back: "$\\int f(g(x))g'(x)dx = \\int f(u)du$", category: "AP" },
  { id: "ap9", front: "Volume by disks", back: "$V = \\pi \\int_a^b [f(x)]^2 dx$", category: "AP" },
  { id: "ap10", front: "Volume by shells", back: "$V = 2\\pi \\int_a^b x \\cdot f(x) dx$", category: "AP" },
  { id: "ap11", front: "Taylor series of $e^x$", back: "$\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$", category: "AP" },
  { id: "ap12", front: "LHopitals Rule", back: "If $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, then $\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$", category: "AP" },
  { id: "ap13", front: "Integral of $e^x$", back: "$e^x + C$", category: "AP" },
  { id: "ap14", front: "Derivative of $\\arcsin(x)$", back: "$\\frac{1}{\\sqrt{1-x^2}}$", category: "AP" },
  { id: "ap15", front: "Convergence of geometric series", back: "$\\sum ar^n$ converges if $|r| < 1$, sum $= \\frac{a}{1-r}$", category: "AP" },
];

const Flashcards = () => {
  const [cards, setCards] = useState(flashcardData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]);

  const categories = ["All", "Math", "Physics", "Chemistry", "Biology", "SAT", "AP"];

  const filteredCards = selectedCategory === "All" 
    ? cards.filter(c => !masteredCards.includes(c.id))
    : cards.filter(c => c.category === selectedCategory && !masteredCards.includes(c.id));

  const currentCard = filteredCards[currentIndex];
  const totalAttempts = score.correct + score.incorrect;
  const accuracy = totalAttempts > 0 ? Math.round((score.correct / totalAttempts) * 100) : 0;

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(filteredCards.length, 1));
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % Math.max(filteredCards.length, 1));
    }, 150);
  };

  const handleShuffle = () => {
    setCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleKnow = () => {
    const newStreak = streak + 1;
    setStreak(newStreak);
    if (newStreak > bestStreak) {
      setBestStreak(newStreak);
    }
    if (newStreak > 0 && newStreak % 5 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
    setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    
    // Mark card as mastered after getting it right
    if (currentCard) {
      setMasteredCards(prev => [...prev, currentCard.id]);
    }
    handleNext();
  };

  const handleDontKnow = () => {
    setStreak(0);
    setScore(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    handleNext();
  };

  const resetScore = () => {
    setScore({ correct: 0, incorrect: 0 });
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
    setMasteredCards([]);
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              <Sparkles className={`w-4 h-4 ${['text-yellow-500', 'text-primary', 'text-green-500', 'text-pink-500'][i % 4]}`} />
            </div>
          ))}
        </div>
      )}

      <nav className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Flashcards
          </h1>
          <p className="text-muted-foreground">100 key concepts across 4 subjects</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-6 animate-fade-in">
          <Card className="p-4 text-center hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-green-500 mb-1">
              <Check className="w-4 h-4" />
              <span className="font-bold text-xl">{score.correct}</span>
            </div>
            <p className="text-xs text-muted-foreground">Correct</p>
          </Card>
          <Card className="p-4 text-center hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-red-500 mb-1">
              <X className="w-4 h-4" />
              <span className="font-bold text-xl">{score.incorrect}</span>
            </div>
            <p className="text-xs text-muted-foreground">Review</p>
          </Card>
          <Card className="p-4 text-center hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-orange-500 mb-1">
              <Flame className="w-4 h-4" />
              <span className="font-bold text-xl">{streak}</span>
            </div>
            <p className="text-xs text-muted-foreground">Streak</p>
          </Card>
          <Card className="p-4 text-center hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-primary mb-1">
              <Target className="w-4 h-4" />
              <span className="font-bold text-xl">{accuracy}%</span>
            </div>
            <p className="text-xs text-muted-foreground">Accuracy</p>
          </Card>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap gap-2 mb-6 animate-fade-in">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                selectedCategory === cat 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat} ({cat === "All" 
                ? cards.filter(c => !masteredCards.includes(c.id)).length 
                : cards.filter(c => c.category === cat && !masteredCards.includes(c.id)).length})
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mb-6 animate-fade-in">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{masteredCards.length} / {cards.length} mastered</span>
          </div>
          <Progress value={(masteredCards.length / cards.length) * 100} className="h-2" />
        </div>

        {/* Flashcard */}
        {filteredCards.length > 0 && currentCard ? (
          <div className="mb-6">
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="cursor-pointer perspective-1000"
            >
              <Card 
                className={`p-8 min-h-[350px] flex items-center justify-center text-center transition-all duration-500 transform hover:shadow-2xl hover:shadow-primary/20 ${
                  isFlipped ? "bg-gradient-to-br from-primary/5 to-accent/5" : ""
                }`}
                style={{
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div 
                  className="text-xl w-full"
                  style={{
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  }}
                >
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      currentCard.category === "Math" ? "bg-blue-500/20 text-blue-500" :
                      currentCard.category === "Physics" ? "bg-orange-500/20 text-orange-500" :
                      currentCard.category === "Chemistry" ? "bg-cyan-500/20 text-cyan-500" :
                      "bg-green-500/20 text-green-500"
                    }`}>
                      {currentCard.category}
                    </span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {isFlipped ? "Answer" : "Question"}
                    </span>
                  </div>
                  <div className="min-h-[150px] flex items-center justify-center">
                    <LatexRenderer content={isFlipped ? currentCard.back : currentCard.front} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-6 animate-pulse">
                    Click to {isFlipped ? "see question" : "reveal answer"}
                  </p>
                </div>
              </Card>
            </div>

            {/* Progress */}
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Card {currentIndex + 1} of {filteredCards.length}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button variant="outline" size="icon" onClick={handlePrev} className="hover:scale-110 transition-transform">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button variant="outline" onClick={handleShuffle} className="hover:scale-105 transition-transform">
                <Shuffle className="w-4 h-4 mr-2" /> Shuffle
              </Button>
              <Button variant="outline" size="icon" onClick={handleNext} className="hover:scale-110 transition-transform">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Know/Don't Know buttons */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <Button 
                variant="outline" 
                className="text-red-500 border-red-500/50 hover:bg-red-500/10 hover:scale-105 transition-all" 
                onClick={handleDontKnow}
              >
                <X className="w-4 h-4 mr-2" /> Need Review
              </Button>
              <Button 
                variant="outline" 
                className="text-green-500 border-green-500/50 hover:bg-green-500/10 hover:scale-105 transition-all" 
                onClick={handleKnow}
              >
                <Check className="w-4 h-4 mr-2" /> Got It!
              </Button>
            </div>

            <div className="text-center mt-4">
              <Button variant="ghost" size="sm" onClick={resetScore} className="text-muted-foreground hover:text-foreground">
                <RotateCcw className="w-4 h-4 mr-1" /> Reset Progress
              </Button>
            </div>
          </div>
        ) : (
          <Card className="p-12 text-center animate-fade-in">
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-foreground mb-2">All Cards Mastered!</h3>
            <p className="text-muted-foreground mb-4">
              You've completed all {selectedCategory === "All" ? "" : selectedCategory + " "}flashcards!
            </p>
            <Button onClick={resetScore}>
              <RotateCcw className="w-4 h-4 mr-2" /> Start Over
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Flashcards;
