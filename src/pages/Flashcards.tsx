import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, Shuffle, Check, X } from "lucide-react";
import LatexRenderer from "@/components/LatexRenderer";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

const flashcardData: Flashcard[] = [
  // Math
  { id: "m1", front: "What is the Quadratic Formula?", back: "$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$", category: "Math" },
  { id: "m2", front: "Sum of first n natural numbers", back: "$\\frac{n(n+1)}{2}$", category: "Math" },
  { id: "m3", front: "What is Euler's identity?", back: "$e^{i\\pi} + 1 = 0$", category: "Math" },
  { id: "m4", front: "Law of Cosines", back: "$c^2 = a^2 + b^2 - 2ab\\cos(C)$", category: "Math" },
  { id: "m5", front: "AM-GM Inequality", back: "$\\frac{a+b}{2} \\geq \\sqrt{ab}$ for $a,b > 0$", category: "Math" },
  { id: "m6", front: "Number of diagonals in n-gon", back: "$\\frac{n(n-3)}{2}$", category: "Math" },
  { id: "m7", front: "Sum of interior angles of n-gon", back: "$(n-2) \\times 180°$", category: "Math" },
  { id: "m8", front: "Fibonacci sequence formula", back: "$F_n = F_{n-1} + F_{n-2}$, with $F_1 = F_2 = 1$", category: "Math" },
  // Physics
  { id: "p1", front: "Newton's Second Law", back: "$F = ma$", category: "Physics" },
  { id: "p2", front: "Kinetic Energy formula", back: "$KE = \\frac{1}{2}mv^2$", category: "Physics" },
  { id: "p3", front: "Coulomb's Law", back: "$F = k\\frac{q_1 q_2}{r^2}$", category: "Physics" },
  { id: "p4", front: "Period of simple pendulum", back: "$T = 2\\pi\\sqrt{\\frac{L}{g}}$", category: "Physics" },
  { id: "p5", front: "Ohm's Law", back: "$V = IR$", category: "Physics" },
  { id: "p6", front: "Speed of light", back: "$c \\approx 3 \\times 10^8$ m/s", category: "Physics" },
  { id: "p7", front: "Gravitational acceleration on Earth", back: "$g \\approx 9.8$ m/s²", category: "Physics" },
  { id: "p8", front: "Photon energy", back: "$E = hf = \\frac{hc}{\\lambda}$", category: "Physics" },
  // Chemistry
  { id: "c1", front: "Ideal Gas Law", back: "$PV = nRT$", category: "Chemistry" },
  { id: "c2", front: "pH definition", back: "$pH = -\\log[H^+]$", category: "Chemistry" },
  { id: "c3", front: "Avogadro's number", back: "$6.022 \\times 10^{23}$ mol⁻¹", category: "Chemistry" },
  { id: "c4", front: "Molar mass of water", back: "18.015 g/mol", category: "Chemistry" },
  { id: "c5", front: "Gibbs Free Energy", back: "$\\Delta G = \\Delta H - T\\Delta S$", category: "Chemistry" },
  { id: "c6", front: "What makes a reaction spontaneous?", back: "$\\Delta G < 0$", category: "Chemistry" },
  { id: "c7", front: "Henderson-Hasselbalch equation", back: "$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$", category: "Chemistry" },
  { id: "c8", front: "First-order half-life", back: "$t_{1/2} = \\frac{0.693}{k}$", category: "Chemistry" },
  // Biology
  { id: "b1", front: "Hardy-Weinberg Equation", back: "$p^2 + 2pq + q^2 = 1$", category: "Biology" },
  { id: "b2", front: "Function of mitochondria", back: "Cellular respiration / ATP production", category: "Biology" },
  { id: "b3", front: "Central Dogma of Biology", back: "DNA → RNA → Protein", category: "Biology" },
  { id: "b4", front: "What enzyme unwinds DNA?", back: "Helicase", category: "Biology" },
  { id: "b5", front: "What is the powerhouse of the cell?", back: "Mitochondria", category: "Biology" },
  { id: "b6", front: "Krebs cycle location", back: "Mitochondrial matrix", category: "Biology" },
  { id: "b7", front: "Photosynthesis equation", back: "$6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2$", category: "Biology" },
  { id: "b8", front: "Meiosis produces how many cells?", back: "4 haploid cells", category: "Biology" },
];

const Flashcards = () => {
  const [cards, setCards] = useState(flashcardData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });

  const categories = ["All", "Math", "Physics", "Chemistry", "Biology"];

  const filteredCards = selectedCategory === "All" 
    ? cards 
    : cards.filter(c => c.category === selectedCategory);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleShuffle = () => {
    setCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleKnow = () => {
    setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    handleNext();
  };

  const handleDontKnow = () => {
    setScore(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    handleNext();
  };

  const resetScore = () => {
    setScore({ correct: 0, incorrect: 0 });
    setCurrentIndex(0);
    setIsFlipped(false);
  };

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

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Flashcards</h1>
          <p className="text-muted-foreground">Master key concepts with spaced repetition</p>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap gap-2 mb-6 animate-fade-in">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Score display */}
        <div className="flex items-center justify-between mb-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-green-500">
              <Check className="w-4 h-4" /> {score.correct}
            </span>
            <span className="flex items-center gap-1 text-red-500">
              <X className="w-4 h-4" /> {score.incorrect}
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={resetScore}>
            <RotateCcw className="w-4 h-4 mr-1" /> Reset
          </Button>
        </div>

        {/* Flashcard */}
        {filteredCards.length > 0 && currentCard ? (
          <div className="mb-6">
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="cursor-pointer perspective-1000"
            >
              <Card 
                className={`p-8 min-h-[300px] flex items-center justify-center text-center transition-all duration-500 transform-style-3d ${
                  isFlipped ? "rotate-y-180" : ""
                } hover:shadow-lg animate-scale-in`}
              >
                <div className="text-xl">
                  <p className="text-xs text-muted-foreground mb-4 uppercase tracking-wider">
                    {isFlipped ? "Answer" : "Question"} • {currentCard.category}
                  </p>
                  <LatexRenderer content={isFlipped ? currentCard.back : currentCard.front} />
                  <p className="text-xs text-muted-foreground mt-6">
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
              <Button variant="outline" size="icon" onClick={handlePrev}>
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button variant="outline" onClick={handleShuffle}>
                <Shuffle className="w-4 h-4 mr-2" /> Shuffle
              </Button>
              <Button variant="outline" size="icon" onClick={handleNext}>
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Know/Don't Know buttons */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <Button variant="outline" className="text-red-500 border-red-500/50 hover:bg-red-500/10" onClick={handleDontKnow}>
                <X className="w-4 h-4 mr-2" /> Don't Know
              </Button>
              <Button variant="outline" className="text-green-500 border-green-500/50 hover:bg-green-500/10" onClick={handleKnow}>
                <Check className="w-4 h-4 mr-2" /> Know It
              </Button>
            </div>
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No flashcards in this category</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Flashcards;
