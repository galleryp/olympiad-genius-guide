import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, ArrowLeft, Calculator, Atom, Dna, Beaker } from "lucide-react";
import LatexRenderer from "@/components/LatexRenderer";

const FormulaSheet = () => {
  const mathFormulas = [
    { name: "Quadratic Formula", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
    { name: "Sum of Arithmetic Series", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" },
    { name: "Sum of Geometric Series", formula: "S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}" },
    { name: "Binomial Theorem", formula: "(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k" },
    { name: "Distance Formula", formula: "d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}" },
    { name: "Law of Cosines", formula: "c^2 = a^2 + b^2 - 2ab\\cos(C)" },
    { name: "Area of Triangle (Heron's)", formula: "A = \\sqrt{s(s-a)(s-b)(s-c)}" },
    { name: "Vieta's Formulas", formula: "x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}" },
    { name: "AM-GM Inequality", formula: "\\frac{a_1 + a_2 + ... + a_n}{n} \\geq \\sqrt[n]{a_1 a_2 ... a_n}" },
    { name: "Euler's Formula", formula: "e^{i\\theta} = \\cos\\theta + i\\sin\\theta" },
  ];

  const physicsFormulas = [
    { name: "Newton's Second Law", formula: "F = ma" },
    { name: "Kinetic Energy", formula: "KE = \\frac{1}{2}mv^2" },
    { name: "Gravitational PE", formula: "PE = mgh" },
    { name: "Work-Energy Theorem", formula: "W = \\Delta KE" },
    { name: "Momentum", formula: "p = mv" },
    { name: "Coulomb's Law", formula: "F = k\\frac{q_1 q_2}{r^2}" },
    { name: "Ohm's Law", formula: "V = IR" },
    { name: "Wave Speed", formula: "v = f\\lambda" },
    { name: "Ideal Gas Law", formula: "PV = nRT" },
    { name: "Photon Energy", formula: "E = hf = \\frac{hc}{\\lambda}" },
  ];

  const chemistryFormulas = [
    { name: "Molarity", formula: "M = \\frac{moles\\, of\\, solute}{liters\\, of\\, solution}" },
    { name: "Dilution", formula: "M_1V_1 = M_2V_2" },
    { name: "Ideal Gas Law", formula: "PV = nRT" },
    { name: "pH Definition", formula: "pH = -\\log[H^+]" },
    { name: "Henderson-Hasselbalch", formula: "pH = pK_a + \\log\\frac{[A^-]}{[HA]}" },
    { name: "Gibbs Free Energy", formula: "\\Delta G = \\Delta H - T\\Delta S" },
    { name: "Rate Law", formula: "rate = k[A]^m[B]^n" },
    { name: "Half-Life (1st order)", formula: "t_{1/2} = \\frac{0.693}{k}" },
    { name: "Nernst Equation", formula: "E = E^\\circ - \\frac{RT}{nF}\\ln Q" },
    { name: "de Broglie Wavelength", formula: "\\lambda = \\frac{h}{mv}" },
  ];

  const biologyFormulas = [
    { name: "Hardy-Weinberg", formula: "p^2 + 2pq + q^2 = 1" },
    { name: "Allele Frequency", formula: "p + q = 1" },
    { name: "Chi-Square", formula: "\\chi^2 = \\sum\\frac{(O-E)^2}{E}" },
    { name: "Population Growth", formula: "N_t = N_0 e^{rt}" },
    { name: "Logistic Growth", formula: "\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)" },
    { name: "Doubling Time", formula: "t_d = \\frac{\\ln 2}{r}" },
    { name: "Michaelis-Menten", formula: "v = \\frac{V_{max}[S]}{K_m + [S]}" },
    { name: "Simpson's Index", formula: "D = 1 - \\sum(p_i)^2" },
    { name: "Shannon Index", formula: "H' = -\\sum p_i \\ln p_i" },
    { name: "Net Primary Productivity", formula: "NPP = GPP - R" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Formula Reference Sheet</h1>
          <p className="text-muted-foreground">Essential formulas for olympiad competitions</p>
        </div>

        <Tabs defaultValue="math" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="math" className="flex items-center gap-2">
              <Calculator className="w-4 h-4" /> Mathematics
            </TabsTrigger>
            <TabsTrigger value="physics" className="flex items-center gap-2">
              <Atom className="w-4 h-4" /> Physics
            </TabsTrigger>
            <TabsTrigger value="chemistry" className="flex items-center gap-2">
              <Beaker className="w-4 h-4" /> Chemistry
            </TabsTrigger>
            <TabsTrigger value="biology" className="flex items-center gap-2">
              <Dna className="w-4 h-4" /> Biology
            </TabsTrigger>
          </TabsList>

          <TabsContent value="math">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mathFormulas.map((item, idx) => (
                <Card key={idx} className="p-4 hover:border-primary transition-all animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                  <div className="text-lg overflow-x-auto">
                    <LatexRenderer content={`$${item.formula}$`} />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="physics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {physicsFormulas.map((item, idx) => (
                <Card key={idx} className="p-4 hover:border-primary transition-all animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                  <div className="text-lg overflow-x-auto">
                    <LatexRenderer content={`$${item.formula}$`} />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chemistry">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chemistryFormulas.map((item, idx) => (
                <Card key={idx} className="p-4 hover:border-primary transition-all animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                  <div className="text-lg overflow-x-auto">
                    <LatexRenderer content={`$${item.formula}$`} />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="biology">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {biologyFormulas.map((item, idx) => (
                <Card key={idx} className="p-4 hover:border-primary transition-all animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                  <div className="text-lg overflow-x-auto">
                    <LatexRenderer content={`$${item.formula}$`} />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FormulaSheet;
