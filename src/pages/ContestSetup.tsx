import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Trophy, Clock, Target, Sparkles } from "lucide-react";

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
  
  const [difficulty, setDifficulty] = useState("mixed");
  const [problemCount, setProblemCount] = useState("25");
  const [mode, setMode] = useState("practice");

  const handleStartPractice = () => {
    navigate(`/problems/${olympiadId}?mode=${mode}&difficulty=${difficulty}&count=${problemCount}`);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
            {olympiadName}
          </h1>
          <p className="text-muted-foreground">
            Customize your practice session
          </p>
        </div>

        {/* Setup Card */}
        <Card className="p-8 bg-card border-border">
          <div className="space-y-8">
            {/* Mode Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Practice Mode</h3>
              </div>
              <RadioGroup value={mode} onValueChange={setMode}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                  <RadioGroupItem value="practice" id="practice" />
                  <Label htmlFor="practice" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Practice Mode</div>
                    <div className="text-sm text-muted-foreground">Unlimited time, hints available</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors mt-2">
                  <RadioGroupItem value="timed" id="timed" />
                  <Label htmlFor="timed" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Timed Mode</div>
                    <div className="text-sm text-muted-foreground">Realistic exam conditions</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Difficulty Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Difficulty Level</h3>
              </div>
              <RadioGroup value={difficulty} onValueChange={setDifficulty}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                  <RadioGroupItem value="easy" id="easy" />
                  <Label htmlFor="easy" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Easy</div>
                    <div className="text-sm text-muted-foreground">Perfect for beginners</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors mt-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Medium</div>
                    <div className="text-sm text-muted-foreground">Intermediate challenges</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors mt-2">
                  <RadioGroupItem value="hard" id="hard" />
                  <Label htmlFor="hard" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Hard</div>
                    <div className="text-sm text-muted-foreground">Advanced problem solving</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors mt-2">
                  <RadioGroupItem value="mixed" id="mixed" />
                  <Label htmlFor="mixed" className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">Mixed</div>
                    <div className="text-sm text-muted-foreground">All difficulty levels</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Problem Count */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Number of Problems</h3>
              </div>
              <RadioGroup value={problemCount} onValueChange={setProblemCount}>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                    <RadioGroupItem value="10" id="10" />
                    <Label htmlFor="10" className="flex-1 cursor-pointer font-medium text-foreground">10 problems</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                    <RadioGroupItem value="25" id="25" />
                    <Label htmlFor="25" className="flex-1 cursor-pointer font-medium text-foreground">25 problems</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                    <RadioGroupItem value="50" id="50" />
                    <Label htmlFor="50" className="flex-1 cursor-pointer font-medium text-foreground">50 problems</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary transition-colors">
                    <RadioGroupItem value="all" id="all" />
                    <Label htmlFor="all" className="flex-1 cursor-pointer font-medium text-foreground">All problems</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Start Button */}
          <div className="mt-8 flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => navigate("/")}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-primary to-primary-glow text-white"
              onClick={handleStartPractice}
            >
              Start Practice
            </Button>
          </div>
        </Card>

        {/* Info */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Your progress will be automatically saved
        </p>
      </div>
    </div>
  );
};

export default ContestSetup;
