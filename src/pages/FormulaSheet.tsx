import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, ArrowLeft, Calculator, Atom, Dna, Beaker, Search, Star, Bookmark } from "lucide-react";
import { Input } from "@/components/ui/input";
import LatexRenderer from "@/components/LatexRenderer";

const FormulaSheet = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (name: string) => {
    setFavorites(prev => prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]);
  };

  const mathFormulas = [
    { name: "Quadratic Formula", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", category: "Algebra" },
    { name: "Sum of Arithmetic Series", formula: "S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n(2a_1 + (n-1)d)}{2}", category: "Series" },
    { name: "Sum of Geometric Series", formula: "S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}, \\quad S_\\infty = \\frac{a_1}{1-r} \\text{ if } |r| < 1", category: "Series" },
    { name: "Binomial Theorem", formula: "(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k", category: "Algebra" },
    { name: "Distance Formula", formula: "d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}", category: "Geometry" },
    { name: "Law of Cosines", formula: "c^2 = a^2 + b^2 - 2ab\\cos(C)", category: "Trigonometry" },
    { name: "Law of Sines", formula: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R", category: "Trigonometry" },
    { name: "Area of Triangle (Heron's)", formula: "A = \\sqrt{s(s-a)(s-b)(s-c)}, \\quad s = \\frac{a+b+c}{2}", category: "Geometry" },
    { name: "Vieta's Formulas", formula: "x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}", category: "Algebra" },
    { name: "AM-GM Inequality", formula: "\\frac{a_1 + a_2 + ... + a_n}{n} \\geq \\sqrt[n]{a_1 a_2 ... a_n}", category: "Inequalities" },
    { name: "Euler's Formula", formula: "e^{i\\theta} = \\cos\\theta + i\\sin\\theta", category: "Complex" },
    { name: "Euler's Identity", formula: "e^{i\\pi} + 1 = 0", category: "Complex" },
    { name: "Pythagorean Theorem", formula: "a^2 + b^2 = c^2", category: "Geometry" },
    { name: "Combinations", formula: "\\binom{n}{r} = \\frac{n!}{r!(n-r)!}", category: "Combinatorics" },
    { name: "Permutations", formula: "P(n,r) = \\frac{n!}{(n-r)!}", category: "Combinatorics" },
    { name: "Stars and Bars", formula: "\\binom{n+k-1}{k-1} \\text{ ways to distribute n items into k bins}", category: "Combinatorics" },
    { name: "Inclusion-Exclusion", formula: "|A \\cup B| = |A| + |B| - |A \\cap B|", category: "Combinatorics" },
    { name: "Sum of Cubes", formula: "\\sum_{k=1}^n k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2", category: "Series" },
    { name: "Sum of Squares", formula: "\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}", category: "Series" },
    { name: "Derivative Power Rule", formula: "\\frac{d}{dx}x^n = nx^{n-1}", category: "Calculus" },
    { name: "Chain Rule", formula: "\\frac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)", category: "Calculus" },
    { name: "Integration by Parts", formula: "\\int u \\, dv = uv - \\int v \\, du", category: "Calculus" },
    { name: "Logarithm Properties", formula: "\\log(ab) = \\log a + \\log b, \\quad \\log(a^n) = n\\log a", category: "Algebra" },
    { name: "Change of Base", formula: "\\log_a b = \\frac{\\log_c b}{\\log_c a}", category: "Algebra" },
    { name: "Circle Area", formula: "A = \\pi r^2", category: "Geometry" },
    { name: "Sphere Volume", formula: "V = \\frac{4}{3}\\pi r^3", category: "Geometry" },
    { name: "Cone Volume", formula: "V = \\frac{1}{3}\\pi r^2 h", category: "Geometry" },
    { name: "Cylinder Volume", formula: "V = \\pi r^2 h", category: "Geometry" },
    { name: "Fibonacci Closed Form", formula: "F_n = \\frac{\\phi^n - \\psi^n}{\\sqrt{5}}, \\quad \\phi = \\frac{1+\\sqrt{5}}{2}", category: "Sequences" },
    { name: "Euler's Totient", formula: "\\phi(n) = n\\prod_{p|n}\\left(1 - \\frac{1}{p}\\right)", category: "Number Theory" },
  ];

  const physicsFormulas = [
    { name: "Newton's Second Law", formula: "\\vec{F} = m\\vec{a}", category: "Mechanics" },
    { name: "Kinetic Energy", formula: "KE = \\frac{1}{2}mv^2", category: "Energy" },
    { name: "Gravitational PE", formula: "PE = mgh \\quad (\\text{near surface})", category: "Energy" },
    { name: "Universal Gravitation", formula: "F = G\\frac{m_1 m_2}{r^2}", category: "Gravity" },
    { name: "Work-Energy Theorem", formula: "W_{net} = \\Delta KE", category: "Energy" },
    { name: "Momentum", formula: "\\vec{p} = m\\vec{v}", category: "Mechanics" },
    { name: "Impulse", formula: "\\vec{J} = \\vec{F}\\Delta t = \\Delta \\vec{p}", category: "Mechanics" },
    { name: "Coulomb's Law", formula: "F = k\\frac{q_1 q_2}{r^2}, \\quad k = 8.99 \\times 10^9", category: "Electricity" },
    { name: "Ohm's Law", formula: "V = IR", category: "Electricity" },
    { name: "Power (Electrical)", formula: "P = IV = I^2R = \\frac{V^2}{R}", category: "Electricity" },
    { name: "Capacitance", formula: "C = \\frac{Q}{V}, \\quad U = \\frac{1}{2}CV^2", category: "Electricity" },
    { name: "Wave Speed", formula: "v = f\\lambda", category: "Waves" },
    { name: "Doppler Effect", formula: "f' = f\\frac{v \\pm v_o}{v \\mp v_s}", category: "Waves" },
    { name: "Ideal Gas Law", formula: "PV = nRT", category: "Thermodynamics" },
    { name: "First Law of Thermodynamics", formula: "\\Delta U = Q - W", category: "Thermodynamics" },
    { name: "Photon Energy", formula: "E = hf = \\frac{hc}{\\lambda}", category: "Modern" },
    { name: "de Broglie Wavelength", formula: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}", category: "Modern" },
    { name: "Einstein's Mass-Energy", formula: "E = mc^2", category: "Modern" },
    { name: "Time Dilation", formula: "\\Delta t = \\gamma \\Delta t_0, \\quad \\gamma = \\frac{1}{\\sqrt{1-v^2/c^2}}", category: "Relativity" },
    { name: "Snell's Law", formula: "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2", category: "Optics" },
    { name: "Lens Equation", formula: "\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}", category: "Optics" },
    { name: "Simple Pendulum", formula: "T = 2\\pi\\sqrt{\\frac{L}{g}}", category: "Oscillations" },
    { name: "Spring Period", formula: "T = 2\\pi\\sqrt{\\frac{m}{k}}", category: "Oscillations" },
    { name: "Centripetal Force", formula: "F_c = \\frac{mv^2}{r} = m\\omega^2 r", category: "Mechanics" },
    { name: "Angular Momentum", formula: "L = I\\omega = mvr", category: "Rotational" },
    { name: "Torque", formula: "\\tau = rF\\sin\\theta = I\\alpha", category: "Rotational" },
    { name: "Rotational KE", formula: "KE_{rot} = \\frac{1}{2}I\\omega^2", category: "Rotational" },
    { name: "Magnetic Force", formula: "\\vec{F} = q\\vec{v} \\times \\vec{B}", category: "Magnetism" },
    { name: "Faraday's Law", formula: "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}", category: "Magnetism" },
    { name: "Stefan-Boltzmann Law", formula: "P = \\sigma A T^4", category: "Thermodynamics" },
  ];

  const chemistryFormulas = [
    { name: "Molarity", formula: "M = \\frac{\\text{moles of solute}}{\\text{liters of solution}}", category: "Solutions" },
    { name: "Dilution", formula: "M_1V_1 = M_2V_2", category: "Solutions" },
    { name: "Ideal Gas Law", formula: "PV = nRT, \\quad R = 8.314 \\text{ J/mol·K}", category: "Gases" },
    { name: "Combined Gas Law", formula: "\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}", category: "Gases" },
    { name: "Graham's Law", formula: "\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}", category: "Gases" },
    { name: "pH Definition", formula: "pH = -\\log[H^+], \\quad pOH = -\\log[OH^-]", category: "Acids-Bases" },
    { name: "pH + pOH", formula: "pH + pOH = 14 \\quad \\text{(at 25°C)}", category: "Acids-Bases" },
    { name: "Henderson-Hasselbalch", formula: "pH = pK_a + \\log\\frac{[A^-]}{[HA]}", category: "Acids-Bases" },
    { name: "Gibbs Free Energy", formula: "\\Delta G = \\Delta H - T\\Delta S", category: "Thermodynamics" },
    { name: "Gibbs and K", formula: "\\Delta G^\\circ = -RT\\ln K", category: "Thermodynamics" },
    { name: "Hess's Law", formula: "\\Delta H_{rxn} = \\sum \\Delta H_f(products) - \\sum \\Delta H_f(reactants)", category: "Thermodynamics" },
    { name: "Rate Law", formula: "rate = k[A]^m[B]^n", category: "Kinetics" },
    { name: "First-Order Half-Life", formula: "t_{1/2} = \\frac{0.693}{k}", category: "Kinetics" },
    { name: "Arrhenius Equation", formula: "k = Ae^{-E_a/RT}", category: "Kinetics" },
    { name: "Nernst Equation", formula: "E = E^\\circ - \\frac{0.0592}{n}\\log Q \\quad \\text{(at 25°C)}", category: "Electrochemistry" },
    { name: "Cell Potential", formula: "E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}", category: "Electrochemistry" },
    { name: "Faraday's Laws", formula: "m = \\frac{ItM}{nF}, \\quad F = 96485 \\text{ C/mol}", category: "Electrochemistry" },
    { name: "de Broglie Wavelength", formula: "\\lambda = \\frac{h}{mv}", category: "Quantum" },
    { name: "Heisenberg Uncertainty", formula: "\\Delta x \\cdot \\Delta p \\geq \\frac{h}{4\\pi}", category: "Quantum" },
    { name: "Rydberg Equation", formula: "\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)", category: "Quantum" },
    { name: "Osmotic Pressure", formula: "\\Pi = MRT", category: "Solutions" },
    { name: "Boiling Point Elevation", formula: "\\Delta T_b = K_b m", category: "Solutions" },
    { name: "Freezing Point Depression", formula: "\\Delta T_f = K_f m", category: "Solutions" },
    { name: "Equilibrium Constant", formula: "K = \\frac{[C]^c[D]^d}{[A]^a[B]^b}", category: "Equilibrium" },
    { name: "Kp and Kc", formula: "K_p = K_c(RT)^{\\Delta n}", category: "Equilibrium" },
    { name: "Mole Fraction", formula: "\\chi_A = \\frac{n_A}{n_{total}}", category: "Solutions" },
    { name: "Raoult's Law", formula: "P_A = \\chi_A P_A^\\circ", category: "Solutions" },
    { name: "Bond Energy", formula: "\\Delta H = \\sum BE(reactants) - \\sum BE(products)", category: "Bonding" },
    { name: "Effective Nuclear Charge", formula: "Z_{eff} = Z - S \\quad \\text{(Slater's rules)}", category: "Atomic" },
    { name: "Root Mean Square Speed", formula: "u_{rms} = \\sqrt{\\frac{3RT}{M}}", category: "Gases" },
  ];

  const biologyFormulas = [
    { name: "Hardy-Weinberg Genotypes", formula: "p^2 + 2pq + q^2 = 1", category: "Genetics" },
    { name: "Hardy-Weinberg Alleles", formula: "p + q = 1", category: "Genetics" },
    { name: "Chi-Square Test", formula: "\\chi^2 = \\sum\\frac{(O-E)^2}{E}", category: "Statistics" },
    { name: "Population Growth", formula: "N_t = N_0 e^{rt}", category: "Ecology" },
    { name: "Logistic Growth", formula: "\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)", category: "Ecology" },
    { name: "Doubling Time", formula: "t_d = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}", category: "Ecology" },
    { name: "Carrying Capacity Growth", formula: "N_t = \\frac{K}{1 + \\frac{K-N_0}{N_0}e^{-rt}}", category: "Ecology" },
    { name: "Michaelis-Menten", formula: "v = \\frac{V_{max}[S]}{K_m + [S]}", category: "Biochemistry" },
    { name: "Lineweaver-Burk", formula: "\\frac{1}{v} = \\frac{K_m}{V_{max}}\\cdot\\frac{1}{[S]} + \\frac{1}{V_{max}}", category: "Biochemistry" },
    { name: "Simpson's Diversity", formula: "D = 1 - \\sum(p_i)^2", category: "Ecology" },
    { name: "Shannon Index", formula: "H' = -\\sum p_i \\ln p_i", category: "Ecology" },
    { name: "Net Primary Productivity", formula: "NPP = GPP - R_a", category: "Ecology" },
    { name: "Water Potential", formula: "\\Psi = \\Psi_s + \\Psi_p", category: "Plant Biology" },
    { name: "Solute Potential", formula: "\\Psi_s = -iCRT", category: "Plant Biology" },
    { name: "Surface Area to Volume", formula: "\\frac{SA}{V} = \\frac{4\\pi r^2}{\\frac{4}{3}\\pi r^3} = \\frac{3}{r}", category: "Cell Biology" },
    { name: "Nernst Equation (Biology)", formula: "E = \\frac{RT}{zF}\\ln\\frac{[ion]_{out}}{[ion]_{in}}", category: "Neuroscience" },
    { name: "Goldman Equation", formula: "V_m = \\frac{RT}{F}\\ln\\frac{P_K[K^+]_o + P_{Na}[Na^+]_o}{P_K[K^+]_i + P_{Na}[Na^+]_i}", category: "Neuroscience" },
    { name: "ATP from Glucose", formula: "\\text{Theoretical max: } 36-38 \\text{ ATP per glucose}", category: "Biochemistry" },
    { name: "Photosynthesis", formula: "6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2", category: "Biochemistry" },
    { name: "Cellular Respiration", formula: "C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + ATP", category: "Biochemistry" },
    { name: "Genetic Distance", formula: "cM = \\frac{\\text{recombinant offspring}}{\\text{total offspring}} \\times 100", category: "Genetics" },
    { name: "Selection Coefficient", formula: "s = 1 - w \\quad \\text{(w = fitness)}", category: "Evolution" },
    { name: "Allele Frequency Change", formula: "\\Delta q = \\frac{pq[q(h-1) + s(1-h)]}{1 - 2pqsh - q^2s}", category: "Evolution" },
    { name: "Effective Population Size", formula: "N_e = \\frac{4N_mN_f}{N_m + N_f}", category: "Evolution" },
    { name: "Species Richness", formula: "S = \\text{number of species in community}", category: "Ecology" },
    { name: "Evenness", formula: "E = \\frac{H'}{H'_{max}} = \\frac{H'}{\\ln S}", category: "Ecology" },
    { name: "Trophic Efficiency", formula: "\\text{Efficiency} = \\frac{\\text{Production at level n+1}}{\\text{Production at level n}} \\approx 10\\%", category: "Ecology" },
    { name: "Q10 Temperature", formula: "Q_{10} = \\left(\\frac{R_2}{R_1}\\right)^{10/(T_2-T_1)}", category: "Physiology" },
    { name: "Henderson-Hasselbalch (Bio)", formula: "pH = 6.1 + \\log\\frac{[HCO_3^-]}{0.03 \\times P_{CO_2}}", category: "Physiology" },
    { name: "Cardiac Output", formula: "CO = HR \\times SV", category: "Physiology" },
  ];

  const filterFormulas = (formulas: typeof mathFormulas) => {
    return formulas.filter(f => 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const FormulaCard = ({ item, idx }: { item: typeof mathFormulas[0]; idx: number }) => (
    <Card 
      key={idx} 
      className="p-4 hover:border-primary transition-all duration-300 animate-fade-in group hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1" 
      style={{ animationDelay: `${idx * 30}ms` }}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-foreground">{item.name}</h3>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{item.category}</span>
        </div>
        <button 
          onClick={() => toggleFavorite(item.name)}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Star className={`w-4 h-4 ${favorites.includes(item.name) ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`} />
        </button>
      </div>
      <div className="text-lg overflow-x-auto mt-3">
        <LatexRenderer content={`$${item.formula}$`} />
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Formula Reference Sheet
          </h1>
          <p className="text-muted-foreground">100+ essential formulas for olympiad competitions</p>
        </div>

        <div className="relative mb-6 animate-fade-in">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search formulas by name or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {favorites.length > 0 && (
          <div className="mb-6 animate-fade-in">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
              <Bookmark className="w-4 h-4" /> Favorites ({favorites.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {favorites.map(fav => (
                <span key={fav} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {fav}
                </span>
              ))}
            </div>
          </div>
        )}

        <Tabs defaultValue="math" className="w-full">
          <TabsList className="mb-6 flex-wrap h-auto gap-2">
            <TabsTrigger value="math" className="flex items-center gap-2 transition-all hover:scale-105">
              <Calculator className="w-4 h-4" /> Math ({filterFormulas(mathFormulas).length})
            </TabsTrigger>
            <TabsTrigger value="physics" className="flex items-center gap-2 transition-all hover:scale-105">
              <Atom className="w-4 h-4" /> Physics ({filterFormulas(physicsFormulas).length})
            </TabsTrigger>
            <TabsTrigger value="chemistry" className="flex items-center gap-2 transition-all hover:scale-105">
              <Beaker className="w-4 h-4" /> Chemistry ({filterFormulas(chemistryFormulas).length})
            </TabsTrigger>
            <TabsTrigger value="biology" className="flex items-center gap-2 transition-all hover:scale-105">
              <Dna className="w-4 h-4" /> Biology ({filterFormulas(biologyFormulas).length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="math">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterFormulas(mathFormulas).map((item, idx) => (
                <FormulaCard key={idx} item={item} idx={idx} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="physics">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterFormulas(physicsFormulas).map((item, idx) => (
                <FormulaCard key={idx} item={item} idx={idx} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chemistry">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterFormulas(chemistryFormulas).map((item, idx) => (
                <FormulaCard key={idx} item={item} idx={idx} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="biology">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterFormulas(biologyFormulas).map((item, idx) => (
                <FormulaCard key={idx} item={item} idx={idx} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FormulaSheet;
