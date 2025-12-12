import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Trophy, Clock, Target, Sparkles, ArrowLeft, Zap, CheckCircle2 } from "lucide-react";
import { getProblemCount } from "@/data/problems";

const olympiadNames: Record<string, string> = {
  amc8: "AMC 8",
  amc10: "AMC 10",
  amc12: "AMC 12",
  aime: "AIME",
  uspho: "USAPhO",
  sciencebowl: "Science Bowl",
  sciencebee: "Science Bee",
  usabo: "USABO",
  usnco: "USNCO",
};

const ContestSetup = () => {
  const { olympiadId } = useParams();
  const navigate = useNavigate();
  const olympiadName = olympiadNames[olympiadId || ""] || "Contest";
  const problemCount = getProblemCount(olympiadId || "");
  
  const [difficulty, setDifficulty] = useState("mixed");
  const [count, setCount] = useState("25");
  const [mode, setMode] = useState("practice");

  const handleStartPractice = () => {
    navigate(`/problems/${olympiadId}?mode=${mode}&difficulty=${difficulty}&count=${count}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Contest Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-primary-glow mb-6 shadow-glow">
            <Trophy className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {olympiadName}
          </h1>
          <p className="text-muted-foreground">
            {problemCount} problems available
          </p>
        </div>

        {/* Setup Card */}
        <Card className="p-8 bg-card border-border/50">
          <div className="space-y-8">
            {/* Mode Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Practice Mode</h3>
              </div>
              <RadioGroup value={mode} onValueChange={setMode} className="space-y-3">
                <Label htmlFor="practice" className="flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer data-[state=checked]:border-primary data-[state=checked]:bg-primary/5">
                  <RadioGroupItem value="practice" id="practice" />
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">Practice Mode</div>
                    <div className="text-sm text-muted-foreground">Unlimited time, hints available, AI assistance</div>
                  </div>
                  {mode === "practice" && <CheckCircle2 className="w-5 h-5 text-primary" />}
                </Label>
                <Label htmlFor="timed" className="flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer data-[state=checked]:border-primary data-[state=checked]:bg-primary/5">
                  <RadioGroupItem value="timed" id="timed" />
                  <div className="p-2 rounded-lg bg-warning/10">
                    <Clock className="w-5 h-5 text-warning" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">Timed Mode</div>
                    <div className="text-sm text-muted-foreground">Realistic exam conditions with timer</div>
                  </div>
                  {mode === "timed" && <CheckCircle2 className="w-5 h-5 text-primary" />}
                </Label>
              </RadioGroup>
            </div>

            {/* Difficulty Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Difficulty</h3>
              </div>
              <RadioGroup value={difficulty} onValueChange={setDifficulty} className="grid grid-cols-2 gap-3">
                {[
                  { value: "easy", label: "Easy", desc: "Beginner friendly" },
                  { value: "medium", label: "Medium", desc: "Intermediate" },
                  { value: "hard", label: "Hard", desc: "Advanced" },
                  { value: "mixed", label: "Mixed", desc: "All levels" },
                ].map((diff) => (
                  <Label 
                    key={diff.value} 
                    htmlFor={diff.value} 
                    className="flex flex-col items-center p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer data-[state=checked]:border-primary data-[state=checked]:bg-primary/5 text-center"
                  >
                    <RadioGroupItem value={diff.value} id={diff.value} className="sr-only" />
                    <div className={`font-semibold text-foreground ${difficulty === diff.value ? 'text-primary' : ''}`}>{diff.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{diff.desc}</div>
                    {difficulty === diff.value && <CheckCircle2 className="w-4 h-4 text-primary mt-2" />}
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {/* Problem Count */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Number of Problems</h3>
              </div>
              <RadioGroup value={count} onValueChange={setCount} className="grid grid-cols-4 gap-3">
                {[
                  { value: "10", label: "10" },
                  { value: "25", label: "25" },
                  { value: "50", label: "50" },
                  { value: "all", label: "All" },
                ].map((c) => (
                  <Label 
                    key={c.value} 
                    htmlFor={`count-${c.value}`} 
                    className="flex flex-col items-center p-3 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer data-[state=checked]:border-primary data-[state=checked]:bg-primary/5 text-center"
                  >
                    <RadioGroupItem value={c.value} id={`count-${c.value}`} className="sr-only" />
                    <div className={`font-semibold ${count === c.value ? 'text-primary' : 'text-foreground'}`}>{c.label}</div>
                    {count === c.value && <CheckCircle2 className="w-4 h-4 text-primary mt-1" />}
                  </Label>
                ))}
              </RadioGroup>
            </div>
          </div>

          {/* Start Button */}
          <div className="mt-10 flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1 h-12"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 h-12 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold shadow-lg hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
              onClick={handleStartPractice}
            >
              Start Practice
              <Sparkles className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Info */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Your progress is automatically saved
        </p>
      </main>
    </div>
  );
};

export default ContestSetup;
